import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type MasonryProps = React.ComponentProps<"div"> & {
  readonly columns?: number;
  readonly gap?: number;
};

/** Lays children into balanced CSS columns using Ant spacing. */
function Masonry({
  className,
  columns = 3,
  gap = 16,
  style,
  ...props
}: MasonryProps) {
  const masonryStyle: React.CSSProperties = {
    ...style,
    columnCount: Math.max(1, columns),
    columnGap: gap,
  };

  return (
    <div
      data-slot="masonry"
      className={cn("[&>*]:mb-4 [&>*]:break-inside-avoid", className)}
      style={masonryStyle}
      {...props}
    />
  );
}

export { Masonry };
