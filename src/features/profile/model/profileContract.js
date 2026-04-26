import { profileSchema } from "./profileSchema";

export const profileContract = {
  parse: (data) => profileSchema.parse(data),
};
