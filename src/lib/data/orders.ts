import { createServerFn } from "@tanstack/react-start";
import { getDb } from "./cf";
import { ordersViewMiddleware } from "@/lib/auth/functions";
import { sendNotificationEmail } from "./notify";
import { notifyAdminsOfNewOrder } from "./push";

export type OrderStatus = "pending" | "preparing" | "completed" | "cancelled";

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

/** Places an order using menu prices read and verified on the server. */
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
        (line) =>
          !Number.isSafeInteger(line.menuItemId) ||
          line.menuItemId < 1 ||
          (line.optionId !== undefined &&
            (!Number.isSafeInteger(line.optionId) || line.optionId < 1)) ||
          !Number.isInteger(line.qty) ||
          line.qty < 1 ||
          line.qty > 50,
      )
    ) {
      throw new Error("Your order has details that are too long or out of range.");
    }

    const db = getDb();
    const menuItemIds = [...new Set(lines.map((line) => line.menuItemId))];
    const placeholders = menuItemIds.map(() => "?").join(", ");
    const { results: menuItems } = await db
      .prepare(
        `SELECT id, name, price_cents, available
         FROM menu_items
         WHERE id IN (${placeholders})
           AND available = 1
           AND name NOT IN (
             'Pilau',
             'Trip',
             'Beef (Highfield)',
             'Pork Trotters / Bones',
             'Sadza Rezviyo / Remhunga',
             'Muriwo Une Dovi',
             'Pilau / Jollof Rice',
             'Plain Rice (Wali)'
           )
           AND name NOT LIKE 'Mguu wamb%'`,
      )
      .bind(...menuItemIds)
      .all<{ id: number; name: string; price_cents: number; available: number }>();

    const itemById = new Map<number, (typeof menuItems)[number]>();
    for (const item of menuItems) {
      itemById.set(item.id, item);
    }
    if (itemById.size !== menuItemIds.length) {
      throw new Error(
        "One or more items are no longer available. Refresh the menu and try again.",
      );
    }

    const { results: optionRows } = await db
      .prepare(
        `SELECT id, menu_item_id, label, price_cents
         FROM menu_item_options
         WHERE menu_item_id IN (${placeholders})
         ORDER BY menu_item_id, sort_order, id`,
      )
      .bind(...menuItemIds)
      .all<{ id: number; menu_item_id: number; label: string; price_cents: number }>();

    const optionsByItem = new Map<number, typeof optionRows>();
    for (const option of optionRows) {
      const itemOptions = optionsByItem.get(option.menu_item_id) ?? [];
      itemOptions.push(option);
      optionsByItem.set(option.menu_item_id, itemOptions);
    }

    const pricedLines = lines.map((line) => {
      const item = itemById.get(line.menuItemId)!;
      const options = optionsByItem.get(line.menuItemId) ?? [];
      let selectedOption = line.optionId
        ? options.find((option) => option.id === line.optionId)
        : undefined;

      if (line.optionId !== undefined && !selectedOption) {
        throw new Error(
          "A selected portion is no longer available. Refresh the menu and try again.",
        );
      }
      if (!selectedOption && options.length > 0) {
        // Homepage signature-dish cards do not expose portion selectors.
        // Match the public menu's "From" price by choosing the cheapest portion.
        selectedOption = options.reduce((cheapest, option) =>
          option.price_cents < cheapest.price_cents ? option : cheapest,
        );
      }

      const priceCents = selectedOption?.price_cents ?? item.price_cents;
      if (!Number.isSafeInteger(priceCents) || priceCents <= 0) {
        throw new Error(
          `${item.name} needs a confirmed price. Please ask Cultures Resort on WhatsApp.`,
        );
      }

      return {
        menuItemId: item.id,
        name: selectedOption ? `${item.name} (${selectedOption.label})` : item.name,
        priceCents,
        qty: line.qty,
      };
    });

    const totalCents = pricedLines.reduce((sum, line) => sum + line.priceCents * line.qty, 0);
    const orderResult = await db
      .prepare(
        "INSERT INTO orders (customer_name, customer_phone, notes, total_cents) VALUES (?, ?, ?, ?)",
      )
      .bind(customerName.trim(), customerPhone.trim(), notes?.trim() || null, totalCents)
      .run();

    const orderId = orderResult.meta.last_row_id;
    if (!orderId) throw new Error("Could not create the order.");

    try {
      await db.batch(
        pricedLines.map((line) =>
          db
            .prepare(
              "INSERT INTO order_items (order_id, menu_item_id, name, price_cents, qty) VALUES (?, ?, ?, ?, ?)",
            )
            .bind(orderId, line.menuItemId, line.name, line.priceCents, line.qty),
        ),
      );
    } catch (error) {
      // Do not leave a visible order with missing line items.
      await db
        .prepare("DELETE FROM orders WHERE id = ?")
        .bind(orderId)
        .run()
        .catch(() => undefined);
      throw error;
    }

    const itemCount = pricedLines.reduce((sum, line) => sum + line.qty, 0);
    const pushPromise = notifyAdminsOfNewOrder(orderId, totalCents, itemCount);
    const emailPromise = sendNotificationEmail(
      `New order #${orderId} — ${(totalCents / 100).toFixed(2)}`,
      [
        `${customerName} (${customerPhone})`,
        "",
        ...pricedLines.map(
          (line) =>
            `${line.qty} x ${line.name} — ${((line.priceCents * line.qty) / 100).toFixed(2)}`,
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
