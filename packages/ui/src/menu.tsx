// Menu — a styled dropdown/context menu built on Base UI's headless Menu
// primitive (open state, anchored positioning, keyboard nav, typeahead, focus
// and ARIA menu/menuitem roles). @forkable-co/ui owns the look, drawn from
// @forkable-co/tokens. Replaces the hand-rolled `role="menu"` dropdowns the
// apps ship (overflow menus, context menus, the account menu).
//
// Compositional, like Base UI itself, but pre-styled and with a `Content`
// convenience that bundles Portal + Positioner + Popup:
//
//   <Menu.Root>
//     <Menu.Trigger className="my-btn">…</Menu.Trigger>
//     <Menu.Content>
//       <Menu.Item onClick={…}>Rename</Menu.Item>
//       <Menu.Separator />
//       <Menu.Item danger onClick={…}>Delete</Menu.Item>
//     </Menu.Content>
//   </Menu.Root>
//
// Triggers stay unstyled (the app owns them — a ribbon button, an avatar, …).
import type { ComponentProps, ReactNode } from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { CheckIcon, ChevronIcon } from "./icons";

type PositionerProps = ComponentProps<typeof BaseMenu.Positioner>;

export type MenuContentProps = {
  children: ReactNode;
  className?: string;
  sideOffset?: number;
  align?: PositionerProps["align"];
  side?: PositionerProps["side"];
};

function Content({ children, className, sideOffset = 6, align = "start", side }: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        className="ui-menu-positioner"
        sideOffset={sideOffset}
        align={align}
        side={side}
      >
        <BaseMenu.Popup className={`ui-menu${className ? ` ${className}` : ""}`}>
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export type MenuItemProps = Omit<ComponentProps<typeof BaseMenu.Item>, "className"> & {
  /** Leading icon (decorative). */
  icon?: ReactNode;
  /** Destructive styling. */
  danger?: boolean;
  className?: string;
};

function Item({ icon, danger, children, className, ...rest }: MenuItemProps) {
  return (
    <BaseMenu.Item
      className={`ui-menu-item${danger ? " ui-menu-item--danger" : ""}${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {icon != null && (
        <span className="ui-menu-item-ic" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="ui-menu-item-label">{children}</span>
    </BaseMenu.Item>
  );
}

function Separator(props: ComponentProps<typeof BaseMenu.Separator>) {
  return <BaseMenu.Separator className="ui-menu-sep" {...props} />;
}

function GroupLabel(props: ComponentProps<typeof BaseMenu.GroupLabel>) {
  const { className, ...rest } = props;
  return <BaseMenu.GroupLabel className={`ui-menu-group-label${className ? ` ${className}` : ""}`} {...rest} />;
}

export type MenuCheckboxItemProps = Omit<
  ComponentProps<typeof BaseMenu.CheckboxItem>,
  "className"
> & { className?: string };

function CheckboxItem({ children, className, ...rest }: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      className={`ui-menu-item ui-menu-item--check${className ? ` ${className}` : ""}`}
      {...rest}
    >
      <span className="ui-menu-item-check" aria-hidden="true">
        <BaseMenu.CheckboxItemIndicator>
          <CheckIcon />
        </BaseMenu.CheckboxItemIndicator>
      </span>
      <span className="ui-menu-item-label">{children}</span>
    </BaseMenu.CheckboxItem>
  );
}

export type MenuRadioItemProps = Omit<ComponentProps<typeof BaseMenu.RadioItem>, "className"> & {
  className?: string;
};

function RadioItem({ children, className, ...rest }: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      className={`ui-menu-item ui-menu-item--check${className ? ` ${className}` : ""}`}
      {...rest}
    >
      <span className="ui-menu-item-check" aria-hidden="true">
        <BaseMenu.RadioItemIndicator>
          <CheckIcon />
        </BaseMenu.RadioItemIndicator>
      </span>
      <span className="ui-menu-item-label">{children}</span>
    </BaseMenu.RadioItem>
  );
}

export type MenuSubmenuTriggerProps = Omit<
  ComponentProps<typeof BaseMenu.SubmenuTrigger>,
  "className"
> & { icon?: ReactNode; className?: string };

function SubmenuTrigger({ icon, children, className, ...rest }: MenuSubmenuTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      className={`ui-menu-item ui-menu-item--sub${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {icon != null && (
        <span className="ui-menu-item-ic" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="ui-menu-item-label">{children}</span>
      <span className="ui-menu-item-sub-chev" aria-hidden="true">
        <ChevronIcon />
      </span>
    </BaseMenu.SubmenuTrigger>
  );
}

/** Styled Base UI Menu. Parts mirror Base UI; `Content` bundles the portal,
 *  positioner and popup. */
export const Menu = {
  Root: BaseMenu.Root,
  Trigger: BaseMenu.Trigger,
  Content,
  Item,
  Separator,
  Group: BaseMenu.Group,
  GroupLabel,
  CheckboxItem,
  RadioGroup: BaseMenu.RadioGroup,
  RadioItem,
  SubmenuRoot: BaseMenu.SubmenuRoot,
  SubmenuTrigger,
};
