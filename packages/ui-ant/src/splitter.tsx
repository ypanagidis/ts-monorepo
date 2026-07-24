"use client";

import type * as React from "react";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@acme/ui-ant/resizable";

export type SplitterProps = React.ComponentProps<typeof ResizablePanelGroup>;
export type SplitterPanelProps = React.ComponentProps<typeof ResizablePanel>;

/** Provides an Ant-styled resizable pane group. */
function Splitter(props: SplitterProps) {
  return <ResizablePanelGroup data-slot="splitter" {...props} />;
}

function SplitterPanel(props: SplitterPanelProps) {
  return <ResizablePanel data-slot="splitter-panel" {...props} />;
}

function SplitterHandle(props: React.ComponentProps<typeof ResizableHandle>) {
  return <ResizableHandle data-slot="splitter-handle" {...props} />;
}

export { Splitter, SplitterHandle, SplitterPanel };
