import type * as React from "react";

import { cn } from "@acme/ui-ant";

type BorderBeamStyle = React.CSSProperties & {
  "--beam-color"?: string;
  "--beam-duration"?: string;
  "--beam-size"?: string;
};

export type BorderBeamProps = React.ComponentProps<"div"> & {
  readonly color?: string;
  readonly duration?: number;
  readonly size?: number;
};

/** Draws an animated highlight around the boundary of its nearest container. */
function BorderBeam({
  className,
  color = "#1677ff",
  duration = 4,
  size = 80,
  style,
  ...props
}: BorderBeamProps) {
  const beamStyle: BorderBeamStyle = {
    ...style,
    "--beam-color": color,
    "--beam-duration": `${duration}s`,
    "--beam-size": `${size}px`,
  };

  return (
    <div
      aria-hidden="true"
      data-slot="border-beam"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] border border-transparent before:absolute before:inset-[-100%] before:animate-[spin_var(--beam-duration)_linear_infinite] before:bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0deg,transparent_330deg,var(--beam-color)_360deg)] after:absolute after:inset-px after:rounded-[inherit] after:bg-[inherit] after:content-['']",
        className,
      )}
      style={beamStyle}
      {...props}
    />
  );
}

export { BorderBeam };
