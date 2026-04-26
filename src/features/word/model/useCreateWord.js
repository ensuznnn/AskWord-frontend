import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createWord } from "../api/wordService";
import { wordKeys } from "../model/wordKeys";

export const useCreateWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWord,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: wordKeys.all,
      });
    },
  });
};
