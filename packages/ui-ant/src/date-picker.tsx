"use client";

import * as React from "react";

import { CalendarOutlined, SwapRightOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type DatePickerProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "type"
> & {
  readonly onValueChange?: (value: string) => void;
  readonly status?: "error" | "warning";
};

/** Renders a native date input with Ant picker chrome. */
function DatePicker({
  className,
  onValueChange,
  status,
  ...props
}: DatePickerProps) {
  return (
    <label
      data-slot="date-picker"
      data-status={status}
      className={cn(
        "border-input bg-background has-focus:border-primary inline-flex h-8 min-w-35 items-center gap-2 rounded-lg border px-[11px] text-sm transition-all hover:border-[#4096ff] has-focus:shadow-[0_0_0_2px_#e6f4ff] data-[status=error]:border-[#ff4d4f] data-[status=warning]:border-[#faad14]",
        className,
      )}
    >
      <input
        type="date"
        className="min-w-0 flex-1 bg-transparent [color-scheme:inherit] outline-none [&::-webkit-calendar-picker-indicator]:hidden"
        onChange={(event) => onValueChange?.(event.currentTarget.value)}
        {...props}
      />
      <CalendarOutlined className="text-black/25 dark:text-white/25" />
    </label>
  );
}

export type RangePickerProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  readonly value?: readonly [string, string];
  readonly defaultValue?: readonly [string, string];
  readonly onChange?: (value: readonly [string, string]) => void;
};

/** Selects a start and end date in a single Ant control. */
function RangePicker({
  className,
  value,
  defaultValue = ["", ""],
  onChange,
  ...props
}: RangePickerProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const resolvedValue = value ?? internalValue;

  const update = (index: 0 | 1, next: string) => {
    const nextValue: readonly [string, string] =
      index === 0 ? [next, resolvedValue[1]] : [resolvedValue[0], next];
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  return (
    <div
      data-slot="range-picker"
      className={cn(
        "border-input bg-background focus-within:border-primary inline-flex h-8 items-center gap-2 rounded-lg border px-[11px] text-sm transition-all focus-within:shadow-[0_0_0_2px_#e6f4ff] hover:border-[#4096ff]",
        className,
      )}
      {...props}
    >
      <input
        type="date"
        aria-label="Start date"
        value={resolvedValue[0]}
        className="w-29 bg-transparent [color-scheme:inherit] outline-none [&::-webkit-calendar-picker-indicator]:hidden"
        onChange={(event) => update(0, event.currentTarget.value)}
      />
      <SwapRightOutlined className="text-black/25 dark:text-white/25" />
      <input
        type="date"
        aria-label="End date"
        value={resolvedValue[1]}
        className="w-29 bg-transparent [color-scheme:inherit] outline-none [&::-webkit-calendar-picker-indicator]:hidden"
        onChange={(event) => update(1, event.currentTarget.value)}
      />
      <CalendarOutlined className="text-black/25 dark:text-white/25" />
    </div>
  );
}

export { DatePicker, RangePicker };
