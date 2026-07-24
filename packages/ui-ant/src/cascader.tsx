"use client";

import * as React from "react";

import { CheckOutlined, RightOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type CascaderOption = {
  readonly value: string;
  readonly label: React.ReactNode;
  readonly disabled?: boolean;
  readonly children?: ReadonlyArray<CascaderOption>;
};

export type CascaderProps = Omit<
  React.ComponentProps<"button">,
  "onChange" | "value"
> & {
  readonly options: ReadonlyArray<CascaderOption>;
  readonly value?: ReadonlyArray<string>;
  readonly defaultValue?: ReadonlyArray<string>;
  readonly placeholder?: string;
  readonly onChange?: (
    value: ReadonlyArray<string>,
    options: ReadonlyArray<CascaderOption>,
  ) => void;
};

/** Selects a value through a hierarchy of Ant-style option columns. */
function Cascader({
  className,
  options,
  value,
  defaultValue = [],
  placeholder = "Please select",
  onChange,
  ...props
}: CascaderProps) {
  const [open, setOpen] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [activePath, setActivePath] = React.useState<ReadonlyArray<string>>(
    value ?? defaultValue,
  );
  const resolvedValue = value ?? internalValue;

  const selectedOptions: Array<CascaderOption> = [];
  let levelOptions = options;
  for (const segment of resolvedValue) {
    const option = levelOptions.find(
      (candidate) => candidate.value === segment,
    );
    if (!option) break;
    selectedOptions.push(option);
    levelOptions = option.children ?? [];
  }

  const columns: Array<ReadonlyArray<CascaderOption>> = [options];
  let activeOptions = options;
  for (const segment of activePath) {
    const option = activeOptions.find(
      (candidate) => candidate.value === segment,
    );
    if (!option?.children) break;
    columns.push(option.children);
    activeOptions = option.children;
  }

  const choose = (option: CascaderOption, level: number) => {
    const nextPath = [...activePath.slice(0, level), option.value];
    setActivePath(nextPath);
    if (option.children && option.children.length > 0) return;

    const pathOptions: Array<CascaderOption> = [];
    let candidates = options;
    for (const segment of nextPath) {
      const candidate = candidates.find((item) => item.value === segment);
      if (!candidate) break;
      pathOptions.push(candidate);
      candidates = candidate.children ?? [];
    }
    if (value === undefined) setInternalValue(nextPath);
    onChange?.(nextPath, pathOptions);
    setOpen(false);
  };

  return (
    <div data-slot="cascader" className="relative inline-flex">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "border-input bg-background focus:border-primary flex h-8 min-w-45 cursor-pointer items-center justify-between gap-3 rounded-lg border px-[11px] text-sm transition-all outline-none hover:border-[#4096ff] focus:shadow-[0_0_0_2px_#e6f4ff]",
          className,
        )}
        onClick={() => setOpen((current) => !current)}
        {...props}
      >
        <span
          className={cn(
            "truncate",
            selectedOptions.length === 0 && "text-black/25 dark:text-white/25",
          )}
        >
          {selectedOptions.length > 0
            ? selectedOptions.map((option, index) => (
                <React.Fragment key={option.value}>
                  {index > 0 && " / "}
                  {option.label}
                </React.Fragment>
              ))
            : placeholder}
        </span>
        <RightOutlined className="rotate-90 text-[10px] text-black/25" />
      </button>
      {open && (
        <div
          data-slot="cascader-popup"
          className="bg-popover absolute top-[calc(100%+4px)] left-0 z-50 flex overflow-hidden rounded-lg shadow"
        >
          {columns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              role="listbox"
              className="max-h-72 min-w-28 overflow-y-auto border-r border-black/6 p-1 last:border-r-0 dark:border-white/12"
            >
              {column.map((option) => {
                const selected = activePath[columnIndex] === option.value;
                return (
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    key={option.value}
                    disabled={option.disabled}
                    className={cn(
                      "flex min-h-8 w-full cursor-pointer items-center gap-4 rounded-md px-3 text-left text-sm hover:bg-black/4 disabled:cursor-not-allowed disabled:text-black/25 dark:hover:bg-white/8",
                      selected && "bg-black/4 font-medium dark:bg-white/8",
                    )}
                    onClick={() => choose(option, columnIndex)}
                  >
                    <span className="flex-1 whitespace-nowrap">
                      {option.label}
                    </span>
                    {resolvedValue[columnIndex] === option.value &&
                      !option.children && (
                        <CheckOutlined className="text-primary" />
                      )}
                    {option.children && (
                      <RightOutlined className="text-[10px]" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export { Cascader };
