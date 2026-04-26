import { api } from "@/lib/api";

export const createCommentRequest = (data) => api.post("/comments", data);

export const deleteCommentRequest = (id) => api.delete(`/comments/${id}`);

export const likeCommentRequest = (id) => api.post(`/comments/${id}/like`);

export const getCommentsByWordRequest = (wordId, page, size) =>
  api.get(`/words/${wordId}/comments`, {
    params: { page, size },
  });

export const getRepliesRequest = (parentId, page, size) =>
  api.get(`/comments/${parentId}/replies`, {
    params: { page, size },
  });

export const getCommentLikesRequest = (commentId, page, size) =>
  api.get(`/comments/${commentId}/likes`, {
    params: { page, size },
  });
