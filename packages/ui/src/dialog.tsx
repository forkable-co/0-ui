// Dialog — a controlled modal built on Base UI's headless Dialog. Base UI owns
// the mechanics (focus trap, scroll lock, Esc/outside dismiss, ARIA dialog
// roles); @forkable-co/ui owns the look from @forkable-co/tokens. Compose the
// body as children; pass `footer` for the action row.
import type { ReactNode } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** Max width of the popup. "sm" ~ 380px, "md" ~ 520px, "lg" ~ 680px. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size = "md",
  className,
}: DialogProps) {
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="ui-dialog-backdrop" />
        <BaseDialog.Popup
          className={`ui-dialog ui-dialog--${size}${className ? ` ${className}` : ""}`}
        >
          <div className="ui-dialog-head">
            <BaseDialog.Title className="ui-dialog-title">{title}</BaseDialog.Title>
            <BaseDialog.Close className="ui-dialog-x" aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </BaseDialog.Close>
          </div>
          {description != null && (
            <BaseDialog.Description className="ui-dialog-desc">
              {description}
            </BaseDialog.Description>
          )}
          {children != null && <div className="ui-dialog-body">{children}</div>}
          {footer != null && <div className="ui-dialog-foot">{footer}</div>}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export const DialogClose = BaseDialog.Close;
