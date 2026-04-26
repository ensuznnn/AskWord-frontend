import { queryClient } from "@/lib/queryClient";
import { commentKeys } from "./commentKeys";

export const invalidateComments = (wordId) => {
  queryClient.invalidateQueries({
    queryKey: ["comments", "word", wordId],
  });
};
