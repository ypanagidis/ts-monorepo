import type * as React from "react";

import {
  CheckCircleFilled,
  CloseCircleFilled,
  ExclamationCircleFilled,
  InfoCircleFilled,
} from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type ResultProps = React.ComponentProps<"section"> & {
  readonly status?:
    | "success"
    | "error"
    | "info"
    | "warning"
    | "404"
    | "403"
    | "500";
  readonly title?: React.ReactNode;
  readonly subTitle?: React.ReactNode;
  readonly icon?: React.ReactNode;
  readonly extra?: React.ReactNode;
};

function defaultResultIcon(status: ResultProps["status"]) {
  if (status === "success")
    return <CheckCircleFilled className="text-[#52c41a]" />;
  if (status === "error")
    return <CloseCircleFilled className="text-[#ff4d4f]" />;
  if (status === "warning")
    return <ExclamationCircleFilled className="text-[#faad14]" />;
  if (status === "info") return <InfoCircleFilled className="text-primary" />;
  return (
    <span className="text-7xl font-semibold text-black/25 dark:text-white/25">
      {status}
    </span>
  );
}

/** Presents a full-page operation outcome using Ant's result hierarchy. */
function Result({
  className,
  status = "info",
  title,
  subTitle,
  icon,
  extra,
  children,
  ...props
}: ResultProps) {
  return (
    <section
      data-slot="result"
      className={cn("px-8 py-12 text-center", className)}
      {...props}
    >
      <div className="mb-6 text-7xl leading-none">
        {icon ?? defaultResultIcon(status)}
      </div>
      {title && (
        <div className="text-2xl leading-[1.333] text-black/88 dark:text-white/85">
          {title}
        </div>
      )}
      {subTitle && (
        <div className="mt-2 text-sm text-black/45 dark:text-white/45">
          {subTitle}
        </div>
      )}
      {extra && <div className="mt-6">{extra}</div>}
      {children && (
        <div className="mt-6 bg-black/2 p-6 text-left dark:bg-white/4">
          {children}
        </div>
      )}
    </section>
  );
}

export { Result };
