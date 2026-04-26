import { useQuery, useMutation } from "@tanstack/react-query";

import {
  getMyNotifications,
  markAsRead,
  getUnreadCount,
} from "../api/notificationService";

import { queryClient } from "@/lib/queryClient";
import { notificationKeys } from "../model/notificationKeys";

export const useNotifications = (page = 0, enabled = true) => {
  return useQuery({
    queryKey: notificationKeys.list(page),
    queryFn: () => getMyNotifications(page),
    enabled,
  });
};

export const useUnreadCount = () => {
  return useQuery({
    queryKey: notificationKeys.unread,
    queryFn: getUnreadCount,
  });
};

export const useMarkAsRead = () => {
  return useMutation({
    mutationFn: markAsRead,
    onSuccess: (_, id) => {
      queryClient.setQueryData(notificationKeys.list(0), (oldData) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          items: oldData.items.map((n) =>
            n.id === id ? { ...n, isRead: true } : n,
          ),
        };
      });

      queryClient.invalidateQueries({
        queryKey: notificationKeys.unread,
      });
    },
  });
};
