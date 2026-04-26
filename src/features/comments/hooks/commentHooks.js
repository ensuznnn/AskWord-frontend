import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getCommentsByWordId,
  createComment,
  deleteComment,
  likeComment,
  getReplies,
} from "./commentService";

import { commentKeys } from "../commentKeys";

export const useComments = (wordId, page = 0, size = 50) =>
  useQuery({
    queryKey: commentKeys.byWord(wordId, page, size),
    queryFn: () => getCommentsByWordId(wordId, page, size),
    enabled: !!wordId,
  });

export const useReplies = (parentId) =>
  useQuery({
    queryKey: commentKeys.replies(parentId),
    queryFn: () => getReplies(parentId),
    enabled: false,
  });

export const useCreateComment = (wordId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", "word", wordId],
      });
    },
  });
};

export const useDeleteComment = (wordId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deleteComment(id, wordId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["comments", "word", wordId],
      });
    },
  });
};

export const useLikeComment = () =>
  useMutation({
    mutationFn: likeComment,
  });
