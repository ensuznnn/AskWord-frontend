import { ApiError } from "./apiError";

export const normalizeApiError = (error) => {
  const status = error?.response?.status;
  const message = error?.response?.data?.message || "Request failed";

  if (!error?.response) {
    return new ApiError("Network error", "NETWORK");
  }

  if (status === 401) {
    return new ApiError("Unauthorized", "AUTH", 401);
  }

  if (status === 404) {
    return new ApiError("Not found", "NOT_FOUND", 404);
  }

  return new ApiError(message, "GENERIC", status);
};
