import { ZodError } from "zod";

export const safeApi = async (promise, schema) => {
  const res = await promise;

  const data = res?.data?.data ?? res?.data ?? res;

  if (data == null) {
    throw new Error("Empty response");
  }

  if (data.isSuccess === false) {
    throw new Error(data.message || "Request failed");
  }

  const parsed = schema.safeParse(data);

  if (!parsed.success) {
    console.error("ZOD ERROR:", parsed.error);
    throw new ZodError(parsed.error.issues);
  }

  return parsed.data;
};
