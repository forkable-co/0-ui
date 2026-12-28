// AppSwitcher — the cross-product launcher (the suite's "waffle" menu), built on
// Base UI's headless Menu. Base UI owns the mechanics (open state, anchored
// positioning, keyboard nav, focus, ARIA menu roles); @forkable-co/ui owns the look, drawn
// from @forkable-co/tokens.
//
// Presentational only: an app passes the products the current org is *entitled* to
// (from id0 — see 0-contrib docs/platform-identity-and-shell.md) as `apps`, and the
// current one as `current`. Each entry links to its product; the switcher never
// fetches or decides entitlements.
import { Menu } from "@base-ui/react/menu";
import { AppsIcon, CheckIcon } from "./icons";

export type SuiteApp = {
  /** Stable product key, e.g. "grid0". */
  key: string;
  /** Display name, e.g. "grid0". */
  name: string;
  /** Where this product lives in the deployment, e.g. "/grid" or a full URL. */
  href: string;
  /** Optional brand accent (any CSS colour) for this app's badge, so the apps don't
   * all look alike. Omitted → the neutral theme accent. */
  accent?: string;
};

export type AppSwitcherProps = {
  /** The products the current org may reach (its active entitlements). */
  apps: SuiteApp[];
  /** The key of the product currently in view, marked as current. */
  current?: string;
  ariaLabel?: string;
  className?: string;
};

/** Two-letter badge from a product name, e.g. "grid0" → "gr". */
function badge(name: string): string {
  return name.replace(/[^a-z0-9]/gi, "").slice(0, 2).toLowerCase() || "0";
}

export function AppSwitcher({
  apps,
  current,
  ariaLabel = "Switch app",
  className,
}: AppSwitcherProps) {
  return (
    <Menu.Root>
      <Menu.Trigger
        className={`ui-apps-trigger${className ? ` ${className}` : ""}`}
        aria-label={ariaLabel}
      >
        <AppsIcon />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="ui-apps-positioner" sideOffset={8} align="start">
          <Menu.Popup className="ui-apps-menu">
            <div className="ui-apps-head">Your apps</div>
            <div className="ui-apps-grid">
              {apps.map((a) => {
                const isCurrent = a.key === current;
                return (
                  <Menu.LinkItem
                    key={a.key}
                    href={a.href}
                    className={`ui-apps-item${isCurrent ? " is-current" : ""}`}
                    aria-current={isCurrent ? "page" : undefined}
                  >
                    <span
                      className="ui-apps-badge"
                      aria-hidden="true"
                      style={
                        a.accent
                          ? { background: a.accent, color: "#fff" }
                          : undefined
                      }
                    >
                      {badge(a.name)}
                    </span>
                    <span className="ui-apps-name">{a.name}</span>
                    {isCurrent && (
                      <span className="ui-apps-check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                    )}
                  </Menu.LinkItem>
                );
              })}
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
