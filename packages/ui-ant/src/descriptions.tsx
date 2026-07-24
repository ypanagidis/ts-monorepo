import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type DescriptionItem = {
  readonly key: React.Key;
  readonly label: React.ReactNode;
  readonly children: React.ReactNode;
  readonly span?: number;
};

export type DescriptionsProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  readonly title?: React.ReactNode;
  readonly extra?: React.ReactNode;
  readonly items: ReadonlyArray<DescriptionItem>;
  readonly column?: number;
  readonly bordered?: boolean;
  readonly size?: "small" | "middle";
  readonly layout?: "horizontal" | "vertical";
};

/** Displays labeled read-only values in Ant's description grid. */
function Descriptions({
  className,
  title,
  extra,
  items,
  column = 3,
  bordered = false,
  size = "middle",
  layout = "horizontal",
  ...props
}: DescriptionsProps) {
  const gridStyle: React.CSSProperties = {
    gridTemplateColumns: `repeat(${Math.max(1, column)}, minmax(0, 1fr))`,
  };

  return (
    <section
      data-slot="descriptions"
      data-bordered={bordered}
      data-size={size}
      className={cn("text-sm", className)}
      {...props}
    >
      {(title || extra) && (
        <header className="mb-5 flex items-center justify-between">
          <div className="text-base font-semibold text-black/88 dark:text-white/85">
            {title}
          </div>
          <div>{extra}</div>
        </header>
      )}
      <dl
        className={cn(
          "grid overflow-hidden",
          bordered && "rounded-lg border border-black/6 dark:border-white/12",
        )}
        style={gridStyle}
      >
        {items.map((item) => (
          <div
            key={item.key}
            className={cn(
              "flex min-w-0 gap-2 py-2",
              layout === "vertical" && "flex-col gap-1",
              bordered &&
                "border-r border-b border-black/6 last:border-r-0 dark:border-white/12",
              size === "middle" && bordered && "min-h-11",
            )}
          >
            <dt
              className={cn(
                "shrink-0 text-black/45 dark:text-white/45",
                bordered && "flex items-center bg-black/2 px-4 dark:bg-white/4",
                !bordered && "after:ml-0.5 after:content-[':']",
              )}
            >
              {item.label}
            </dt>
            <dd
              className={cn(
                "m-0 min-w-0 text-black/88 dark:text-white/85",
                bordered && "flex items-center px-4",
              )}
            >
              {item.children}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export { Descriptions };
