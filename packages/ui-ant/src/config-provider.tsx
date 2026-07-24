"use client";

import * as React from "react";

import { cn } from "@acme/ui-ant";

export type ComponentSize = "small" | "middle" | "large";

export type ConfigProviderValue = {
  readonly componentSize: ComponentSize;
  readonly direction: "ltr" | "rtl";
};

const ConfigProviderContext = React.createContext<ConfigProviderValue>({
  componentSize: "middle",
  direction: "ltr",
});

export type ConfigProviderProps = React.PropsWithChildren<{
  readonly componentSize?: ComponentSize;
  readonly direction?: "ltr" | "rtl";
  readonly theme?: "light" | "dark";
  readonly className?: string;
}>;

/** Supplies shared direction, density, and color mode to UI Ant descendants. */
function ConfigProvider({
  componentSize = "middle",
  direction = "ltr",
  theme,
  className,
  children,
}: ConfigProviderProps) {
  const value = React.useMemo(
    () => ({ componentSize, direction }),
    [componentSize, direction],
  );

  return (
    <ConfigProviderContext value={value}>
      <div
        dir={direction}
        data-slot="config-provider"
        data-component-size={componentSize}
        className={cn(theme, "text-foreground font-sans", className)}
      >
        {children}
      </div>
    </ConfigProviderContext>
  );
}

/** Reads the nearest UI Ant configuration. */
function useConfigProvider() {
  return React.use(ConfigProviderContext);
}

export { ConfigProvider, useConfigProvider };
