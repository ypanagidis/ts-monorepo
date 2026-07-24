import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type BadgeStatus =
  | "success"
  | "processing"
  | "default"
  | "error"
  | "warning";

export type BadgeProps = React.ComponentProps<"span"> & {
  readonly count?: React.ReactNode;
  readonly dot?: boolean;
  readonly overflowCount?: number;
  readonly showZero?: boolean;
  readonly status?: BadgeStatus;
  readonly text?: React.ReactNode;
  readonly color?: string;
  readonly size?: "default" | "small";
  readonly offset?: readonly [number, number];
};

const statusColors: Record<BadgeStatus, string> = {
  success: "#52c41a",
  processing: "#1677ff",
  default: "#d9d9d9",
  error: "#ff4d4f",
  warning: "#faad14",
};

/** Displays an Ant status dot or count over optional child content. */
function Badge({
  className,
  count,
  dot = false,
  overflowCount = 99,
  showZero = false,
  status,
  text,
  color,
  size = "default",
  offset = [0, 0],
  children,
  style,
  ...props
}: BadgeProps) {
  const numericCount = typeof count === "number" ? count : undefined;
  const visible =
    dot ||
    status !== undefined ||
    (count !== undefined &&
      (numericCount === undefined || numericCount !== 0 || showZero));
  const displayCount =
    numericCount !== undefined && numericCount > overflowCount
      ? `${overflowCount}+`
      : count;
  const badgeColor = color ?? (status ? statusColors[status] : "#ff4d4f");
  const indicatorStyle: React.CSSProperties = {
    backgroundColor: badgeColor,
    translate: `${offset[0]}px ${offset[1]}px`,
  };

  if (!children && (status || color) && text) {
    return (
      <span
        data-slot="badge-status"
        className={cn("inline-flex items-center gap-2 text-sm", className)}
        style={style}
        {...props}
      >
        <span
          className={cn(
            "size-1.5 rounded-full",
            status === "processing" && "animate-pulse ring-2 ring-[#1677ff]/20",
          )}
          style={{ backgroundColor: badgeColor }}
        />
        <span>{text}</span>
      </span>
    );
  }

  return (
    <span
      data-slot="badge"
      className={cn("relative inline-flex align-middle", className)}
      style={style}
      {...props}
    >
      {children}
      {visible && (
        <sup
          data-slot="badge-indicator"
          className={cn(
            "absolute top-0 right-0 z-1 flex h-5 min-w-5 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full px-1.5 text-center text-xs leading-5 whitespace-nowrap text-white shadow-[0_0_0_1px_#fff]",
            (dot || status) && "size-1.5 h-1.5 min-w-1.5 p-0",
            size === "small" &&
              !dot &&
              !status &&
              "h-3.5 min-w-3.5 px-1 text-[10px] leading-3.5",
            status === "processing" && "animate-pulse ring-2 ring-[#1677ff]/20",
          )}
          style={indicatorStyle}
        >
          {!dot && !status && displayCount}
        </sup>
      )}
    </span>
  );
}

export type BadgeRibbonProps = React.ComponentProps<"div"> & {
  readonly text: React.ReactNode;
  readonly color?: string;
  readonly placement?: "start" | "end";
};

/** Wraps content with an Ant corner ribbon. */
function BadgeRibbon({
  className,
  text,
  color = "#1677ff",
  placement = "end",
  children,
  ...props
}: BadgeRibbonProps) {
  return (
    <div
      data-slot="badge-ribbon-wrapper"
      className={cn("relative", className)}
      {...props}
    >
      {children}
      <div
        data-slot="badge-ribbon"
        className={cn(
          "absolute top-2 z-1 h-6 min-w-18 px-2 text-center text-sm leading-6 text-white shadow",
          placement === "end"
            ? "-right-2 rounded-l-sm"
            : "-left-2 rounded-r-sm",
        )}
        style={{ backgroundColor: color }}
      >
        {text}
      </div>
    </div>
  );
}

export { Badge, BadgeRibbon };
