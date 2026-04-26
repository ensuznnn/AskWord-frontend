export const commentKeys = {
  all: ["comments"],
  byWord: (wordId, page, size) => ["comments", "word", wordId, page, size],
  replies: (parentId) => ["comments", "replies", parentId],
};
