"use client";

import * as React from "react";

import { DownOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type ColorPickerProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "type" | "value"
> & {
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onChange?: (value: string) => void;
  readonly showText?: boolean;
};

/** Uses the platform color chooser behind Ant's color-picker trigger. */
function ColorPicker({
  className,
  value,
  defaultValue = "#1677ff",
  onChange,
  showText = false,
  disabled,
  ...props
}: ColorPickerProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const resolvedValue = value ?? internalValue;

  return (
    <label
      data-slot="color-picker"
      className={cn(
        "border-input bg-background has-focus:border-primary relative inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border px-1.5 text-sm transition-all hover:border-[#4096ff] has-focus:shadow-[0_0_0_2px_#e6f4ff] has-disabled:cursor-not-allowed has-disabled:bg-black/4 has-disabled:opacity-65",
        className,
      )}
    >
      <span
        className="size-5 rounded-sm border border-black/6"
        style={{ backgroundColor: resolvedValue }}
      />
      {showText && (
        <span className="min-w-14 font-mono uppercase">{resolvedValue}</span>
      )}
      <DownOutlined className="text-[10px] text-black/45" />
      <input
        type="color"
        value={resolvedValue}
        disabled={disabled}
        className="absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
        onChange={(event) => {
          const nextValue = event.currentTarget.value;
          if (value === undefined) setInternalValue(nextValue);
          onChange?.(nextValue);
        }}
        {...props}
      />
    </label>
  );
}

export { ColorPicker };
