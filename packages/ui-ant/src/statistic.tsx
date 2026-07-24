import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type StatisticProps = React.ComponentProps<"div"> & {
  readonly title?: React.ReactNode;
  readonly value: string | number;
  readonly precision?: number;
  readonly prefix?: React.ReactNode;
  readonly suffix?: React.ReactNode;
  readonly formatter?: (value: string | number) => React.ReactNode;
};

/** Displays a prominent numeric or textual metric in Ant's hierarchy. */
function Statistic({
  className,
  title,
  value,
  precision,
  prefix,
  suffix,
  formatter,
  ...props
}: StatisticProps) {
  const formattedValue = formatter
    ? formatter(value)
    : typeof value === "number" && precision !== undefined
      ? value.toFixed(precision)
      : value;

  return (
    <div data-slot="statistic" className={cn("text-sm", className)} {...props}>
      {title && (
        <div className="mb-1 text-black/45 dark:text-white/45">{title}</div>
      )}
      <div className="flex items-baseline gap-1 text-2xl leading-[1.333] text-black/88 dark:text-white/85">
        {prefix}
        <span>{formattedValue}</span>
        {suffix}
      </div>
    </div>
  );
}

export { Statistic };
