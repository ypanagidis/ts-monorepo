import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type ListProps<T> = Omit<React.ComponentProps<"div">, "children"> & {
  readonly dataSource: ReadonlyArray<T>;
  readonly renderItem: (item: T, index: number) => React.ReactNode;
  readonly header?: React.ReactNode;
  readonly footer?: React.ReactNode;
  readonly bordered?: boolean;
  readonly split?: boolean;
  readonly loading?: boolean;
  readonly emptyText?: React.ReactNode;
};

/** Renders repeatable data with Ant's list framing and separators. */
function List<T>({
  className,
  dataSource,
  renderItem,
  header,
  footer,
  bordered = false,
  split = true,
  loading = false,
  emptyText = "No data",
  ...props
}: ListProps<T>) {
  return (
    <div
      data-slot="list"
      className={cn(
        "text-foreground relative text-sm",
        bordered &&
          "overflow-hidden rounded-lg border border-black/15 dark:border-white/18",
        className,
      )}
      {...props}
    >
      {header && (
        <div className="border-b border-black/6 px-6 py-3 dark:border-white/12">
          {header}
        </div>
      )}
      {loading && (
        <div className="bg-background/65 absolute inset-0 z-10 grid place-items-center">
          Loading…
        </div>
      )}
      <div role="list">
        {dataSource.length === 0 ? (
          <div className="px-6 py-12 text-center text-black/25 dark:text-white/25">
            {emptyText}
          </div>
        ) : (
          dataSource.map((item, index) => (
            <div
              role="listitem"
              key={index}
              className={cn(
                "px-6 py-3",
                split &&
                  "border-b border-black/6 last:border-b-0 dark:border-white/12",
              )}
            >
              {renderItem(item, index)}
            </div>
          ))
        )}
      </div>
      {footer && (
        <div className="border-t border-black/6 px-6 py-3 dark:border-white/12">
          {footer}
        </div>
      )}
    </div>
  );
}

function ListItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item"
      className={cn("flex items-center justify-between gap-4", className)}
      {...props}
    />
  );
}

function ListItemMeta({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-meta"
      className={cn("flex min-w-0 flex-1 items-start gap-4", className)}
      {...props}
    />
  );
}

function ListItemMetaTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-meta-title"
      className={cn("mb-1 text-sm text-black/88 dark:text-white/85", className)}
      {...props}
    />
  );
}

function ListItemMetaDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="list-item-meta-description"
      className={cn("text-sm text-black/45 dark:text-white/45", className)}
      {...props}
    />
  );
}

export {
  List,
  ListItem,
  ListItemMeta,
  ListItemMetaDescription,
  ListItemMetaTitle,
};
