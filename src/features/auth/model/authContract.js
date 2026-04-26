import { z } from "zod";

export const loginValueSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  accessTokenExpiration: z.string(),
  refreshTokenExpiration: z.string(),
});

export const loginResponseSchema = z.object({
  isSuccess: z.boolean(),
  value: loginValueSchema.nullable(),
  message: z.string().nullable().optional(),
  errors: z
    .array(
      z.object({
        code: z.string(),
        message: z.string(),
        statusCode: z.number(),
      }),
    )
    .optional(),
});

export const registerValueSchema = z.object({
  id: z.string(),
  succeeded: z.boolean(),
  message: z.string().optional(),
});

export const registerResponseSchema = z.object({
  isSuccess: z.boolean(),
  value: registerValueSchema.nullable(),
  message: z.string().nullable().optional(),
  errors: z
    .array(
      z.object({
        code: z.string(),
        message: z.string(),
        statusCode: z.number(),
      }),
    )
    .optional(),
});

export const userSchema = z.object({
  id: z.string(),
  email: z.string(),
  userName: z.string().optional(),
});

export const meResponseSchema = z.object({
  isSuccess: z.boolean(),
  value: userSchema.nullable(),
  message: z.string().nullable().optional(),
  errors: z
    .array(
      z.object({
        code: z.string(),
        message: z.string(),
        statusCode: z.number(),
      }),
    )
    .optional(),
});
