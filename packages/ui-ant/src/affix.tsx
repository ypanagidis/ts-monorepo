"use client";

import * as React from "react";

import { cn } from "@acme/ui-ant";

export type AffixProps = React.ComponentProps<"div"> & {
  readonly offsetTop?: number;
  readonly offsetBottom?: number;
};

/** Keeps content pinned to a viewport edge while its container remains visible. */
function Affix({
  className,
  offsetTop,
  offsetBottom,
  style,
  ...props
}: AffixProps) {
  const affixStyle: React.CSSProperties = {
    ...style,
    position: "sticky",
    top: offsetTop,
    bottom: offsetBottom,
    zIndex: 10,
  };

  return (
    <div
      data-slot="affix"
      className={cn("w-fit", className)}
      style={affixStyle}
      {...props}
    />
  );
}

export { Affix };
