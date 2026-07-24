"use client";

import type * as React from "react";

import { ClockCircleOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type TimePickerProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "type"
> & {
  readonly onValueChange?: (value: string) => void;
};

/** Renders a native time picker with Ant control chrome. */
function TimePicker({ className, onValueChange, ...props }: TimePickerProps) {
  return (
    <label
      data-slot="time-picker"
      className={cn(
        "border-input bg-background has-focus:border-primary inline-flex h-8 min-w-30 items-center gap-2 rounded-lg border px-[11px] text-sm transition-all hover:border-[#4096ff] has-focus:shadow-[0_0_0_2px_#e6f4ff]",
        className,
      )}
    >
      <input
        type="time"
        className="min-w-0 flex-1 bg-transparent [color-scheme:inherit] outline-none [&::-webkit-calendar-picker-indicator]:hidden"
        onChange={(event) => onValueChange?.(event.currentTarget.value)}
        {...props}
      />
      <ClockCircleOutlined className="text-black/25 dark:text-white/25" />
    </label>
  );
}

export { TimePicker };
