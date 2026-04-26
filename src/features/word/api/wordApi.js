import { api } from "@/lib/api";

export const getAllWordsRequest = (page, size) =>
  api.get("/words", {
    params: { page, size },
  });

export const getWordsByLanguageRequest = (language, page, size) =>
  api.get(`/words/language/${language}`, {
    params: { page, size },
  });

export const getWordByIdRequest = (id) => api.get(`/words/${id}`);

export const createWordRequest = (data) => api.post("/words", data);

export const updateWordRequest = (id, data) => api.put(`/words/${id}`, data);

export const deleteWordRequest = (id) => api.delete(`/words/${id}`);

export const getMyWordsRequest = (page, size) =>
  api.get("/words/me", {
    params: { page, size },
  });
