import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateWord } from "../api/wordService";
import { wordKeys } from "../model/wordKeys";

export const useUpdateWord = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => updateWord(id, data),

    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: wordKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: wordKeys.detail(res.id),
      });
    },
  });
};
