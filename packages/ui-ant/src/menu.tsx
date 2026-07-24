"use client";

import * as React from "react";

import { DownOutlined, RightOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type MenuItem = {
  readonly key: string;
  readonly label: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly disabled?: boolean;
  readonly danger?: boolean;
  readonly children?: ReadonlyArray<MenuItem>;
};

export type MenuProps = Omit<React.ComponentProps<"nav">, "onSelect"> & {
  readonly items: ReadonlyArray<MenuItem>;
  readonly mode?: "vertical" | "horizontal" | "inline";
  readonly theme?: "light" | "dark";
  readonly selectedKeys?: ReadonlyArray<string>;
  readonly defaultSelectedKeys?: ReadonlyArray<string>;
  readonly onSelect?: (key: string, item: MenuItem) => void;
};

/** Renders Ant navigation items with nested inline groups. */
function Menu({
  className,
  items,
  mode = "vertical",
  theme = "light",
  selectedKeys,
  defaultSelectedKeys = [],
  onSelect,
  ...props
}: MenuProps) {
  const [internalKeys, setInternalKeys] = React.useState(defaultSelectedKeys);
  const resolvedKeys = selectedKeys ?? internalKeys;

  const select = (key: string, item: MenuItem) => {
    if (selectedKeys === undefined) setInternalKeys([key]);
    onSelect?.(key, item);
  };

  return (
    <nav
      data-slot="menu"
      data-mode={mode}
      data-theme={theme}
      className={cn(
        "bg-background w-64 p-1 text-sm text-black/88 data-[mode=horizontal]:flex data-[mode=horizontal]:w-auto data-[mode=horizontal]:border-b data-[mode=horizontal]:border-black/6 data-[mode=horizontal]:p-0 dark:text-white/85",
        theme === "dark" && "bg-[#001529] text-white/65",
        className,
      )}
      {...props}
    >
      <MenuItems
        items={items}
        mode={mode}
        theme={theme}
        selectedKeys={resolvedKeys}
        onSelect={select}
      />
    </nav>
  );
}

function MenuItems({
  items,
  mode,
  theme,
  selectedKeys,
  onSelect,
  nested = false,
}: {
  readonly items: ReadonlyArray<MenuItem>;
  readonly mode: "vertical" | "horizontal" | "inline";
  readonly theme: "light" | "dark";
  readonly selectedKeys: ReadonlyArray<string>;
  readonly onSelect: (key: string, item: MenuItem) => void;
  readonly nested?: boolean;
}) {
  const [openKeys, setOpenKeys] = React.useState<ReadonlyArray<string>>([]);

  return (
    <ul
      className={cn(
        "m-0 grid list-none gap-1 p-0",
        mode === "horizontal" && !nested && "flex gap-0",
      )}
    >
      {items.map((item) => {
        const selected = selectedKeys.includes(item.key);
        const open = openKeys.includes(item.key);
        return (
          <li key={item.key}>
            <button
              type="button"
              disabled={item.disabled}
              data-selected={selected}
              className={cn(
                "data-[selected=true]:text-primary flex h-10 w-full cursor-pointer items-center gap-2 rounded-lg border-0 bg-transparent px-4 text-left transition-colors hover:bg-black/6 disabled:cursor-not-allowed disabled:text-black/25 data-[selected=true]:bg-[#e6f4ff] dark:hover:bg-white/8",
                theme === "dark" &&
                  "data-[selected=true]:bg-primary text-white/65 hover:bg-white/8 data-[selected=true]:text-white",
                item.danger && "text-[#ff4d4f]",
                mode === "horizontal" &&
                  !nested &&
                  "data-[selected=true]:after:bg-primary relative rounded-none after:absolute after:right-3 after:bottom-0 after:left-3 after:h-0.5 data-[selected=true]:bg-transparent",
              )}
              onClick={() => {
                if (item.children) {
                  setOpenKeys((keys) =>
                    open
                      ? keys.filter((key) => key !== item.key)
                      : [...keys, item.key],
                  );
                } else {
                  onSelect(item.key, item);
                }
              }}
            >
              {item.icon}
              <span className="flex-1 truncate">{item.label}</span>
              {item.children &&
                (mode === "inline" ? (
                  <DownOutlined
                    className={cn(
                      "text-[10px] transition-transform",
                      open && "rotate-180",
                    )}
                  />
                ) : (
                  <RightOutlined className="text-[10px]" />
                ))}
            </button>
            {item.children && open && (
              <div className="pl-4">
                <MenuItems
                  items={item.children}
                  mode="inline"
                  theme={theme}
                  selectedKeys={selectedKeys}
                  onSelect={onSelect}
                  nested
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export { Menu };
