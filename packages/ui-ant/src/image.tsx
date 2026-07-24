"use client";

import * as React from "react";

import { CloseOutlined, EyeOutlined } from "@ant-design/icons";

import { cn } from "@acme/ui-ant";

export type ImageProps = React.ComponentProps<"img"> & {
  readonly preview?: boolean;
  readonly fallback?: string;
};

/** Renders an image with Ant's hover preview mask and lightbox. */
function Image({
  className,
  preview = true,
  fallback,
  alt = "",
  onError,
  src,
  ...props
}: ImageProps) {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [resolvedSource, setResolvedSource] = React.useState(src);

  return (
    <>
      <span
        data-slot="image"
        className="group relative inline-block overflow-hidden align-middle"
      >
        <img
          src={resolvedSource}
          alt={alt}
          className={cn("block max-w-full", className)}
          onError={(event) => {
            if (fallback) setResolvedSource(fallback);
            onError?.(event);
          }}
          {...props}
        />
        {preview && (
          <button
            type="button"
            aria-label="Preview image"
            className="absolute inset-0 hidden cursor-zoom-in items-center justify-center gap-2 border-0 bg-black/50 text-sm text-white group-hover:flex"
            onClick={() => setPreviewOpen(true)}
          >
            <EyeOutlined />
            Preview
          </button>
        )}
      </span>
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          data-slot="image-preview"
          className="fixed inset-0 z-1000 flex items-center justify-center bg-black/90 p-12"
          onClick={(event) => {
            if (event.currentTarget === event.target) setPreviewOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setPreviewOpen(false);
          }}
        >
          <button
            type="button"
            aria-label="Close preview"
            className="absolute top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-black/45 text-lg text-white hover:bg-black/65"
            onClick={() => setPreviewOpen(false)}
          >
            <CloseOutlined />
          </button>
          <img
            src={resolvedSource}
            alt={alt}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </>
  );
}

export { Image };
