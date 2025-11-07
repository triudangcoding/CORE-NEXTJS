import { toast as baseToast } from "sonner";

export const toast = {
  success: (message: string, description?: string) =>
    baseToast.success(message, { description }),
  info: (message: string, description?: string) =>
    baseToast.info(message, { description }),
  warning: (message: string, description?: string) =>
    baseToast.warning(message, { description }),
  error: (message: string, description?: string) =>
    baseToast.error(message, { description }),
};


