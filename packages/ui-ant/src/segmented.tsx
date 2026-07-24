"use client";

import * as React from "react";

import { cn } from "@acme/ui-ant";

export type SegmentedOption = {
  readonly value: string;
  readonly label: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly disabled?: boolean;
};

export type SegmentedProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  readonly options: ReadonlyArray<string | SegmentedOption>;
  readonly value?: string;
  readonly defaultValue?: string;
  readonly block?: boolean;
  readonly vertical?: boolean;
  readonly onChange?: (value: string) => void;
};

/** Switches between mutually exclusive Ant segmented options. */
function Segmented({
  className,
  options,
  value,
  defaultValue,
  block = false,
  vertical = false,
  onChange,
  ...props
}: SegmentedProps) {
  const normalized = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
  const firstValue = normalized[0]?.value ?? "";
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? firstValue,
  );
  const resolvedValue = value ?? internalValue;

  return (
    <div
      role="radiogroup"
      data-slot="segmented"
      className={cn(
        "inline-flex rounded-lg bg-black/4 p-0.5 text-sm dark:bg-white/8",
        block && "flex w-full",
        vertical && "flex-col",
        className,
      )}
      {...props}
    >
      {normalized.map((option) => (
        <button
          type="button"
          role="radio"
          aria-checked={resolvedValue === option.value}
          key={option.value}
          disabled={option.disabled}
          className={cn(
            "flex min-h-7 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border-0 bg-transparent px-3 text-black/65 transition-all hover:text-black/88 disabled:cursor-not-allowed disabled:text-black/25 dark:text-white/65 dark:hover:text-white/85",
            resolvedValue === option.value &&
              "bg-white text-black/88 shadow-xs dark:bg-[#1f1f1f] dark:text-white/85",
          )}
          onClick={() => {
            if (value === undefined) setInternalValue(option.value);
            onChange?.(option.value);
          }}
        >
          {option.icon}
          {option.label}
        </button>
      ))}
    </div>
  );
}

export { Segmented };
