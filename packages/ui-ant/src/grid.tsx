import type * as React from "react";

import { cn } from "@acme/ui-ant";

type GridStyle = React.CSSProperties & {
  "--ant-col-span"?: number;
  "--ant-grid-gutter-x"?: string;
  "--ant-grid-gutter-y"?: string;
};

export type RowProps = React.ComponentProps<"div"> & {
  readonly gutter?: number | readonly [number, number];
  readonly align?: "top" | "middle" | "bottom" | "stretch";
  readonly justify?:
    | "start"
    | "end"
    | "center"
    | "space-around"
    | "space-between"
    | "space-evenly";
};

/** Defines an Ant 24-column grid row. */
function Row({
  className,
  gutter = 0,
  align = "top",
  justify = "start",
  style,
  ...props
}: RowProps) {
  const [horizontal, vertical] =
    typeof gutter === "number" ? [gutter, 0] : gutter;
  const rowStyle: GridStyle = {
    ...style,
    "--ant-grid-gutter-x": `${horizontal}px`,
    "--ant-grid-gutter-y": `${vertical}px`,
  };

  return (
    <div
      data-slot="row"
      data-align={align}
      data-justify={justify}
      className={cn(
        "-mx-[calc(var(--ant-grid-gutter-x)/2)] flex flex-wrap gap-y-[var(--ant-grid-gutter-y)] data-[align=bottom]:items-end data-[align=middle]:items-center data-[align=stretch]:items-stretch data-[justify=center]:justify-center data-[justify=end]:justify-end data-[justify=space-around]:justify-around data-[justify=space-between]:justify-between data-[justify=space-evenly]:justify-evenly",
        className,
      )}
      style={rowStyle}
      {...props}
    />
  );
}

export type ColProps = React.ComponentProps<"div"> & {
  readonly span?: number;
  readonly offset?: number;
  readonly order?: number;
  readonly flex?: React.CSSProperties["flex"];
};

/** Defines a cell within the Ant 24-column grid. */
function Col({
  className,
  span = 24,
  offset = 0,
  order,
  flex,
  style,
  ...props
}: ColProps) {
  const width = `${(Math.min(24, Math.max(0, span)) / 24) * 100}%`;
  const marginInlineStart = `${(Math.min(24, Math.max(0, offset)) / 24) * 100}%`;
  const colStyle: GridStyle = {
    ...style,
    flex,
    flexBasis: flex === undefined ? width : undefined,
    maxWidth: flex === undefined ? width : undefined,
    marginInlineStart,
    order,
    paddingInline: "calc(var(--ant-grid-gutter-x, 0px) / 2)",
  };

  return (
    <div
      data-slot="col"
      className={cn("relative min-h-px", className)}
      style={colStyle}
      {...props}
    />
  );
}

export { Col, Row };
