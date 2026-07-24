import * as React from "react";

import { cn } from "@acme/ui-ant";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input bg-background text-foreground focus-visible:border-primary aria-invalid:border-destructive flex field-sizing-content min-h-16 w-full rounded-lg border px-[11px] py-1 text-sm transition-all outline-none placeholder:text-black/25 hover:border-[#4096ff] focus-visible:shadow-[0_0_0_2px_#e6f4ff] disabled:cursor-not-allowed disabled:bg-black/4 disabled:text-black/25 aria-invalid:shadow-[0_0_0_2px_#fff2f0] dark:placeholder:text-white/25 dark:focus-visible:shadow-[0_0_0_2px_#15325b]",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
