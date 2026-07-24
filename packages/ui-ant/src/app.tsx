"use client";

import type * as React from "react";

import { ThemeProvider } from "@acme/ui-ant/theme";
import { Toaster } from "@acme/ui-ant/toast";

export type AppProps = React.PropsWithChildren<{
  readonly toaster?: boolean;
}>;

/** Installs theme and feedback infrastructure for the Ant component system. */
function App({ children, toaster = true }: AppProps) {
  return (
    <ThemeProvider>
      {children}
      {toaster && <Toaster position="top-center" />}
    </ThemeProvider>
  );
}

export { App };
