// Security headers for every response the worker sends.
//
// Static files (images, scripts, styles, videos) are served by Cloudflare's
// static assets layer before this worker runs, so they get the same headers
// from public/_headers instead. Keep the two lists in step.
//
// The Content Security Policy is sent as Report-Only for now: browsers report
// anything it would block (in the console) without blocking it. Once the live
// site shows no reports, switch CSP_MODE to "enforce".

export const CSP_NONCE_HEADER = "x-cr-csp-nonce";

const CSP_MODE: "report-only" | "enforce" = "report-only";

/** Headers sent on every response, static or dynamic. */
export const BASE_SECURITY_HEADERS: Record<string, string> = {
  // One year, main domain only. includeSubDomains waits until every
  // subdomain is known to serve https; no preload.
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  // The site uses none of these. Fullscreen stays allowed for its own videos.
  "Permissions-Policy":
    "accelerometer=(), autoplay=(self), browsing-topics=(), camera=(), display-capture=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), publickey-credentials-get=(), usb=(), xr-spatial-tracking=()",
};

export function createCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

export function buildContentSecurityPolicy(nonce: string): string {
  const directives = [
    "default-src 'self'",
    // Only the site's own script files and inline scripts carrying this
    // request's nonce (TanStack's hydration data and the font loader).
    `script-src 'self' 'nonce-${nonce}'`,
    // Inline style attributes are used throughout the React components and
    // carry far less risk than scripts, so they stay allowed.
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    // data: for the CSS textures and lazy-image placeholder, blob: for the
    // admin photo upload previews.
    "img-src 'self' data: blob:",
    "media-src 'self'",
    "connect-src 'self'",
    // The Google Maps embed on the homepage and contact page.
    "frame-src https://maps.google.com https://www.google.com",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ];
  // Browsers ignore upgrade-insecure-requests in a Report-Only policy.
  if (CSP_MODE === "enforce") directives.push("upgrade-insecure-requests");
  return directives.join("; ");
}

/**
 * Returns a copy of the response with the security headers set. Values are
 * set, never appended, so a header can't appear twice.
 */
export function withSecurityHeaders(response: Response, nonce?: string): Response {
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(BASE_SECURITY_HEADERS)) {
    secured.headers.set(name, value);
  }
  const contentType = secured.headers.get("content-type") ?? "";
  if (nonce && contentType.includes("text/html")) {
    const cspHeader =
      CSP_MODE === "enforce" ? "Content-Security-Policy" : "Content-Security-Policy-Report-Only";
    secured.headers.set(cspHeader, buildContentSecurityPolicy(nonce));
    // The nonce is per request, so the page itself must never be cached.
    if (!secured.headers.has("cache-control")) {
      secured.headers.set("cache-control", "private, no-cache");
    }
  }
  return secured;
}

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/** A permanent redirect to https for plain-http visits, or null. */
export function httpsRedirectFor(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.protocol !== "http:" || LOCAL_HOSTS.has(url.hostname)) return null;
  url.protocol = "https:";
  // 308 keeps the method and body for anything other than a plain page load.
  const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
  return new Response(null, { status, headers: { location: url.toString() } });
}
