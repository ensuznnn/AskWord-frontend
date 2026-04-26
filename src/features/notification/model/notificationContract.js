import { z } from "zod";
import { notificationSchema } from "./notificationSchema";

export const paginationSchema = z.object({
  page: z.number(),
  pageSize: z.number(),
  totalItems: z.number(),
  totalPages: z.number(),
});

export const pagedNotificationSchema = z.object({
  items: z.array(notificationSchema),
  pagination: paginationSchema,
});
