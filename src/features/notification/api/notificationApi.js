import { api } from "@/lib/api";

export const getMyNotificationsRequest = (page = 0, size = 10) =>
  api.get("/notifications", {
    params: { page, size },
  });

export const markAsReadRequest = (id) => api.post(`/notifications/${id}/read`);

export const getUnreadCountRequest = () =>
  api.get("/notifications/unread-count");
