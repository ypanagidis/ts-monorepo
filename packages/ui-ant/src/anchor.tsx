"use client";

import * as React from "react";

import { cn } from "@acme/ui-ant";

export type AnchorItem = {
  readonly href: string;
  readonly title: React.ReactNode;
  readonly children?: ReadonlyArray<AnchorItem>;
};

export type AnchorProps = Omit<React.ComponentProps<"nav">, "children"> & {
  readonly items: ReadonlyArray<AnchorItem>;
  readonly activeHref?: string;
  readonly onChange?: (href: string) => void;
};

function AnchorItems({
  items,
  activeHref,
  onChange,
  depth = 0,
}: {
  readonly items: ReadonlyArray<AnchorItem>;
  readonly activeHref?: string;
  readonly onChange?: (href: string) => void;
  readonly depth?: number;
}) {
  return (
    <ul className={cn("m-0 grid list-none gap-1 p-0", depth > 0 && "pl-4")}>
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            aria-current={activeHref === item.href ? "location" : undefined}
            className={cn(
              "hover:text-primary relative block py-1 text-sm text-black/65 transition-colors dark:text-white/65",
              activeHref === item.href &&
                "text-primary before:bg-primary font-medium before:absolute before:top-0 before:-left-[17px] before:h-full before:w-0.5",
            )}
            onClick={() => onChange?.(item.href)}
          >
            {item.title}
          </a>
          {item.children && (
            <AnchorItems
              items={item.children}
              activeHref={activeHref}
              onChange={onChange}
              depth={depth + 1}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

/** Renders Ant-style in-page navigation with an active location marker. */
function Anchor({
  className,
  items,
  activeHref,
  onChange,
  ...props
}: AnchorProps) {
  return (
    <nav
      data-slot="anchor"
      className={cn(
        "border-l border-black/6 pl-4 dark:border-white/12",
        className,
      )}
      {...props}
    >
      <AnchorItems items={items} activeHref={activeHref} onChange={onChange} />
    </nav>
  );
}

export { Anchor };
