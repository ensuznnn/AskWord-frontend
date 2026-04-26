import { useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import CustomCard from "../components/CustomCard";
import Comments from "../components/Comments";
import CreateComment from "../components/CreateComment";
import { getWordById } from "@/features/word/api/wordService";
import { getCommentsByWordId } from "@/features/comments/commentService";
import { useMe } from "@/features/auth/services/useMe";

export default function WordDetail() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const { data: me } = useMe();
  const currentUserId = me?.value?.id;
  const { data: word, isLoading: wordLoading } = useQuery({
    queryKey: ["word", id],
    queryFn: () => getWordById(id),
    enabled: !!id,
  });

  const { data: commentsData } = useQuery({
    queryKey: ["comments", id],
    queryFn: () => getCommentsByWordId(id, 1, 3),
    enabled: !!id,
  });

  const comments = commentsData?.items ?? [];

  const handleCommentDeleted = async (commentId) => {
    if (!window.confirm("Are you sure?")) return;

    const { deleteComment } =
      await import("@/features/comments/commentService");

    await deleteComment(commentId, id);

    queryClient.setQueryData(["comments", id], (old) => {
      if (!old) return old;

      const removeRecursive = (list) => {
        return list
          .filter((c) => c.id !== commentId)
          .map((c) => ({
            ...c,
            previewReplies: removeRecursive(c.previewReplies || []),
            replies: removeRecursive(c.replies || []),
          }));
      };

      return {
        ...old,
        items: removeRecursive(old.items),
      };
    });
  };

  const handleReplyAdded = (data, parentId, replace = false) => {
    queryClient.setQueryData(["comments", id], (old) => {
      if (!old) return old;

      const updateReplies = (c) => {
        if (c.id === parentId) {
          const newReplies = Array.isArray(data) ? data : [data];
          const existingIds = new Set((c.replies || []).map((r) => r.id));
          const filtered = newReplies.filter((r) => !existingIds.has(r.id));

          return {
            ...c,
            previewReplies: replace
              ? newReplies
              : [...filtered, ...(c.previewReplies || [])],
            replies: replace ? newReplies : [...filtered, ...(c.replies || [])],
            replyCount: replace
              ? newReplies.length
              : (c.replyCount || 0) + filtered.length,
          };
        }

        return {
          ...c,
          previewReplies: (c.previewReplies || []).map(updateReplies),
          replies: (c.replies || []).map(updateReplies),
        };
      };

      return {
        ...old,
        items: old.items.map(updateReplies),
      };
    });
  };

  const handleCommentAdded = (dto) => {
    queryClient.setQueryData(["comments", id], (old) => {
      const newComment = dto;

      if (!old) {
        return {
          items: [newComment],
          pagination: {
            page: 1,
            pageSize: 3,
            totalItems: 1,
            totalPages: 1,
          },
        };
      }

      return {
        ...old,
        items: [newComment, ...old.items],
        pagination: {
          ...old.pagination,
          totalItems: old.pagination.totalItems + 1,
        },
      };
    });
  };

  if (wordLoading) return <div>Loading...</div>;
  if (!word) return <div>Word not found</div>;

  return (
    <div className="flex flex-col gap-6 justify-center items-center p-4">
      <CustomCard title={word.text} description={word.description} />

      <CreateComment wordId={id} onCommentAdded={handleCommentAdded} />

      {comments.map((c) => (
        <Comments
          key={c.id}
          comment={c}
          currentUserId={currentUserId}
          wordOwnerId={word.userId}
          onCommentDeleted={handleCommentDeleted}
          onReplyAdded={handleReplyAdded}
        />
      ))}
    </div>
  );
}
