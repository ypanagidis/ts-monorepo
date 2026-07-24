"use client";

import type * as React from "react";

import { CloseOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type TagColor =
  | "success"
  | "processing"
  | "error"
  | "warning"
  | "default"
  | "magenta"
  | "red"
  | "volcano"
  | "orange"
  | "gold"
  | "lime"
  | "green"
  | "cyan"
  | "blue"
  | "geekblue"
  | "purple";

export type TagProps = React.ComponentProps<"span"> & {
  readonly color?: TagColor;
  readonly variant?: "outlined" | "filled" | "solid";
  readonly closable?: boolean;
  readonly onClose?: () => void;
  readonly icon?: React.ReactNode;
};

const tagColors: Record<TagColor, string> = {
  default:
    "border-black/15 bg-black/2 text-black/88 dark:border-white/18 dark:bg-white/4 dark:text-white/85",
  success: "border-[#b7eb8f] bg-[#f6ffed] text-[#389e0d]",
  processing: "border-[#91caff] bg-[#e6f4ff] text-[#1677ff]",
  error: "border-[#ffccc7] bg-[#fff2f0] text-[#cf1322]",
  warning: "border-[#ffe58f] bg-[#fffbe6] text-[#d48806]",
  magenta: "border-[#ffadd2] bg-[#fff0f6] text-[#c41d7f]",
  red: "border-[#ffa39e] bg-[#fff1f0] text-[#cf1322]",
  volcano: "border-[#ffbb96] bg-[#fff2e8] text-[#d4380d]",
  orange: "border-[#ffd591] bg-[#fff7e6] text-[#d46b08]",
  gold: "border-[#ffe58f] bg-[#fffbe6] text-[#d48806]",
  lime: "border-[#eaff8f] bg-[#fcffe6] text-[#7cb305]",
  green: "border-[#b7eb8f] bg-[#f6ffed] text-[#389e0d]",
  cyan: "border-[#87e8de] bg-[#e6fffb] text-[#08979c]",
  blue: "border-[#91caff] bg-[#e6f4ff] text-[#0958d9]",
  geekblue: "border-[#adc6ff] bg-[#f0f5ff] text-[#1d39c4]",
  purple: "border-[#d3adf7] bg-[#f9f0ff] text-[#531dab]",
};

/** Labels content with Ant's preset semantic and palette colors. */
function Tag({
  className,
  color = "default",
  variant = "outlined",
  closable = false,
  onClose,
  icon,
  children,
  ...props
}: TagProps) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "inline-flex min-h-5 items-center gap-1 rounded-sm border px-[7px] text-xs leading-[18px]",
        tagColors[color],
        variant === "filled" && "border-transparent",
        variant === "solid" && "border-current bg-current text-white",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
      {closable && (
        <button
          type="button"
          aria-label="Close tag"
          className="ml-0.5 cursor-pointer border-0 bg-transparent p-0 text-[10px] text-current opacity-65 hover:opacity-100"
          onClick={onClose}
        >
          <CloseOutlined />
        </button>
      )}
    </span>
  );
}

export { Tag };
