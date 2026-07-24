import type * as React from "react";

import { cn } from "@acme/ui-ant";

export type TypographyTextProps = React.ComponentProps<"span"> & {
  readonly type?: "secondary" | "success" | "warning" | "danger";
  readonly disabled?: boolean;
  readonly mark?: boolean;
  readonly code?: boolean;
  readonly keyboard?: boolean;
  readonly underline?: boolean;
  readonly delete?: boolean;
  readonly strong?: boolean;
  readonly italic?: boolean;
};

function typographyClassName({
  type,
  disabled,
  mark,
  code,
  keyboard,
  underline,
  delete: deleted,
  strong,
  italic,
}: TypographyTextProps) {
  return cn(
    "text-sm leading-[1.5714285714] text-black/88 dark:text-white/85",
    type === "secondary" && "text-black/45 dark:text-white/45",
    type === "success" && "text-[#52c41a]",
    type === "warning" && "text-[#faad14]",
    type === "danger" && "text-[#ff4d4f]",
    disabled && "cursor-not-allowed text-black/25 dark:text-white/25",
    mark && "bg-[#ffe58f] px-0.5",
    code &&
      "rounded-sm border border-black/15 bg-black/6 px-1 font-mono text-[85%]",
    keyboard &&
      "rounded-sm border border-b-2 border-black/15 bg-black/6 px-1 font-mono text-[85%]",
    underline && "underline",
    deleted && "line-through",
    strong && "font-semibold",
    italic && "italic",
  );
}

/** Ant inline typography with semantic status treatments. */
function TypographyText({
  className,
  type,
  disabled,
  mark,
  code,
  keyboard,
  underline,
  delete: deleted,
  strong,
  italic,
  ...props
}: TypographyTextProps) {
  return (
    <span
      data-slot="typography-text"
      className={cn(
        typographyClassName({
          type,
          disabled,
          mark,
          code,
          keyboard,
          underline,
          delete: deleted,
          strong,
          italic,
        }),
        className,
      )}
      {...props}
    />
  );
}

function TypographyTitle({
  className,
  level = 1,
  children,
  ...props
}: React.ComponentProps<"h1"> & { readonly level?: 1 | 2 | 3 | 4 | 5 }) {
  const classes = cn(
    "mb-2.5 font-semibold text-black/88 dark:text-white/85",
    level === 1 && "text-[38px] leading-[1.2105]",
    level === 2 && "text-[30px] leading-[1.2667]",
    level === 3 && "text-2xl leading-[1.3333]",
    level === 4 && "text-xl leading-[1.4]",
    level === 5 && "text-base leading-[1.5]",
    className,
  );

  if (level === 2)
    return (
      <h2 data-slot="typography-title" className={classes} {...props}>
        {children}
      </h2>
    );
  if (level === 3)
    return (
      <h3 data-slot="typography-title" className={classes} {...props}>
        {children}
      </h3>
    );
  if (level === 4)
    return (
      <h4 data-slot="typography-title" className={classes} {...props}>
        {children}
      </h4>
    );
  if (level === 5)
    return (
      <h5 data-slot="typography-title" className={classes} {...props}>
        {children}
      </h5>
    );
  return (
    <h1 data-slot="typography-title" className={classes} {...props}>
      {children}
    </h1>
  );
}

function TypographyParagraph({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="typography-paragraph"
      className={cn(
        "mb-[1em] text-sm leading-[1.5714285714] text-black/88 dark:text-white/85",
        className,
      )}
      {...props}
    />
  );
}

function TypographyLink({
  className,
  children,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      data-slot="typography-link"
      className={cn(
        "text-primary cursor-pointer transition-colors hover:text-[#69b1ff] active:text-[#0958d9]",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

export { TypographyLink, TypographyParagraph, TypographyText, TypographyTitle };
