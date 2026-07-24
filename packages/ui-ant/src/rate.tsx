"use client";

import * as React from "react";

import { StarFilled } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type RateProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  readonly count?: number;
  readonly value?: number;
  readonly defaultValue?: number;
  readonly allowHalf?: boolean;
  readonly allowClear?: boolean;
  readonly disabled?: boolean;
  readonly onChange?: (value: number) => void;
};

/** Collects a star rating with keyboard-accessible Ant interactions. */
function Rate({
  className,
  count = 5,
  value,
  defaultValue = 0,
  allowHalf = false,
  allowClear = true,
  disabled = false,
  onChange,
  ...props
}: RateProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [hoverValue, setHoverValue] = React.useState<number | null>(null);
  const resolvedValue = value ?? internalValue;
  const displayValue = hoverValue ?? resolvedValue;

  const commit = (nextValue: number) => {
    const finalValue =
      allowClear && nextValue === resolvedValue ? 0 : nextValue;
    if (value === undefined) setInternalValue(finalValue);
    onChange?.(finalValue);
  };

  return (
    <div
      role="radiogroup"
      aria-label="Rating"
      data-slot="rate"
      className={cn(
        "inline-flex gap-2 text-xl text-black/6 dark:text-white/12",
        disabled && "cursor-not-allowed opacity-65",
        className,
      )}
      onMouseLeave={() => setHoverValue(null)}
      {...props}
    >
      {Array.from({ length: count }, (_, index) => {
        const starValue = index + 1;
        const active = displayValue >= starValue;
        return (
          <button
            type="button"
            role="radio"
            aria-checked={resolvedValue === starValue}
            aria-label={`${starValue} stars`}
            key={starValue}
            disabled={disabled}
            className={cn(
              "focus-visible:outline-primary relative cursor-pointer border-0 bg-transparent p-0 leading-none transition-transform hover:scale-110 focus-visible:outline-2 disabled:cursor-not-allowed",
              active && "text-[#fadb14]",
            )}
            onMouseEnter={() => setHoverValue(starValue)}
            onClick={() => commit(starValue)}
          >
            <StarFilled />
            {allowHalf && (
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/2 overflow-hidden text-[#fadb14]"
                onMouseEnter={() => setHoverValue(starValue - 0.5)}
                onClick={(event) => {
                  event.stopPropagation();
                  commit(starValue - 0.5);
                }}
              >
                <StarFilled />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export { Rate };
