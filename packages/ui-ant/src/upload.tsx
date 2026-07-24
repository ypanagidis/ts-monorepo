"use client";

import * as React from "react";

import {
  CloseOutlined,
  InboxOutlined,
  UploadOutlined,
} from "@ant-design/icons";

import { cn } from "@acme/ui-ant";
import { Button } from "@acme/ui-ant/button";

export type UploadFile = {
  readonly uid: string;
  readonly name: string;
  readonly size: number;
  readonly type: string;
  readonly status?: "uploading" | "done" | "error" | "removed";
  readonly percent?: number;
  readonly originFile: File;
};

export type UploadProps = Omit<
  React.ComponentProps<"input">,
  "onChange" | "type"
> & {
  readonly fileList?: ReadonlyArray<UploadFile>;
  readonly defaultFileList?: ReadonlyArray<UploadFile>;
  readonly maxCount?: number;
  readonly onChange?: (files: ReadonlyArray<UploadFile>) => void;
  readonly onRemove?: (file: UploadFile) => boolean | void;
};

function fileToUploadFile(file: File): UploadFile {
  return {
    uid: `${file.name}-${file.size}-${file.lastModified}`,
    name: file.name,
    size: file.size,
    type: file.type,
    status: "done",
    percent: 100,
    originFile: file,
  };
}

/** Selects files and renders Ant's compact upload list. */
function Upload({
  className,
  fileList,
  defaultFileList = [],
  maxCount,
  onChange,
  onRemove,
  children,
  ...props
}: UploadProps) {
  const [internalFiles, setInternalFiles] =
    React.useState<ReadonlyArray<UploadFile>>(defaultFileList);
  const resolvedFiles = fileList ?? internalFiles;

  const commit = (files: ReadonlyArray<UploadFile>) => {
    if (fileList === undefined) setInternalFiles(files);
    onChange?.(files);
  };

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const additions = Array.from(files, fileToUploadFile);
    const next = [...resolvedFiles, ...additions];
    commit(maxCount === undefined ? next : next.slice(-maxCount));
  };

  const remove = (file: UploadFile) => {
    if (onRemove?.(file) === false) return;
    commit(resolvedFiles.filter((candidate) => candidate.uid !== file.uid));
  };

  return (
    <div data-slot="upload" className={cn("inline-grid gap-2", className)}>
      <label className="inline-flex w-fit cursor-pointer">
        <input
          type="file"
          className="sr-only"
          onChange={(event) => addFiles(event.currentTarget.files)}
          {...props}
        />
        {children ?? (
          <Button variant="outline" render={<span />}>
            <UploadOutlined />
            Click to Upload
          </Button>
        )}
      </label>
      {resolvedFiles.length > 0 && (
        <ul className="m-0 grid list-none gap-1 p-0">
          {resolvedFiles.map((file) => (
            <li
              key={file.uid}
              className="group flex min-h-6 items-center gap-2 rounded-md px-1.5 text-sm hover:bg-black/4 dark:hover:bg-white/8"
            >
              <UploadOutlined className="text-primary" />
              <span className="flex-1 truncate">{file.name}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                className="cursor-pointer border-0 bg-transparent text-xs text-black/45 opacity-0 group-hover:opacity-100 dark:text-white/45"
                onClick={() => remove(file)}
              >
                <CloseOutlined />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export type UploadDraggerProps = UploadProps;

/** Adds drag-and-drop affordance around the upload behavior. */
function UploadDragger({
  className,
  fileList,
  defaultFileList = [],
  maxCount,
  onChange,
  onRemove,
  children,
  ...inputProps
}: UploadDraggerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();
  const [internalFiles, setInternalFiles] =
    React.useState<ReadonlyArray<UploadFile>>(defaultFileList);
  const resolvedFiles = fileList ?? internalFiles;

  const commit = (files: ReadonlyArray<UploadFile>) => {
    if (fileList === undefined) setInternalFiles(files);
    onChange?.(files);
  };

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const additions = Array.from(files, fileToUploadFile);
    const next = [...resolvedFiles, ...additions];
    commit(maxCount === undefined ? next : next.slice(-maxCount));
  };

  return (
    <div className="grid gap-2">
      <label
        htmlFor={inputId}
        data-slot="upload-dragger"
        className={cn(
          "border-input flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-black/2 p-4 text-center transition-colors hover:border-[#4096ff] dark:bg-white/4",
          className,
        )}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          addFiles(event.dataTransfer.files);
        }}
      >
        <InboxOutlined className="text-primary mb-4 text-5xl" />
        {children ?? (
          <>
            <p className="mb-1 text-base text-black/88 dark:text-white/85">
              Click or drag file to this area to upload
            </p>
            <p className="text-sm text-black/45 dark:text-white/45">
              Support for single or bulk upload.
            </p>
          </>
        )}
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          className="sr-only"
          onChange={(event) => addFiles(event.currentTarget.files)}
          {...inputProps}
        />
      </label>
      {resolvedFiles.length > 0 && (
        <ul className="m-0 grid list-none gap-1 p-0">
          {resolvedFiles.map((file) => (
            <li
              key={file.uid}
              className="group flex min-h-6 items-center gap-2 rounded-md px-1.5 text-sm hover:bg-black/4 dark:hover:bg-white/8"
            >
              <UploadOutlined className="text-primary" />
              <span className="flex-1 truncate">{file.name}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                className="cursor-pointer border-0 bg-transparent text-xs text-black/45 opacity-0 group-hover:opacity-100 dark:text-white/45"
                onClick={() => {
                  if (onRemove?.(file) === false) return;
                  commit(
                    resolvedFiles.filter(
                      (candidate) => candidate.uid !== file.uid,
                    ),
                  );
                }}
              >
                <CloseOutlined />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { Upload, UploadDragger };
