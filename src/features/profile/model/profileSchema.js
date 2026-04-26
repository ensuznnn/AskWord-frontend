import { z } from "zod";

export const profileSchema = z.object({
  userId: z.string(),

  firstName: z.string().nullable().optional(),
  lastName: z.string().nullable().optional(),
  email: z.string().nullable().optional(),

  dateOfBirth: z.string().nullable().optional(),
  gender: z.string().nullable().optional(),

  settings: z.object({
    mainLanguage: z.string(),
    timeZone: z.string(),
    preferredLanguages: z.array(z.string()),
  }),
});
