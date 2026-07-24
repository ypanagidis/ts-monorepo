"use client";

import * as React from "react";

import { cn } from "@acme/ui-ant";

export type MentionOption = {
  readonly value: string;
  readonly label?: React.ReactNode;
  readonly disabled?: boolean;
};

export type MentionsProps = Omit<
  React.ComponentProps<"textarea">,
  "onChange"
> & {
  readonly options: ReadonlyArray<MentionOption>;
  readonly prefix?: string;
  readonly onValueChange?: (value: string) => void;
};

/** Textarea that suggests mention values after a configurable prefix. */
function Mentions({
  className,
  options,
  prefix = "@",
  onValueChange,
  value,
  defaultValue,
  ...props
}: MentionsProps) {
  const [internalValue, setInternalValue] = React.useState(
    typeof defaultValue === "string" ? defaultValue : "",
  );
  const [open, setOpen] = React.useState(false);
  const resolvedValue = typeof value === "string" ? value : internalValue;
  const query = resolvedValue.slice(resolvedValue.lastIndexOf(prefix) + 1);
  const filtered = options.filter((option) =>
    option.value.toLowerCase().includes(query.toLowerCase()),
  );

  const update = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
    setOpen(nextValue.lastIndexOf(prefix) >= 0);
  };

  const insert = (option: MentionOption) => {
    const prefixIndex = resolvedValue.lastIndexOf(prefix);
    const start =
      prefixIndex < 0
        ? `${resolvedValue}${prefix}`
        : resolvedValue.slice(0, prefixIndex + 1);
    update(`${start}${option.value} `);
    setOpen(false);
  };

  return (
    <div data-slot="mentions" className="relative inline-flex w-72">
      <textarea
        className={cn(
          "border-input bg-background focus:border-primary min-h-20 w-full resize-y rounded-lg border px-[11px] py-1 text-sm transition-all outline-none placeholder:text-black/25 hover:border-[#4096ff] focus:shadow-[0_0_0_2px_#e6f4ff]",
          className,
        )}
        value={resolvedValue}
        onChange={(event) => update(event.currentTarget.value)}
        {...props}
      />
      {open && filtered.length > 0 && (
        <div
          role="listbox"
          className="bg-popover absolute top-[calc(100%+4px)] left-0 z-50 min-w-36 rounded-lg p-1 shadow"
        >
          {filtered.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected="false"
              key={option.value}
              disabled={option.disabled}
              className="flex min-h-8 w-full cursor-pointer items-center rounded-md px-3 text-left text-sm hover:bg-black/4 disabled:cursor-not-allowed disabled:text-black/25 dark:hover:bg-white/8"
              onClick={() => insert(option)}
            >
              {option.label ?? option.value}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export { Mentions };
