import { toast } from "sonner";

export type NotificationConfig = {
  readonly message: string;
  readonly description?: string;
  readonly duration?: number;
};

function notify(
  type: "success" | "error" | "info" | "warning",
  config: NotificationConfig,
) {
  return toast[type](config.message, {
    description: config.description,
    duration:
      config.duration === undefined ? undefined : config.duration * 1000,
  });
}

/** Imperative Ant-style notification cards backed by the package toaster. */
const notification = {
  success(config: NotificationConfig) {
    return notify("success", config);
  },
  error(config: NotificationConfig) {
    return notify("error", config);
  },
  info(config: NotificationConfig) {
    return notify("info", config);
  },
  warning(config: NotificationConfig) {
    return notify("warning", config);
  },
  destroy(id?: string | number) {
    toast.dismiss(id);
  },
};

export { notification };
