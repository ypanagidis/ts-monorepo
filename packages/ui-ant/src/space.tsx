import * as React from "react";

import { cn } from "@acme/ui-ant";

export type SpaceProps = React.ComponentProps<"div"> & {
  readonly direction?: "horizontal" | "vertical";
  readonly size?: "small" | "middle" | "large" | number;
  readonly wrap?: boolean;
  readonly split?: React.ReactNode;
};

/** Separates sibling controls using Ant's standard gap scale. */
function Space({
  className,
  direction = "horizontal",
  size = "small",
  wrap = false,
  split,
  children,
  style,
  ...props
}: SpaceProps) {
  const resolvedGap =
    typeof size === "number"
      ? size
      : {
          small: 8,
          middle: 16,
          large: 24,
        }[size];
  const spaceStyle: React.CSSProperties = { ...style, gap: resolvedGap };
  const items = React.Children.toArray(children);

  return (
    <div
      data-slot="space"
      className={cn(
        "inline-flex items-center",
        direction === "vertical" && "flex-col items-start",
        wrap && "flex-wrap",
        className,
      )}
      style={spaceStyle}
      {...props}
    >
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && split}
          <div data-slot="space-item">{item}</div>
        </React.Fragment>
      ))}
    </div>
  );
}

function SpaceCompact({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="space-compact"
      className={cn(
        "inline-flex [&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none",
        className,
      )}
      {...props}
    />
  );
}

export { Space, SpaceCompact };
