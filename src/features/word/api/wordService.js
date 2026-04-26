import { safeApi } from "@/lib/safeApi";
import {
  getAllWordsRequest,
  getWordsByLanguageRequest,
  getMyWordsRequest,
  getWordByIdRequest,
  createWordRequest,
  updateWordRequest,
  deleteWordRequest,
} from "../api/wordApi";

import { wordSchema } from "../model/wordSchema";
import { pagedWordsSchema } from "../model/wordContract";
import { queryClient } from "@/lib/queryClient";
import { wordKeys } from "../model/wordKeys";

export const getAllWords = async (page = 1, size = 9) => {
  const res = await getAllWordsRequest(page, size);
  return safeApi(res.data.value, pagedWordsSchema);
};

export const getWordsByLanguage = async (lang, page = 1, size = 9) => {
  const res = await getWordsByLanguageRequest(lang, page, size);
  return safeApi(res.data.value, pagedWordsSchema);
};

export const getMyWords = async (page = 1, size = 9) => {
  const res = await getMyWordsRequest(page, size);
  return safeApi(res.data.value, pagedWordsSchema);
};

export const getWordById = async (id) => {
  const res = await getWordByIdRequest(id);
  return safeApi(res.data.value, wordSchema);
};

export const createWord = async (data) => {
  const res = await createWordRequest(data);

  const parsed = safeApi(res.data.value, wordSchema);

  queryClient.invalidateQueries({ queryKey: wordKeys.all });

  return parsed;
};

export const updateWord = async (id, data) => {
  const res = await updateWordRequest(id, data);

  const parsed = safeApi(res.data.value, wordSchema);

  queryClient.invalidateQueries({ queryKey: wordKeys.all });
  queryClient.invalidateQueries({ queryKey: wordKeys.detail(id) });

  return parsed;
};

export const deleteWord = async (id) => {
  await deleteWordRequest(id);
  return id;
};
