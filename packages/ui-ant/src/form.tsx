import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type FormProps = React.ComponentProps<"form"> & {
  readonly layout?: "horizontal" | "vertical" | "inline";
};

/** Arranges labeled controls using Ant's form layouts. */
function Form({ className, layout = "horizontal", ...props }: FormProps) {
  return (
    <form
      data-slot="form"
      data-layout={layout}
      className={cn(
        "group/form text-foreground text-sm data-[layout=inline]:flex data-[layout=inline]:flex-wrap data-[layout=inline]:items-start data-[layout=inline]:gap-4",
        className,
      )}
      {...props}
    />
  );
}

export type FormItemProps = React.ComponentProps<"div"> & {
  readonly label?: React.ReactNode;
  readonly htmlFor?: string;
  readonly required?: boolean;
  readonly validateStatus?: "success" | "warning" | "error" | "validating";
  readonly help?: React.ReactNode;
  readonly extra?: React.ReactNode;
};

/** Couples a label, control, and validation message as one form field. */
function FormItem({
  className,
  label,
  htmlFor,
  required,
  validateStatus,
  help,
  extra,
  children,
  ...props
}: FormItemProps) {
  return (
    <div
      data-slot="form-item"
      data-status={validateStatus}
      className={cn(
        "mb-6 grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] items-start gap-x-4 group-data-[layout=inline]/form:mb-0 group-data-[layout=inline]/form:flex group-data-[layout=vertical]/form:grid-cols-1",
        className,
      )}
      {...props}
    >
      {label && (
        <label
          htmlFor={htmlFor}
          className={cn(
            "flex min-h-8 items-center justify-end text-right text-sm text-black/88 group-data-[layout=vertical]/form:min-h-0 group-data-[layout=vertical]/form:justify-start group-data-[layout=vertical]/form:pb-2 group-data-[layout=vertical]/form:text-left after:ml-0.5 after:content-[':'] dark:text-white/85",
            required &&
              "before:mr-1 before:text-[#ff4d4f] before:content-['*']",
          )}
        >
          {label}
        </label>
      )}
      <div className="min-w-0">
        <div data-slot="form-control" className="min-h-8">
          {children}
        </div>
        {help && (
          <div
            data-slot="form-help"
            className={cn(
              "mt-0.5 text-sm",
              validateStatus === "error" && "text-[#ff4d4f]",
              validateStatus === "warning" && "text-[#faad14]",
              validateStatus === "success" && "text-[#52c41a]",
              validateStatus === "validating" && "text-primary",
            )}
          >
            {help}
          </div>
        )}
        {extra && (
          <div
            data-slot="form-extra"
            className="mt-0.5 text-sm text-black/45 dark:text-white/45"
          >
            {extra}
          </div>
        )}
      </div>
    </div>
  );
}

export { Form, FormItem };
