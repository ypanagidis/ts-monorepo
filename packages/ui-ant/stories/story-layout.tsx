import type * as React from "react";

import { cn } from "@acme/ui-ant";

function StoryCanvas({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-background text-foreground w-full min-w-160 rounded-xl p-6",
        className,
      )}
      {...props}
    />
  );
}

function StorySection({
  title,
  description,
  children,
}: React.PropsWithChildren<{
  readonly title: string;
  readonly description?: string;
}>) {
  return (
    <section className="grid gap-4">
      <div>
        <h2 className="m-0 text-base font-semibold">{title}</h2>
        {description && (
          <p className="m-0 mt-1 text-sm text-black/45 dark:text-white/45">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

function StateRow({
  label,
  children,
}: React.PropsWithChildren<{ readonly label: string }>) {
  return (
    <div className="grid grid-cols-[96px_1fr] items-center gap-4">
      <span className="text-xs text-black/45 dark:text-white/45">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export { StateRow, StoryCanvas, StorySection };
