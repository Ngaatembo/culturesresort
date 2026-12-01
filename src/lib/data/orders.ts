import { createServerFn } from "@tanstack/react-start";
import { getDb } from "./cf";
import { ordersViewMiddleware } from "@/lib/auth/functions";
import { sendNotificationEmail } from "./notify";
import { notifyAdminsOfNewOrder } from "./push";

export type OrderStatus = "pending" | "preparing" | "completed" | "cancelled";

/** The client only says *what* and *how many*; names and prices are read from
 * the menu tables on the server so totals can't be altered from the browser. */
export type PlaceOrderLine = {
  menuItemId: number;
  optionId?: number | undefined;
  qty: number;
};

export type PlaceOrderInput = {
  customerName: string;
  customerPhone: string;
  notes?: string | undefined;
  lines: PlaceOrderLine[];
};

/** Places a real order (persisted, shows up in the admin dashboard). */
export const placeOrder = createServerFn({ method: "POST" })
  .validator((data: PlaceOrderInput) => data)
  .handler(async ({ data }) => {
    const { customerName, customerPhone, notes, lines } = data;
    if (!customerName?.trim() || !customerPhone?.trim()) {
      throw new Error("Name and phone are required.");
    }
    if (!lines?.length) {
      throw new Error("Your order is empty.");
    }

    if (
      customerName.length > 100 ||
      customerPhone.length > 30 ||
      (notes?.length ?? 0) > 500 ||
      lines.length > 40 ||
      lines.some(
        (l) =>
          !Number.isInteger(l.menuItemId) ||
          l.menuItemId < 1 ||
          (l.optionId !== undefined && (!Number.isInteger(l.optionId) || l.optionId < 1)) ||
          !Number.isInteger(l.qty) ||
          l.qty < 1 ||
          l.qty > 50,
      )
    ) {
      throw new Error("Your order has details that are too long or out of range.");
    }

    const db = getDb();

    // Resolve every line against the live menu. Unknown or unavailable items
    // are rejected rather than priced from anything the browser sent.
    const pricedLines: { menuItemId: number; name: string; priceCents: number; qty: number }[] = [];
    for (const line of lines) {
      const item = await db
        .prepare("SELECT id, name, price_cents FROM menu_items WHERE id = ? AND available = 1")
        .bind(line.menuItemId)
        .first<{ id: number; name: string; price_cents: number }>();
      if (!item) {
        throw new Error(
          "One of the dishes in your order is no longer available. Please refresh the menu and try again.",
        );
      }
      const options = (
        await db
          .prepare(
            "SELECT id, label, price_cents FROM menu_item_options WHERE menu_item_id = ? ORDER BY sort_order, id",
          )
          .bind(item.id)
          .all<{ id: number; label: string; price_cents: number }>()
      ).results;
      let name = item.name;
      let priceCents = item.price_cents;
      if (!options.length && line.optionId !== undefined) {
        throw new Error(
          "A portion was chosen for a dish that has no portions. Please refresh the menu.",
        );
      }
      if (options.length) {
        // A dish with portions must name one; a single-portion dish uses its only option.
        const chosen =
          line.optionId !== undefined
            ? options.find((o) => o.id === line.optionId)
            : options.length === 1
              ? options[0]
              : undefined;
        if (!chosen) {
          throw new Error(
            "One of the portions in your order is no longer available. Please refresh the menu and try again.",
          );
        }
        name = `${item.name} (${chosen.label})`;
        priceCents = chosen.price_cents;
      }
      pricedLines.push({ menuItemId: item.id, name, priceCents, qty: line.qty });
    }

    const totalCents = pricedLines.reduce((sum, l) => sum + l.priceCents * l.qty, 0);

    const orderResult = await db
      .prepare(
        "INSERT INTO orders (customer_name, customer_phone, notes, total_cents) VALUES (?, ?, ?, ?)",
      )
      .bind(customerName.trim(), customerPhone.trim(), notes?.trim() || null, totalCents)
      .run();

    const orderId = orderResult.meta.last_row_id;
    if (!orderId) throw new Error("Could not create the order.");

    // All lines go in one batch (a single D1 transaction). If that fails, the
    // order header is removed so the kitchen never sees a half-written order.
    const insertItem = db.prepare(
      "INSERT INTO order_items (order_id, menu_item_id, name, price_cents, qty) VALUES (?, ?, ?, ?, ?)",
    );
    try {
      await db.batch(
        pricedLines.map((line) =>
          insertItem.bind(orderId, line.menuItemId, line.name, line.priceCents, line.qty),
        ),
      );
    } catch (err) {
      await db
        .prepare("DELETE FROM orders WHERE id = ?")
        .bind(orderId)
        .run()
        .catch(() => {});
      throw err instanceof Error ? err : new Error("Could not save the order. Please try again.");
    }

    const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);

    // The order is fully saved at this point. Phone push and the backup email
    // run independently and neither can make a successfully placed order fail.
    const pushPromise = notifyAdminsOfNewOrder(orderId, totalCents, itemCount);
    const emailPromise = sendNotificationEmail(
      `New order #${orderId} — ${(totalCents / 100).toFixed(2)}`,
      [
        `${customerName} (${customerPhone})`,
        "",
        ...pricedLines.map(
          (l) => `${l.qty} x ${l.name} — $${((l.priceCents * l.qty) / 100).toFixed(2)}`,
        ),
        "",
        `Total: $${(totalCents / 100).toFixed(2)}`,
        notes ? `Notes: ${notes}` : null,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    );
    await Promise.allSettled([pushPromise, emailPromise]);

    return { orderId, totalCents };
  });

type OrderRow = {
  id: number;
  status: OrderStatus;
  customer_name: string;
  customer_phone: string;
  notes: string | null;
  total_cents: number;
  created_at: string;
};

type OrderItemRow = {
  id: number;
  order_id: number;
  name: string;
  price_cents: number;
  qty: number;
};

export type OrderWithItems = OrderRow & { items: OrderItemRow[] };

export const listOrders = createServerFn({ method: "GET" })
  .middleware([ordersViewMiddleware])
  .handler(async (): Promise<OrderWithItems[]> => {
    const db = getDb();
    const { results: orders } = await db
      .prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 100")
      .all<OrderRow>();

    if (!orders.length) return [];

    const ids = orders.map((o) => o.id);
    const placeholders = ids.map(() => "?").join(",");
    const { results: items } = await db
      .prepare(`SELECT * FROM order_items WHERE order_id IN (${placeholders})`)
      .bind(...ids)
      .all<OrderItemRow>();

    return orders.map((o) => ({ ...o, items: items.filter((i) => i.order_id === o.id) }));
  });

const KITCHEN_ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["preparing"],
  preparing: ["completed"],
  completed: [],
  cancelled: [],
};

export const updateOrderStatus = createServerFn({ method: "POST" })
  .middleware([ordersViewMiddleware])
  .validator((data: { id: number; status: OrderStatus }) => data)
  .handler(async ({ data, context }) => {
    const db = getDb();

    if (context.admin?.role === "kitchen") {
      const current = await db
        .prepare("SELECT status FROM orders WHERE id = ?")
        .bind(data.id)
        .first<{ status: OrderStatus }>();
      const allowed = current ? KITCHEN_ALLOWED_TRANSITIONS[current.status] : [];
      if (!current || !allowed.includes(data.status)) {
        throw new Error(
          "Kitchen accounts can only move an order forward: New → Preparing → Ready.",
        );
      }
    }

    await db
      .prepare("UPDATE orders SET status = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(data.status, data.id)
      .run();
    return { ok: true };
  });
