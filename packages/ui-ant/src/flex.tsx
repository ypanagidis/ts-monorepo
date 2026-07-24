import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type FlexProps = React.ComponentProps<"div"> & {
  readonly vertical?: boolean;
  readonly wrap?: boolean;
  readonly gap?: "small" | "middle" | "large" | number;
  readonly align?: React.CSSProperties["alignItems"];
  readonly justify?: React.CSSProperties["justifyContent"];
};

/** Arranges children with Ant's flex gap scale and alignment vocabulary. */
function Flex({
  className,
  vertical = false,
  wrap = false,
  gap = "small",
  align,
  justify,
  style,
  ...props
}: FlexProps) {
  const resolvedGap =
    typeof gap === "number"
      ? gap
      : {
          small: 8,
          middle: 16,
          large: 24,
        }[gap];
  const flexStyle: React.CSSProperties = {
    ...style,
    alignItems: align,
    justifyContent: justify,
    gap: resolvedGap,
  };

  return (
    <div
      data-slot="flex"
      className={cn(
        "flex",
        vertical && "flex-col",
        wrap && "flex-wrap",
        className,
      )}
      style={flexStyle}
      {...props}
    />
  );
}

export { Flex };
