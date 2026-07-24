import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type TimelineItem = {
  readonly children: React.ReactNode;
  readonly label?: React.ReactNode;
  readonly color?: string;
  readonly dot?: React.ReactNode;
  readonly pending?: boolean;
};

export type TimelineProps = React.ComponentProps<"ol"> & {
  readonly items: ReadonlyArray<TimelineItem>;
  readonly mode?: "left" | "right" | "alternate";
};

/** Places events on Ant's ordered vertical timeline. */
function Timeline({
  className,
  items,
  mode = "left",
  ...props
}: TimelineProps) {
  return (
    <ol
      data-slot="timeline"
      className={cn("m-0 list-none p-0 text-sm", className)}
      {...props}
    >
      {items.map((item, index) => {
        const color =
          item.color === "red"
            ? "#ff4d4f"
            : item.color === "green"
              ? "#52c41a"
              : item.color === "gray"
                ? "#bfbfbf"
                : item.color === "blue" || item.color === undefined
                  ? "#1677ff"
                  : item.color;
        const alternateRight = mode === "alternate" && index % 2 === 1;
        return (
          <li
            key={index}
            className={cn(
              "relative min-h-14 pl-7 before:absolute before:top-3 before:bottom-[-4px] before:left-[5px] before:w-px before:bg-black/6 last:before:hidden dark:before:bg-white/12",
              mode === "right" &&
                "pr-7 pl-0 text-right before:right-[5px] before:left-auto",
              alternateRight &&
                "pr-[calc(50%+28px)] pl-0 text-right before:left-1/2",
              mode === "alternate" &&
                !alternateRight &&
                "ml-1/2 pl-7 before:left-0",
            )}
          >
            <span
              className={cn(
                "bg-background absolute top-1.5 left-0 z-1 flex size-3 items-center justify-center rounded-full border-2",
                mode === "right" && "right-0 left-auto",
                alternateRight && "right-[calc(50%-6px)] left-auto",
                mode === "alternate" && !alternateRight && "-left-1.5",
              )}
              style={{ borderColor: color }}
            >
              {item.dot}
            </span>
            {item.label && (
              <div className="mb-1 text-black/45 dark:text-white/45">
                {item.label}
              </div>
            )}
            <div className="text-black/88 dark:text-white/85">
              {item.children}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export { Timeline };
