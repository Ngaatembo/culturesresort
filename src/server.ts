import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { maybeSendDailyOpenItemsReminder } from "./lib/data/push";
import {
  CSP_NONCE_HEADER,
  createCspNonce,
  httpsRedirectFor,
  withSecurityHeaders,
} from "./lib/security-headers";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Send plain-http visits to https before doing any work.
    const redirect = httpsRedirectFor(request);
    if (redirect) return withSecurityHeaders(redirect);

    // A fresh nonce per request lets the page's own scripts run under the
    // Content Security Policy without allowing every inline script. It is
    // passed to the router (see src/router.tsx) through a request header that
    // we always overwrite, so a visitor can't supply their own.
    const nonce = createCspNonce();
    const headers = new Headers(request.headers);
    headers.set(CSP_NONCE_HEADER, nonce);
    request = new Request(request, { headers });

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      // Once a day, remind owners/managers about enquiries and bookings
      // nobody has handled. Runs after the response so visitors never wait on it.
      const waitUntil = (ctx as { waitUntil?: (p: Promise<unknown>) => void } | null)?.waitUntil;
      if (typeof waitUntil === "function") {
        waitUntil.call(ctx, maybeSendDailyOpenItemsReminder());
      }
      return withSecurityHeaders(await normalizeCatastrophicSsrResponse(response), nonce);
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
        nonce,
      );
    }
  },
};
