import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteWord } from "../api/wordService";
import { wordKeys } from "../model/wordKeys";

export const useDeleteWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteWord,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: wordKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: ["words", "me"],
      });
    },
  });
};
