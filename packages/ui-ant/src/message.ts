import { toast } from "sonner";

export type MessageContent = string;

/** Imperative Ant-style transient feedback backed by the package toaster. */
const message = {
  success(content: MessageContent) {
    return toast.success(content);
  },
  error(content: MessageContent) {
    return toast.error(content);
  },
  info(content: MessageContent) {
    return toast.info(content);
  },
  warning(content: MessageContent) {
    return toast.warning(content);
  },
  loading(content: MessageContent) {
    return toast.loading(content);
  },
  destroy(id?: string | number) {
    toast.dismiss(id);
  },
};

export { message };
