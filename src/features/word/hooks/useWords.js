import { useQuery } from "@tanstack/react-query";
import { getAllWords, getWordsByLanguage } from "../api/wordService";
import { wordKeys } from "../model/wordKeys";

export const useWords = ({ page, size, lang }) =>
  useQuery({
    queryKey: wordKeys.list(page, size, lang),

    queryFn: () =>
      lang ? getWordsByLanguage(lang, page, size) : getAllWords(page, size),

    keepPreviousData: true,
    staleTime: 30000,
  });
