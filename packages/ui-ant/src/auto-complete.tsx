"use client";

import * as React from "react";

import { DownOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type AutoCompleteOption = {
  readonly value: string;
  readonly label?: React.ReactNode;
  readonly disabled?: boolean;
};

export type AutoCompleteProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "value"
> & {
  readonly options: ReadonlyArray<AutoCompleteOption>;
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onChange?: (value: string) => void;
  readonly onSelect?: (value: string, option: AutoCompleteOption) => void;
};

/** Provides searchable suggestions with Ant input geometry and keyboard behavior. */
function AutoComplete({
  className,
  options,
  value,
  defaultValue = "",
  onChange,
  onSelect,
  ...props
}: AutoCompleteProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const listboxId = React.useId();
  const resolvedValue = value ?? internalValue;
  const filtered = options.filter((option) =>
    option.value
      .toLocaleLowerCase()
      .includes(resolvedValue.toLocaleLowerCase()),
  );

  const updateValue = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onChange?.(nextValue);
  };

  return (
    <div data-slot="auto-complete" className="relative inline-flex w-60">
      <input
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
        aria-controls={listboxId}
        data-slot="auto-complete-input"
        className={cn(
          "border-input bg-background text-foreground focus:border-primary h-8 w-full rounded-lg border px-[11px] pr-8 text-sm transition-all outline-none placeholder:text-black/25 hover:border-[#4096ff] focus:shadow-[0_0_0_2px_#e6f4ff] disabled:cursor-not-allowed disabled:bg-black/4 disabled:text-black/25 dark:placeholder:text-white/25 dark:focus:shadow-[0_0_0_2px_#15325b]",
          className,
        )}
        value={resolvedValue}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 100)}
        onChange={(event) => {
          updateValue(event.currentTarget.value);
          setOpen(true);
        }}
        {...props}
      />
      <DownOutlined
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-black/25 dark:text-white/25"
      />
      {open && filtered.length > 0 && (
        <div
          id={listboxId}
          role="listbox"
          data-slot="auto-complete-popup"
          className="bg-popover absolute top-[calc(100%+4px)] left-0 z-50 max-h-64 w-full overflow-auto rounded-lg p-1 shadow"
        >
          {filtered.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === resolvedValue}
              key={option.value}
              disabled={option.disabled}
              className="text-foreground flex min-h-8 w-full cursor-pointer items-center rounded-md px-3 text-left text-sm outline-none hover:bg-black/4 focus:bg-black/4 disabled:cursor-not-allowed disabled:text-black/25 dark:hover:bg-white/8 dark:focus:bg-white/8"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                updateValue(option.value);
                onSelect?.(option.value, option);
                setOpen(false);
              }}
            >
              {option.label ?? option.value}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export { AutoComplete };
