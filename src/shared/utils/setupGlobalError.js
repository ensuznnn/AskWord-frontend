import { toast } from "react-hot-toast";
import { ApiError } from "@/lib/apiError";

let initialized = false;

export const setupGlobalError = () => {
  if (initialized) return;
  initialized = true;

  window.addEventListener("error", (event) => {
    const error = event.error;

    if (error instanceof ApiError) {
      toast.error(error.message);
      return;
    }

    toast.error("Unexpected error occurred");
  });

  window.addEventListener("unhandledrejection", (event) => {
    const error = event.reason;

    if (error instanceof ApiError) {
      toast.error(error.message);
      return;
    }

    toast.error("Request failed");
  });
};
