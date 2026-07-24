"use client";

import * as React from "react";

import { DownOutlined } from "@ant-design/icons";

import type { TreeNode } from "@acme/ui-ant/tree";

import { cn } from "@acme/ui-ant";
import { Tree } from "@acme/ui-ant/tree";

export type TreeSelectProps = Omit<
  React.ComponentProps<"div">,
  "defaultValue" | "onChange"
> & {
  readonly treeData: ReadonlyArray<TreeNode>;
  readonly value?: string;
  readonly defaultValue?: string;
  readonly placeholder?: string;
  readonly treeCheckable?: boolean;
  readonly onChange?: (value: string, node: TreeNode) => void;
};

function findTreeNode(
  nodes: ReadonlyArray<TreeNode>,
  key: string | undefined,
): TreeNode | undefined {
  if (key === undefined) return undefined;
  for (const node of nodes) {
    if (node.key === key) return node;
    const child = findTreeNode(node.children ?? [], key);
    if (child) return child;
  }
  return undefined;
}

/** Selects a value from an Ant tree inside a popup control. */
function TreeSelect({
  className,
  treeData,
  value,
  defaultValue,
  placeholder = "Please select",
  treeCheckable = false,
  onChange,
  ...props
}: TreeSelectProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const resolvedValue = value ?? internalValue;
  const selected = findTreeNode(treeData, resolvedValue);

  return (
    <div
      data-slot="tree-select"
      className={cn("relative inline-flex", className)}
      {...props}
    >
      <button
        type="button"
        aria-haspopup="tree"
        aria-expanded={open}
        className="border-input bg-background focus:border-primary flex h-8 min-w-48 cursor-pointer items-center justify-between rounded-lg border px-[11px] text-sm transition-all outline-none hover:border-[#4096ff] focus:shadow-[0_0_0_2px_#e6f4ff]"
        onClick={() => setOpen((current) => !current)}
      >
        <span className={cn(!selected && "text-black/25 dark:text-white/25")}>
          {selected?.title ?? placeholder}
        </span>
        <DownOutlined className="text-[10px] text-black/25" />
      </button>
      {open && (
        <div className="bg-popover absolute top-[calc(100%+4px)] left-0 z-50 min-w-full rounded-lg p-2 shadow">
          <Tree
            treeData={treeData}
            selectedKeys={resolvedValue ? [resolvedValue] : []}
            checkable={treeCheckable}
            defaultExpandedKeys={treeData.map((node) => node.key)}
            onSelect={(_, node) => {
              if (value === undefined) setInternalValue(node.key);
              onChange?.(node.key, node);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}

export { TreeSelect };
