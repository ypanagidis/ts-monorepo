import type * as React from "react";

import { cn } from "@acme/ui-ant";

/** Ant application layout shell. */
function Layout({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="layout"
      className={cn(
        "flex min-h-0 w-full flex-auto flex-col bg-[#f5f5f5] text-black/88 has-[>[data-slot=layout-sider]]:flex-row dark:bg-black dark:text-white/85",
        className,
      )}
      {...props}
    />
  );
}

function LayoutHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="layout-header"
      className={cn(
        "h-16 shrink-0 bg-[#001529] px-12 leading-16 text-white",
        className,
      )}
      {...props}
    />
  );
}

function LayoutSider({ className, ...props }: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="layout-sider"
      className={cn(
        "relative w-50 min-w-50 shrink-0 bg-[#001529] text-white",
        className,
      )}
      {...props}
    />
  );
}

function LayoutContent({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="layout-content"
      className={cn("min-h-0 flex-auto", className)}
      {...props}
    />
  );
}

function LayoutFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="layout-footer"
      className={cn(
        "shrink-0 bg-[#f5f5f5] px-12 py-6 dark:bg-black",
        className,
      )}
      {...props}
    />
  );
}

export { Layout, LayoutContent, LayoutFooter, LayoutHeader, LayoutSider };
