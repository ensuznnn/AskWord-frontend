import { useQuery } from "@tanstack/react-query";
import { getMyWords } from "../api/wordService";

export const useMyWords = ({ page, size, enabled }) =>
  useQuery({
    queryKey: ["words", "me", page, size],
    queryFn: () => getMyWords(page, size),
    enabled,
    keepPreviousData: true,
  });
