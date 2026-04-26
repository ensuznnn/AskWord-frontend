import { useQuery } from "@tanstack/react-query";
import { meRequest } from "../api/authApi";
import { safeApi } from "@/lib/safeApi";
import { meResponseSchema } from "../model/authContract";

export const useMe = () =>
  useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      const res = await meRequest();
      return safeApi(res.data, meResponseSchema);
    },
    retry: false,
  });
