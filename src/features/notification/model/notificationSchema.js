import { z } from "zod";

export const notificationSchema = z.object({
  id: z.union([z.string(), z.number()]),
  wordId: z.union([z.string(), z.number()]),

  message: z.string(),
  isRead: z.boolean(),

  fromUserName: z.string(),

  wordMessage: z.string().optional(),
  commentContent: z.string().optional(),

  createdAt: z.coerce.date(),
});
