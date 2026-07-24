"use client";

import * as React from "react";

import { LeftOutlined, RightOutlined, SearchOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";
import { Button } from "@acme/ui-ant/button";
import { Checkbox } from "@acme/ui-ant/checkbox";

export type TransferItem = {
  readonly key: string;
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly disabled?: boolean;
};

export type TransferProps = React.ComponentProps<"div"> & {
  readonly dataSource: ReadonlyArray<TransferItem>;
  readonly targetKeys?: ReadonlyArray<string>;
  readonly defaultTargetKeys?: ReadonlyArray<string>;
  readonly titles?: readonly [React.ReactNode, React.ReactNode];
  readonly showSearch?: boolean;
  readonly onChange?: (
    targetKeys: ReadonlyArray<string>,
    direction: "left" | "right",
    movedKeys: ReadonlyArray<string>,
  ) => void;
};

/** Moves selected records between two Ant list panels. */
function Transfer({
  className,
  dataSource,
  targetKeys,
  defaultTargetKeys = [],
  titles = ["Source", "Target"],
  showSearch = false,
  onChange,
  ...props
}: TransferProps) {
  const [internalTargetKeys, setInternalTargetKeys] =
    React.useState<ReadonlyArray<string>>(defaultTargetKeys);
  const [selectedLeft, setSelectedLeft] = React.useState<ReadonlyArray<string>>(
    [],
  );
  const [selectedRight, setSelectedRight] = React.useState<
    ReadonlyArray<string>
  >([]);
  const [leftQuery, setLeftQuery] = React.useState("");
  const [rightQuery, setRightQuery] = React.useState("");
  const resolvedTargetKeys = targetKeys ?? internalTargetKeys;
  const targetSet = new Set(resolvedTargetKeys);
  const sourceItems = dataSource.filter((item) => !targetSet.has(item.key));
  const targetItems = dataSource.filter((item) => targetSet.has(item.key));

  const move = (direction: "left" | "right") => {
    const movedKeys = direction === "right" ? selectedLeft : selectedRight;
    const movedSet = new Set(movedKeys);
    const nextKeys =
      direction === "right"
        ? [...resolvedTargetKeys, ...movedKeys]
        : resolvedTargetKeys.filter((key) => !movedSet.has(key));
    if (targetKeys === undefined) setInternalTargetKeys(nextKeys);
    if (direction === "right") setSelectedLeft([]);
    else setSelectedRight([]);
    onChange?.(nextKeys, direction, movedKeys);
  };

  return (
    <div
      data-slot="transfer"
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <TransferList
        title={titles[0]}
        items={sourceItems}
        selectedKeys={selectedLeft}
        query={leftQuery}
        showSearch={showSearch}
        onQueryChange={setLeftQuery}
        onSelectionChange={setSelectedLeft}
      />
      <div className="flex flex-col gap-2">
        <Button
          size="icon-xs"
          disabled={selectedLeft.length === 0}
          aria-label="Move selected right"
          onClick={() => move("right")}
        >
          <RightOutlined />
        </Button>
        <Button
          size="icon-xs"
          disabled={selectedRight.length === 0}
          aria-label="Move selected left"
          onClick={() => move("left")}
        >
          <LeftOutlined />
        </Button>
      </div>
      <TransferList
        title={titles[1]}
        items={targetItems}
        selectedKeys={selectedRight}
        query={rightQuery}
        showSearch={showSearch}
        onQueryChange={setRightQuery}
        onSelectionChange={setSelectedRight}
      />
    </div>
  );
}

function TransferList({
  title,
  items,
  selectedKeys,
  query,
  showSearch,
  onQueryChange,
  onSelectionChange,
}: {
  readonly title: React.ReactNode;
  readonly items: ReadonlyArray<TransferItem>;
  readonly selectedKeys: ReadonlyArray<string>;
  readonly query: string;
  readonly showSearch: boolean;
  readonly onQueryChange: (value: string) => void;
  readonly onSelectionChange: (keys: ReadonlyArray<string>) => void;
}) {
  const selectedSet = new Set(selectedKeys);
  const filteredItems = items.filter((item) => {
    const searchableTitle =
      typeof item.title === "string" || typeof item.title === "number"
        ? `${item.title}`
        : item.key;
    return searchableTitle.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <section className="bg-background flex h-64 w-48 flex-col overflow-hidden rounded-lg border border-black/15 dark:border-white/18">
      <header className="flex h-10 items-center gap-2 border-b border-black/6 px-3 dark:border-white/12">
        <Checkbox
          aria-label="Select all"
          checked={
            items.length > 0 && items.every((item) => selectedSet.has(item.key))
          }
          onCheckedChange={(checked) =>
            onSelectionChange(
              checked
                ? items.filter((item) => !item.disabled).map((item) => item.key)
                : [],
            )
          }
        />
        <span className="flex-1 text-sm">{title}</span>
        <span className="text-xs text-black/45 dark:text-white/45">
          {selectedKeys.length}/{items.length}
        </span>
      </header>
      {showSearch && (
        <label className="border-input mx-3 mt-2 flex h-7 items-center rounded-md border px-2">
          <input
            value={query}
            placeholder="Search"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            onChange={(event) => onQueryChange(event.currentTarget.value)}
          />
          <SearchOutlined className="text-black/25" />
        </label>
      )}
      <div className="flex-1 overflow-y-auto py-1">
        {filteredItems.map((item) => (
          <label
            key={item.key}
            className={cn(
              "flex min-h-8 cursor-pointer items-center gap-2 px-3 text-sm hover:bg-black/4 dark:hover:bg-white/8",
              item.disabled && "cursor-not-allowed text-black/25",
            )}
          >
            <Checkbox
              checked={selectedSet.has(item.key)}
              disabled={item.disabled}
              onCheckedChange={(checked) =>
                onSelectionChange(
                  checked
                    ? [...selectedKeys, item.key]
                    : selectedKeys.filter((key) => key !== item.key),
                )
              }
            />
            <span className="truncate">{item.title}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

export { Transfer };
