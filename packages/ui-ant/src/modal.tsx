"use client";

import type * as React from "react";

import { CloseOutlined } from "@ant-design/icons";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

export type ModalProps = DialogPrimitive.Root.Props & {
  readonly title?: React.ReactNode;
  readonly footer?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly width?: number | string;
  readonly closable?: boolean;
  readonly maskClosable?: boolean;
  readonly onCancel?: () => void;
};

/** Presents content in an Ant modal while retaining Base UI dialog semantics. */
function Modal({
  title,
  footer,
  children,
  width = 520,
  closable = true,
  maskClosable = true,
  onCancel,
  ...props
}: ModalProps) {
  const popupStyle: React.CSSProperties = { width };

  return (
    <DialogPrimitive.Root {...props}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          data-slot="modal-mask"
          className="data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 fixed inset-0 z-1000 bg-black/45"
          onClick={maskClosable ? onCancel : undefined}
        />
        <DialogPrimitive.Popup
          data-slot="modal"
          className="bg-popover text-foreground data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 fixed top-25 left-1/2 z-1000 max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-xl px-6 py-5 text-sm shadow outline-none"
          style={popupStyle}
        >
          {closable && (
            <DialogPrimitive.Close
              aria-label="Close modal"
              className="absolute top-3 right-3 flex size-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-black/45 transition-colors hover:bg-black/6 hover:text-black/88 dark:text-white/45 dark:hover:bg-white/8 dark:hover:text-white/85"
              onClick={onCancel}
            >
              <CloseOutlined />
            </DialogPrimitive.Close>
          )}
          {title && (
            <DialogPrimitive.Title className="mb-2 pr-8 text-base font-semibold text-black/88 dark:text-white/85">
              {title}
            </DialogPrimitive.Title>
          )}
          <div data-slot="modal-body">{children}</div>
          {footer && (
            <footer
              data-slot="modal-footer"
              className="mt-3 flex justify-end gap-2"
            >
              {footer}
            </footer>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export { Modal };
