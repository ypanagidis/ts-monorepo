import type { VariantProps } from "class-variance-authority";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva } from "class-variance-authority";

import { cn } from "@acme/ui-ant";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-lg border bg-clip-padding text-center text-sm font-normal whitespace-nowrap transition-all duration-200 ease-in-out outline-none select-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-[#91caff] disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-[#d9d9d9] disabled:bg-black/4 disabled:text-black/25 dark:disabled:border-[#424242] dark:disabled:bg-white/8 dark:disabled:text-white/25 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "border-primary bg-primary text-primary-foreground shadow-[0_2px_0_0_#e6f4ff] hover:border-[#4096ff] hover:bg-[#4096ff] active:border-[#0958d9] active:bg-[#0958d9] dark:shadow-[0_2px_0_0_#111a2c]",
        outline:
          "border-input bg-background text-foreground shadow-[0_2px_0_0_rgb(0_0_0/2%)] hover:border-[#4096ff] hover:text-[#4096ff] active:border-[#0958d9] active:text-[#0958d9]",
        secondary:
          "text-foreground border-transparent bg-black/4 hover:bg-black/6 active:bg-black/15 dark:bg-white/8 dark:hover:bg-white/12",
        ghost:
          "text-foreground border-transparent bg-transparent shadow-none hover:bg-black/6 active:bg-black/15 dark:hover:bg-white/8",
        destructive:
          "border-destructive bg-destructive text-white shadow-[0_2px_0_0_#fff2f0] hover:border-[#ff7875] hover:bg-[#ff7875] active:border-[#d9363e] active:bg-[#d9363e]",
        link: "text-primary border-transparent bg-transparent shadow-none hover:text-[#69b1ff] active:text-[#0958d9]",
      },
      size: {
        default: "h-8 px-[15px]",
        xs: "h-5 rounded-sm px-[7px] text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-6 rounded-md px-[7px] text-sm [&_svg:not([class*='size-'])]:size-3",
        lg: "h-10 rounded-xl px-[15px] text-base [&_svg:not([class*='size-'])]:size-4",
        icon: "size-8",
        "icon-xs": "size-5 rounded-sm [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-lg": "size-10 rounded-xl [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
