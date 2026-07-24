"use client";

import * as React from "react";

import { CloseOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";
import { Button } from "@acme/ui-ant/button";

export type TourStep = {
  readonly title?: React.ReactNode;
  readonly description: React.ReactNode;
  readonly target?: React.RefObject<HTMLElement | null>;
  readonly cover?: React.ReactNode;
};

export type TourProps = {
  readonly open: boolean;
  readonly steps: ReadonlyArray<TourStep>;
  readonly current?: number;
  readonly onChange?: (current: number) => void;
  readonly onClose?: () => void;
};

/** Guides users through a sequence of Ant instructional cards. */
function Tour({ open, steps, current, onChange, onClose }: TourProps) {
  const [internalCurrent, setInternalCurrent] = React.useState(0);
  const resolvedCurrent = current ?? internalCurrent;
  const step = steps[resolvedCurrent];

  if (!open || !step) return null;

  const move = (next: number) => {
    if (current === undefined) setInternalCurrent(next);
    onChange?.(next);
  };

  return (
    <div
      data-slot="tour"
      className="fixed inset-0 z-1000 bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label="Product tour"
    >
      <div
        className={cn(
          "bg-popover text-foreground absolute top-1/2 left-1/2 w-80 -translate-x-1/2 -translate-y-1/2 rounded-lg p-4 text-sm shadow",
        )}
      >
        <button
          type="button"
          aria-label="Close tour"
          className="absolute top-3 right-3 cursor-pointer border-0 bg-transparent text-black/45 hover:text-black/88 dark:text-white/45 dark:hover:text-white/85"
          onClick={onClose}
        >
          <CloseOutlined />
        </button>
        {step.cover && <div className="-mx-4 -mt-4 mb-4">{step.cover}</div>}
        {step.title && (
          <div className="mb-2 pr-6 text-base font-semibold">{step.title}</div>
        )}
        <div className="text-black/65 dark:text-white/65">
          {step.description}
        </div>
        <footer className="mt-4 flex items-center justify-between">
          <span className="text-black/45 dark:text-white/45">
            {resolvedCurrent + 1} / {steps.length}
          </span>
          <div className="flex gap-2">
            {resolvedCurrent > 0 && (
              <Button
                variant="outline"
                onClick={() => move(resolvedCurrent - 1)}
              >
                Previous
              </Button>
            )}
            {resolvedCurrent < steps.length - 1 ? (
              <Button onClick={() => move(resolvedCurrent + 1)}>Next</Button>
            ) : (
              <Button onClick={onClose}>Finish</Button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}

export { Tour };
