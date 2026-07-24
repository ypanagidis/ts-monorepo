import type * as React from "react";

import { cn } from "@acme/ui-ant";

type WatermarkStyle = React.CSSProperties & {
  "--watermark-color"?: string;
  "--watermark-content"?: string;
  "--watermark-font-size"?: string;
  "--watermark-gap-x"?: string;
  "--watermark-gap-y"?: string;
  "--watermark-rotate"?: string;
};

export type WatermarkProps = React.ComponentProps<"div"> & {
  readonly content: string;
  readonly color?: string;
  readonly fontSize?: number;
  readonly gap?: readonly [number, number];
  readonly rotate?: number;
};

/** Overlays repeated, non-interactive text across protected content. */
function Watermark({
  className,
  content,
  color = "rgb(0 0 0 / 15%)",
  fontSize = 16,
  gap = [100, 100],
  rotate = -22,
  children,
  style,
  ...props
}: WatermarkProps) {
  const watermarkStyle: WatermarkStyle = {
    ...style,
    "--watermark-color": color,
    "--watermark-content": `"${content.replaceAll('"', '\\"')}"`,
    "--watermark-font-size": `${fontSize}px`,
    "--watermark-gap-x": `${gap[0]}px`,
    "--watermark-gap-y": `${gap[1]}px`,
    "--watermark-rotate": `${rotate}deg`,
  };

  return (
    <div
      data-slot="watermark"
      className={cn(
        "relative before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-[repeating-conic-gradient(from_0deg_at_50%_50%,transparent_0deg_360deg)] before:content-[''] after:pointer-events-none after:absolute after:inset-0 after:z-10 after:flex after:items-center after:justify-center after:overflow-hidden after:text-[length:var(--watermark-font-size)] after:font-normal after:whitespace-pre after:text-[var(--watermark-color)] after:content-[var(--watermark-content)]",
        className,
      )}
      style={watermarkStyle}
      {...props}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden opacity-70"
        style={{
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="${gap[0]}" height="${gap[1]}"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" transform="rotate(${rotate} ${gap[0] / 2} ${gap[1] / 2})" fill="${color}" font-family="Arial" font-size="${fontSize}">${content}</text></svg>`,
          )}")`,
        }}
      />
    </div>
  );
}

export { Watermark };
