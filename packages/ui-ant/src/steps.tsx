import type * as React from "react";

import { CheckOutlined, CloseOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type StepItem = {
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly subTitle?: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly status?: "wait" | "process" | "finish" | "error";
  readonly disabled?: boolean;
};

export type StepsProps = React.ComponentProps<"ol"> & {
  readonly items: ReadonlyArray<StepItem>;
  readonly current?: number;
  readonly direction?: "horizontal" | "vertical";
  readonly size?: "default" | "small";
  readonly onChange?: (current: number) => void;
};

/** Visualizes progress through an ordered Ant workflow. */
function Steps({
  className,
  items,
  current = 0,
  direction = "horizontal",
  size = "default",
  onChange,
  ...props
}: StepsProps) {
  return (
    <ol
      data-slot="steps"
      data-direction={direction}
      className={cn(
        "m-0 flex w-full list-none p-0 text-sm data-[direction=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      {items.map((item, index) => {
        const status =
          item.status ??
          (index < current ? "finish" : index === current ? "process" : "wait");
        return (
          <li
            key={index}
            data-status={status}
            className={cn(
              "group relative flex min-w-0 flex-1 gap-3 pb-4 after:absolute after:top-4 after:left-8 after:h-px after:w-[calc(100%-32px)] after:bg-black/6 last:after:hidden dark:after:bg-white/12",
              direction === "vertical" &&
                "min-h-20 flex-none after:top-8 after:left-4 after:h-[calc(100%-32px)] after:w-px",
            )}
          >
            <button
              type="button"
              disabled={item.disabled || !onChange}
              className={cn(
                "bg-background relative z-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-black/15 text-sm text-black/45 disabled:cursor-default dark:border-white/18 dark:text-white/45",
                size === "small" && "size-6 text-xs",
                status === "process" && "border-primary bg-primary text-white",
                status === "finish" && "border-primary text-primary",
                status === "error" && "border-[#ff4d4f] text-[#ff4d4f]",
              )}
              onClick={() => onChange?.(index)}
            >
              {item.icon ??
                (status === "finish" ? (
                  <CheckOutlined />
                ) : status === "error" ? (
                  <CloseOutlined />
                ) : (
                  index + 1
                ))}
            </button>
            <div className="min-w-0 pt-1">
              <div
                className={cn(
                  "text-base text-black/88 dark:text-white/85",
                  size === "small" && "text-sm",
                  status === "wait" && "text-black/45 dark:text-white/45",
                  status === "error" && "text-[#ff4d4f]",
                )}
              >
                {item.title}
                {item.subTitle && (
                  <span className="ml-2 text-sm text-black/45 dark:text-white/45">
                    {item.subTitle}
                  </span>
                )}
              </div>
              {item.description && (
                <div className="mt-1 text-sm text-black/45 dark:text-white/45">
                  {item.description}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export { Steps };
