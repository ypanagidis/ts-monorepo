"use client";

import * as React from "react";

import { VerticalAlignTopOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type BackTopProps = React.ComponentProps<"button"> & {
  readonly visibilityHeight?: number;
};

/** Scrolls the document to the top and appears after a configurable threshold. */
function BackTop({
  className,
  visibilityHeight = 400,
  children,
  ...props
}: BackTopProps) {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const update = () => setVisible(window.scrollY >= visibilityHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [visibilityHeight]);

  if (!visible) return null;

  return (
    <button
      type="button"
      data-slot="back-top"
      aria-label="Back to top"
      className={cn(
        "fixed right-10 bottom-10 z-40 flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-black/45 text-lg text-white shadow transition-colors hover:bg-black/65",
        className,
      )}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      {...props}
    >
      {children ?? <VerticalAlignTopOutlined />}
    </button>
  );
}

export { BackTop };
