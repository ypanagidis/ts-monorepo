"use client";

import * as React from "react";

import { DownOutlined, UpOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type InputNumberProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "type" | "value"
> & {
  readonly value?: number;
  readonly defaultValue?: number;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly onChange?: (value: number | null) => void;
};

/** Numeric input with Ant's compact increment and decrement controls. */
function InputNumber({
  className,
  value,
  defaultValue,
  min,
  max,
  step = 1,
  onChange,
  disabled,
  ...props
}: InputNumberProps) {
  const [internalValue, setInternalValue] = React.useState<number | undefined>(
    defaultValue,
  );
  const resolvedValue = value ?? internalValue;

  const commit = (nextValue: number | null) => {
    if (value === undefined) setInternalValue(nextValue ?? undefined);
    onChange?.(nextValue);
  };

  const stepValue = (direction: 1 | -1) => {
    const base = resolvedValue ?? 0;
    const next = base + step * direction;
    commit(Math.min(max ?? next, Math.max(min ?? next, next)));
  };

  return (
    <div
      data-slot="input-number"
      className={cn(
        "group border-input bg-background focus-within:border-primary relative inline-flex h-8 min-w-22 overflow-hidden rounded-lg border transition-all focus-within:shadow-[0_0_0_2px_#e6f4ff] hover:border-[#4096ff] has-disabled:cursor-not-allowed has-disabled:bg-black/4 has-disabled:text-black/25",
        className,
      )}
    >
      <input
        type="number"
        value={resolvedValue ?? ""}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className="h-full min-w-0 flex-1 [appearance:textfield] bg-transparent px-[11px] pr-7 text-sm outline-none [&::-webkit-inner-spin-button]:appearance-none"
        onChange={(event) => {
          const raw = event.currentTarget.value;
          commit(raw === "" ? null : event.currentTarget.valueAsNumber);
        }}
        {...props}
      />
      <span className="border-input bg-background absolute top-0 right-0 hidden h-full w-5 flex-col border-l group-focus-within:flex group-hover:flex">
        <button
          type="button"
          aria-label="Increase value"
          disabled={disabled || (max !== undefined && resolvedValue === max)}
          className="border-input hover:text-primary flex flex-1 cursor-pointer items-center justify-center border-b text-[8px] text-black/45 disabled:cursor-not-allowed disabled:text-black/15"
          onClick={() => stepValue(1)}
        >
          <UpOutlined />
        </button>
        <button
          type="button"
          aria-label="Decrease value"
          disabled={disabled || (min !== undefined && resolvedValue === min)}
          className="hover:text-primary flex flex-1 cursor-pointer items-center justify-center text-[8px] text-black/45 disabled:cursor-not-allowed disabled:text-black/15"
          onClick={() => stepValue(-1)}
        >
          <DownOutlined />
        </button>
      </span>
    </div>
  );
}

export { InputNumber };
