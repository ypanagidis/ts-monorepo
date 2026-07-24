import type * as React from "react";

import { LoadingOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type SpinProps = React.ComponentProps<"div"> & {
  readonly spinning?: boolean;
  readonly size?: "small" | "default" | "large";
  readonly tip?: React.ReactNode;
  readonly fullscreen?: boolean;
};

/** Shows Ant's loading indicator alone or overlaid on nested content. */
function Spin({
  className,
  spinning = true,
  size = "default",
  tip,
  fullscreen = false,
  children,
  ...props
}: SpinProps) {
  const indicator = (
    <div
      role="status"
      className={cn(
        "text-primary flex flex-col items-center gap-2",
        size === "small" && "text-sm",
        size === "default" && "text-xl",
        size === "large" && "text-3xl",
      )}
    >
      <LoadingOutlined spin />
      {tip && <span className="text-sm">{tip}</span>}
    </div>
  );

  if (!children) {
    return (
      <div
        data-slot="spin"
        className={cn(
          "inline-flex",
          fullscreen &&
            "bg-background/65 fixed inset-0 z-1000 items-center justify-center",
          className,
        )}
        {...props}
      >
        {spinning && indicator}
      </div>
    );
  }

  return (
    <div data-slot="spin" className={cn("relative", className)} {...props}>
      <div className={cn(spinning && "pointer-events-none opacity-50")}>
        {children}
      </div>
      {spinning && (
        <div className="absolute inset-0 flex items-center justify-center">
          {indicator}
        </div>
      )}
    </div>
  );
}

export { Spin };
