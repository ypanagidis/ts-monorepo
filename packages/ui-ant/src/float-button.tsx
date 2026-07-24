"use client";

import type * as React from "react";

import { QuestionOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type FloatButtonProps = React.ComponentProps<"button"> & {
  readonly description?: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly shape?: "circle" | "square";
  readonly variant?: "default" | "primary";
};

/** Renders a floating Ant action button with optional text. */
function FloatButton({
  className,
  description,
  icon,
  shape = "circle",
  variant = "default",
  ...props
}: FloatButtonProps) {
  return (
    <button
      type="button"
      data-slot="float-button"
      data-shape={shape}
      data-variant={variant}
      className={cn(
        "flex size-10 cursor-pointer flex-col items-center justify-center gap-0.5 border border-black/6 bg-white text-sm text-black/88 shadow transition-colors hover:bg-black/2 dark:border-white/12 dark:bg-[#1f1f1f] dark:text-white/85",
        shape === "circle" ? "rounded-full" : "rounded-lg",
        description && "size-auto min-h-10 min-w-10 px-2 py-1 text-[10px]",
        variant === "primary" &&
          "border-primary bg-primary text-white hover:bg-[#4096ff]",
        className,
      )}
      {...props}
    >
      <span className="text-base leading-none">
        {icon ?? <QuestionOutlined />}
      </span>
      {description && <span>{description}</span>}
    </button>
  );
}

function FloatButtonGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="float-button-group"
      className={cn(
        "fixed right-6 bottom-6 z-40 flex flex-col items-center gap-3",
        className,
      )}
      {...props}
    />
  );
}

export { FloatButton, FloatButtonGroup };
