import * as React from "react";

import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@acme/ui-ant";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "border-input bg-background text-foreground focus-visible:border-primary aria-invalid:border-destructive h-8 w-full min-w-0 rounded-lg border px-[11px] py-1 text-sm transition-all outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm placeholder:text-black/25 hover:border-[#4096ff] focus-visible:shadow-[0_0_0_2px_#e6f4ff] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-black/4 disabled:text-black/25 aria-invalid:shadow-[0_0_0_2px_#fff2f0] dark:placeholder:text-white/25 dark:focus-visible:shadow-[0_0_0_2px_#15325b]",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
