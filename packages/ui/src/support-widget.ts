// Suite support/monitor widget loader.
//
// type0 (the suite helpdesk) ships an embeddable widget SDK at
// `{baseUrl}/widget/v1/sdk.js` — a help-first support launcher that can ALSO
// report JS errors, slow loads and failed resource loads back to type0 as signals
// (`telemetry`), which is how the suite does real-time per-app monitoring.
//
// This module is the shared way every suite app embeds it: a framework-free loader
// (no React) that injects the SDK script once and calls `window.type0.run(...)`.
// Apps call `autoMountSupportWidget()` once at boot; it reads the per-deployment
// config the app's server injected into the page (so "which apps get the widget"
// is a deploy-time choice, not a rebuild). Absent config ⇒ no-op.

export interface SupportWidgetConfig {
  /** type0 origin, e.g. "https://help.example.org". */
  baseUrl: string;
  /** Public widget channel token (ships in the page). */
  channelToken: string;
  /** Report slow loads / JS errors / 404s back to type0 as signals. */
  telemetry?: boolean | { slowMs?: number };
  /** Open straight to chat instead of the help center. */
  help?: boolean;
  /** Force a theme; default follows prefers-color-scheme. */
  theme?: "light" | "dark";
  /** Brand passthrough (any subset) — see the type0 SDK's run() options. */
  accent?: string;
  accentFg?: string;
  surface?: string;
  fg?: string;
  muted?: string;
  line?: string;
  radius?: string;
  font?: string;
  /** Attribute signals/conversations to the signed-in user (identifier_hash from the host). */
  user?: { id: string; name?: string; email?: string; identifier_hash?: string };
}

// Minimal shape of the global the type0 SDK installs.
interface Type0Global {
  run: (opts: Record<string, unknown>) => void;
  setUser?: (id: string, attrs?: Record<string, unknown>) => void;
}
declare global {
  interface Window {
    type0?: Type0Global;
    __TYPE0_WIDGET__?: SupportWidgetConfig;
  }
}

let mounted = false;

/**
 * Load the type0 widget SDK and start it. Idempotent (a second call is a no-op),
 * SSR-safe (no-op without a document), and inert if baseUrl/channelToken are missing.
 */
export function mountSupportWidget(cfg: SupportWidgetConfig): void {
  if (mounted) return;
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (!cfg || !cfg.baseUrl || !cfg.channelToken) return;
  mounted = true;

  const base = cfg.baseUrl.replace(/\/+$/, "");
  const start = () => {
    const t0 = window.type0;
    if (!t0) return;
    const { baseUrl: _b, channelToken, user, ...rest } = cfg;
    t0.run({ channelToken, baseUrl: base, ...rest });
    if (user && user.id && t0.setUser) {
      t0.setUser(user.id, {
        name: user.name,
        email: user.email,
        identifier_hash: user.identifier_hash,
      });
    }
  };

  const src = base + "/widget/v1/sdk.js";
  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-type0-widget="1"]',
  );
  if (existing) {
    if (window.type0) start();
    else existing.addEventListener("load", start, { once: true });
    return;
  }
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  s.dataset.type0Widget = "1";
  s.addEventListener("load", start, { once: true });
  document.head.appendChild(s);
}

/**
 * Mount the widget from per-page config, if any. Reads `window.__TYPE0_WIDGET__`
 * (preferred — the app's server injects it from env) or a
 * `<meta name="type0-widget" content='{json}'>` fallback. No config ⇒ no-op, so
 * every app can call this unconditionally at boot.
 */
export function autoMountSupportWidget(): void {
  if (typeof window === "undefined") return;
  let cfg: SupportWidgetConfig | undefined = window.__TYPE0_WIDGET__;
  if (!cfg && typeof document !== "undefined") {
    const meta = document.querySelector('meta[name="type0-widget"]');
    const content = meta?.getAttribute("content");
    if (content) {
      try {
        cfg = JSON.parse(content) as SupportWidgetConfig;
      } catch {
        /* malformed config → no widget */
      }
    }
  }
  if (cfg) mountSupportWidget(cfg);
}
