import { useQuery } from "@tanstack/react-query";
import { getWordById } from "../api/wordService";
import { wordKeys } from "../model/wordKeys";

export const useGetWordById = (id) =>
  useQuery({
    queryKey: wordKeys.detail(id),

    queryFn: () => getWordById(id),

    enabled: !!id,
  });
