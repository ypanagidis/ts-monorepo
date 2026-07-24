"use client";

import * as React from "react";

import { CaretDownOutlined, CaretRightOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";
import { Checkbox } from "@acme/ui-ant/checkbox";

export type TreeNode = {
  readonly key: string;
  readonly title: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly disabled?: boolean;
  readonly disableCheckbox?: boolean;
  readonly children?: ReadonlyArray<TreeNode>;
};

export type TreeProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  readonly treeData: ReadonlyArray<TreeNode>;
  readonly selectedKeys?: ReadonlyArray<string>;
  readonly defaultSelectedKeys?: ReadonlyArray<string>;
  readonly expandedKeys?: ReadonlyArray<string>;
  readonly defaultExpandedKeys?: ReadonlyArray<string>;
  readonly checkedKeys?: ReadonlyArray<string>;
  readonly defaultCheckedKeys?: ReadonlyArray<string>;
  readonly checkable?: boolean;
  readonly showLine?: boolean;
  readonly onSelect?: (keys: ReadonlyArray<string>, node: TreeNode) => void;
  readonly onExpand?: (keys: ReadonlyArray<string>, node: TreeNode) => void;
  readonly onCheck?: (keys: ReadonlyArray<string>, node: TreeNode) => void;
};

/** Displays hierarchical data with Ant selection, expansion, and check states. */
function Tree({
  className,
  treeData,
  selectedKeys,
  defaultSelectedKeys = [],
  expandedKeys,
  defaultExpandedKeys = [],
  checkedKeys,
  defaultCheckedKeys = [],
  checkable = false,
  showLine = false,
  onSelect,
  onExpand,
  onCheck,
  ...props
}: TreeProps) {
  const [internalSelected, setInternalSelected] =
    React.useState<ReadonlyArray<string>>(defaultSelectedKeys);
  const [internalExpanded, setInternalExpanded] =
    React.useState<ReadonlyArray<string>>(defaultExpandedKeys);
  const [internalChecked, setInternalChecked] =
    React.useState<ReadonlyArray<string>>(defaultCheckedKeys);
  const resolvedSelected = selectedKeys ?? internalSelected;
  const resolvedExpanded = expandedKeys ?? internalExpanded;
  const resolvedChecked = checkedKeys ?? internalChecked;

  const toggleExpanded = (node: TreeNode) => {
    const next = resolvedExpanded.includes(node.key)
      ? resolvedExpanded.filter((key) => key !== node.key)
      : [...resolvedExpanded, node.key];
    if (expandedKeys === undefined) setInternalExpanded(next);
    onExpand?.(next, node);
  };

  const select = (node: TreeNode) => {
    const next = [node.key];
    if (selectedKeys === undefined) setInternalSelected(next);
    onSelect?.(next, node);
  };

  const check = (node: TreeNode, checked: boolean) => {
    const next = checked
      ? [...resolvedChecked, node.key]
      : resolvedChecked.filter((key) => key !== node.key);
    if (checkedKeys === undefined) setInternalChecked(next);
    onCheck?.(next, node);
  };

  return (
    <div
      role="tree"
      data-slot="tree"
      className={cn("text-sm", className)}
      {...props}
    >
      <TreeNodes
        nodes={treeData}
        selectedKeys={resolvedSelected}
        expandedKeys={resolvedExpanded}
        checkedKeys={resolvedChecked}
        checkable={checkable}
        showLine={showLine}
        onSelect={select}
        onToggle={toggleExpanded}
        onCheck={check}
      />
    </div>
  );
}

function TreeNodes({
  nodes,
  selectedKeys,
  expandedKeys,
  checkedKeys,
  checkable,
  showLine,
  onSelect,
  onToggle,
  onCheck,
  depth = 0,
}: {
  readonly nodes: ReadonlyArray<TreeNode>;
  readonly selectedKeys: ReadonlyArray<string>;
  readonly expandedKeys: ReadonlyArray<string>;
  readonly checkedKeys: ReadonlyArray<string>;
  readonly checkable: boolean;
  readonly showLine: boolean;
  readonly onSelect: (node: TreeNode) => void;
  readonly onToggle: (node: TreeNode) => void;
  readonly onCheck: (node: TreeNode, checked: boolean) => void;
  readonly depth?: number;
}) {
  return (
    <ul
      role={depth === 0 ? "group" : undefined}
      className={cn(
        "m-0 list-none p-0",
        depth > 0 && "ml-4",
        showLine &&
          depth > 0 &&
          "border-l border-dashed border-black/15 dark:border-white/18",
      )}
    >
      {nodes.map((node) => {
        const expanded = expandedKeys.includes(node.key);
        const selected = selectedKeys.includes(node.key);
        return (
          <li
            role="treeitem"
            aria-expanded={node.children ? expanded : undefined}
            aria-selected={selected}
            key={node.key}
          >
            <div
              className={cn(
                "flex min-h-7 items-center gap-1 rounded-md px-1 hover:bg-black/4 dark:hover:bg-white/8",
                selected && "bg-[#e6f4ff] dark:bg-[#111a2c]",
                node.disabled && "text-black/25 dark:text-white/25",
              )}
            >
              {node.children ? (
                <button
                  type="button"
                  aria-label={expanded ? "Collapse node" : "Expand node"}
                  disabled={node.disabled}
                  className="flex size-6 cursor-pointer items-center justify-center border-0 bg-transparent text-[10px] disabled:cursor-not-allowed"
                  onClick={() => onToggle(node)}
                >
                  {expanded ? <CaretDownOutlined /> : <CaretRightOutlined />}
                </button>
              ) : (
                <span className="size-6" />
              )}
              {checkable && (
                <Checkbox
                  checked={checkedKeys.includes(node.key)}
                  disabled={node.disabled || node.disableCheckbox}
                  onCheckedChange={(checked) => onCheck(node, checked)}
                />
              )}
              <button
                type="button"
                disabled={node.disabled}
                className="flex min-w-0 flex-1 cursor-pointer items-center gap-1 border-0 bg-transparent py-0.5 text-left disabled:cursor-not-allowed"
                onClick={() => onSelect(node)}
              >
                {node.icon}
                <span className="truncate">{node.title}</span>
              </button>
            </div>
            {node.children && expanded && (
              <TreeNodes
                nodes={node.children}
                selectedKeys={selectedKeys}
                expandedKeys={expandedKeys}
                checkedKeys={checkedKeys}
                checkable={checkable}
                showLine={showLine}
                onSelect={onSelect}
                onToggle={onToggle}
                onCheck={onCheck}
                depth={depth + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export { Tree };
