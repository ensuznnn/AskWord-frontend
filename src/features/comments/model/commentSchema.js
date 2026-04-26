import { z } from "zod";

export const commentSchema = z.object({
  id: z.string(),

  text: z.string(),

  wordId: z.string(),
  userId: z.string(),
  userName: z.string(),

  createdAt: z.string(),

  isDeleted: z.boolean(),

  parentCommentId: z.string().nullable(),

  replyCount: z.number(),
  likeCount: z.number(),

  previewReplies: z.array(z.any()),
  replies: z.array(z.any()),

  hotScore: z.number(),
});
