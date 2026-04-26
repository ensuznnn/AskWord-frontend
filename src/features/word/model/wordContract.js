import { z } from "zod";
import { wordSchema } from "./wordSchema";

export const paginationSchema = z.object({
  page: z.number(),
  pageSize: z.number(),
  totalItems: z.number(),
  totalPages: z.number(),
});

export const pagedWordsSchema = z.object({
  items: z.array(wordSchema),
  pagination: paginationSchema,
});
