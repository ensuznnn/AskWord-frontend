import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email zorunlu").email("Geçerli bir email gir"),
  password: z.string().min(6, "Şifre en az 6 karakter olmalı"),
});

export const registerSchema = z.object({
  userName: z.string().min(3, "En az 3 karakter"),
  email: z.string().min(1, "Email zorunlu").email("Geçerli email gir"),
  password: z.string().min(6, "En az 6 karakter"),
});
