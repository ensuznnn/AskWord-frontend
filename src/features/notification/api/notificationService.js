import { safeApi } from "@/lib/safeApi";
import {
  getUnreadCountRequest,
  markAsReadRequest,
  getMyNotificationsRequest,
} from "./notificationApi";

import { pagedNotificationSchema } from "../model/notificationContract";

export const getMyNotifications = async (page = 0, size = 10) => {
  const res = await getMyNotificationsRequest(page, size);

  return safeApi(res.data.value, pagedNotificationSchema);
};

export const markAsRead = async (id) => {
  const res = await markAsReadRequest(id);
  return safeApi(res.data.value);
};

export const getUnreadCount = async () => {
  const res = await getUnreadCountRequest();
  return res.data.value;
};
