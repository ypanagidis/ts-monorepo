"use client";

import type * as React from "react";

import { ExclamationCircleFilled } from "@ant-design/icons";

import { Button } from "@acme/ui-ant/button";
import { Popover, PopoverContent, PopoverTrigger } from "@acme/ui-ant/popover";

export type PopconfirmProps = {
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly children: React.ReactElement;
  readonly okText?: React.ReactNode;
  readonly cancelText?: React.ReactNode;
  readonly onConfirm?: () => void;
  readonly onCancel?: () => void;
};

/** Requests confirmation in an Ant popover anchored to its trigger. */
function Popconfirm({
  title,
  description,
  children,
  okText = "OK",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}: PopconfirmProps) {
  return (
    <Popover>
      <PopoverTrigger render={children} />
      <PopoverContent className="w-72 rounded-xl p-3 shadow">
        <div className="flex gap-3">
          <ExclamationCircleFilled className="mt-1 shrink-0 text-[#faad14]" />
          <div className="min-w-0 flex-1">
            <div className="text-sm text-black/88 dark:text-white/85">
              {title}
            </div>
            {description && (
              <div className="mt-1 text-sm text-black/65 dark:text-white/65">
                {description}
              </div>
            )}
            <div className="mt-3 flex justify-end gap-2">
              <Button size="sm" variant="outline" onClick={onCancel}>
                {cancelText}
              </Button>
              <Button size="sm" onClick={onConfirm}>
                {okText}
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { Popconfirm };
