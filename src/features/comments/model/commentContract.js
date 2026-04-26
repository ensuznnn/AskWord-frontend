import { z } from "zod";
import { commentSchema } from "./commentSchema";

export const paginationSchema = z.object({
  page: z.number(),
  pageSize: z.number(),
  totalItems: z.number(),
  totalPages: z.number(),
});

export const pagedCommentsValueSchema = z.object({
  items: z.array(commentSchema),
  pagination: paginationSchema,
});

export const getCommentsSchema = pagedCommentsValueSchema;
export const getRepliesSchema = pagedCommentsValueSchema;

export const createCommentSchema = commentSchema;
export const deleteCommentSchema = z.boolean();
export const likeCommentSchema = z.boolean();
