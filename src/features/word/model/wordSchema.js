import { z } from "zod";

export const wordSchema = z.object({
  id: z.string(),
  text: z.string(),
  description: z.string(),
  language: z.string(),
});

export const createWordSchema = z.object({
  word: z.string().min(1),
  description: z.string().optional(),
});
