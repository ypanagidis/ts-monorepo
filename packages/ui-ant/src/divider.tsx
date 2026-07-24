import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type DividerProps = React.ComponentProps<"div"> & {
  readonly orientation?: "horizontal" | "vertical";
  readonly plain?: boolean;
  readonly dashed?: boolean;
  readonly titlePlacement?: "start" | "center" | "end";
};

/** Separates content with Ant's optional labeled divider. */
function Divider({
  className,
  orientation = "horizontal",
  plain = false,
  dashed = false,
  titlePlacement = "center",
  children,
  ...props
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        data-slot="divider"
        className={cn(
          "relative top-[-0.06em] mx-2 inline-block h-[0.9em] border-l border-black/6 align-middle dark:border-white/12",
          dashed && "border-dashed",
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      data-slot="divider"
      data-placement={titlePlacement}
      className={cn(
        "my-6 flex w-full items-center gap-4 border-black/6 text-sm font-semibold text-black/88 before:h-px before:flex-1 before:bg-current before:opacity-[0.068] after:h-px after:flex-1 after:bg-current after:opacity-[0.068] data-[placement=end]:before:flex-[1_1_100%] data-[placement=end]:after:flex-[0_1_5%] data-[placement=start]:before:flex-[0_1_5%] data-[placement=start]:after:flex-[1_1_100%] dark:border-white/12 dark:text-white/85",
        plain && "font-normal",
        dashed &&
          "before:bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)] after:bg-[repeating-linear-gradient(to_right,currentColor_0_4px,transparent_4px_8px)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Divider };
