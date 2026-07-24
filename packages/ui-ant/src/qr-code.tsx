import type * as React from "react";

import { QRCodeSVG } from "qrcode.react";

import { cn } from "@acme/ui-ant";

export type QRCodeProps = React.ComponentProps<"div"> & {
  readonly value: string;
  readonly size?: number;
  readonly color?: string;
  readonly bgColor?: string;
  readonly status?: "active" | "expired" | "loading" | "scanned";
  readonly icon?: string;
};

/** Encodes a value as an Ant-framed SVG QR code. */
function QRCode({
  className,
  value,
  size = 160,
  color = "#000000",
  bgColor = "#ffffff",
  status = "active",
  icon,
  style,
  ...props
}: QRCodeProps) {
  const frameStyle: React.CSSProperties = {
    ...style,
    width: size,
    height: size,
    backgroundColor: bgColor,
  };

  return (
    <div
      data-slot="qr-code"
      className={cn(
        "relative inline-flex items-center justify-center rounded-lg border border-black/6 p-3 dark:border-white/12",
        className,
      )}
      style={frameStyle}
      {...props}
    >
      <QRCodeSVG
        value={value}
        size={size - 24}
        fgColor={color}
        bgColor={bgColor}
        imageSettings={
          icon
            ? {
                src: icon,
                width: 24,
                height: 24,
                excavate: true,
              }
            : undefined
        }
      />
      {status !== "active" && (
        <div className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-white/95 text-sm text-black/88">
          {status === "expired" && "QR code expired"}
          {status === "loading" && "Loading…"}
          {status === "scanned" && "Scanned"}
        </div>
      )}
    </div>
  );
}

export { QRCode };
