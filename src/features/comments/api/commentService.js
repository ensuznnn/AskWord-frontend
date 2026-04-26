import { safeApi } from "@/lib/safeApi";

import {
  createCommentRequest,
  deleteCommentRequest,
  likeCommentRequest,
  getCommentsByWordRequest,
  getRepliesRequest,
} from "./commentApi";

import {
  getCommentsSchema,
  getRepliesSchema,
  createCommentSchema,
  deleteCommentSchema,
  likeCommentSchema,
} from "../commentContract";

import { invalidateComments } from "../commentCache";

export const getCommentsByWordId = async (wordId, page = 0, size = 50) => {
  const res = await getCommentsByWordRequest(wordId, page, size);
  return safeApi(res.data.value, getCommentsSchema);
};

export const getReplies = async (parentId, page = 0, size = 50) => {
  const res = await getRepliesRequest(parentId, page, size);
  return safeApi(res.data.value, getRepliesSchema);
};

export const createComment = async (data) => {
  const res = await createCommentRequest(data);

  const result = safeApi(res.data.value, createCommentSchema);

  return result;
};

export const deleteComment = async (id, wordId) => {
  const res = await deleteCommentRequest(id);
  const result = safeApi(res.data.value, deleteCommentSchema);
  invalidateComments(wordId);
  return result;
};

export const likeComment = async (id) => {
  const res = await likeCommentRequest(id);
  const result = safeApi(res.data.value, likeCommentSchema);
  return result;
};
