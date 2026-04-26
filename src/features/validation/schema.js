import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Geçerli email gir"),
  password: z.string().min(6, "Min 6 karakter"),
});

export const registerSchema = z.object({
  userName: z.string().min(3, "Min 3 karakter"),
  email: z.string().email(),
  password: z.string().min(6),
});
