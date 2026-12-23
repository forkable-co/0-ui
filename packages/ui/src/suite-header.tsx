// SuiteHeader — the shared top bar that makes the deployed apps feel like one
// product: the AppSwitcher launcher + a brand/product label on the left, and an
// org/user menu (with sign out) on the right. Drop it at the top of each app.
//
// Presentational only: the app supplies the entitled `apps`, the `current` one, and
// the signed-in `user`/`org` (all from id0), plus an `onSignOut` callback. The
// header neither fetches nor navigates on its own beyond the app links.
import type { ReactNode } from "react";
import { Menu } from "@base-ui/react/menu";
import { AppSwitcher, type SuiteApp } from "./app-switcher";
import { ChevronIcon, SignOutIcon } from "./icons";

export type SuiteUser = {
  name: string;
  email?: string;
};

export type SuiteHeaderProps = {
  /** The current product's display name, shown next to the launcher. */
  product: string;
  /** The org's entitled products, for the launcher. */
  apps: SuiteApp[];
  /** The current product's key (marked in the launcher). */
  current?: string;
  /** The signed-in user; omit to hide the user menu (e.g. a public page). */
  user?: SuiteUser;
  /** The active org's name, shown in the user menu. */
  org?: string;
  /** Called when the user chooses "Sign out". */
  onSignOut?: () => void;
  /** Optional brand mark (logo) rendered before the product name. */
  brand?: ReactNode;
  className?: string;
};

export function SuiteHeader({
  product,
  apps,
  current,
  user,
  org,
  onSignOut,
  brand,
  className,
}: SuiteHeaderProps) {
  return (
    <header className={`ui-suitehead${className ? ` ${className}` : ""}`}>
      <div className="ui-suitehead-left">
        <AppSwitcher apps={apps} current={current} />
        {brand && <span className="ui-suitehead-brand">{brand}</span>}
        <span className="ui-suitehead-product">{product}</span>
      </div>

      {user && (
        <div className="ui-suitehead-right">
          <Menu.Root>
            <Menu.Trigger className="ui-usermenu-trigger" aria-label="Account">
              <span className="ui-usermenu-avatar" aria-hidden="true">
                {user.name.trim().charAt(0).toUpperCase() || "?"}
              </span>
              <span className="ui-usermenu-name">{user.name}</span>
              <span className="ui-usermenu-chev" aria-hidden="true">
                <ChevronIcon />
              </span>
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner className="ui-usermenu-positioner" sideOffset={8} align="end">
                <Menu.Popup className="ui-usermenu-menu">
                  <div className="ui-usermenu-id">
                    <div className="ui-usermenu-id-name">{user.name}</div>
                    {user.email && <div className="ui-usermenu-id-sub">{user.email}</div>}
                    {org && <div className="ui-usermenu-id-org">{org}</div>}
                  </div>
                  <Menu.Separator className="ui-usermenu-sep" />
                  <Menu.Item
                    className="ui-usermenu-item"
                    onClick={() => onSignOut?.()}
                    disabled={!onSignOut}
                  >
                    <span className="ui-usermenu-item-icon" aria-hidden="true">
                      <SignOutIcon />
                    </span>
                    Sign out
                  </Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      )}
    </header>
  );
}
