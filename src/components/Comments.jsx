import { useState } from "react";
import CreateComment from "./CreateComment";
import { likeComment, getReplies } from "@/features/comments/commentService";

export default function Comments({
  comment,
  currentUserId,
  wordOwnerId,
  onCommentDeleted,
  onReplyAdded,
}) {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [allRepliesLoaded, setAllRepliesLoaded] = useState(false);
  const [likes, setLikes] = useState(comment.likeCount || 0);

  const canDelete = currentUserId === comment.userId && !comment.isDeleted;
  const canReply = !comment.isDeleted;
  const canLike = !comment.isDeleted;

  const normalize = (items) =>
    items.map((item) => ({
      ...item,
      previewReplies: item.previewReplies || [],
    }));

  const handleReplyAdded = (dto) => {
    onReplyAdded(dto, comment.id);
    setShowReplyBox(false);
  };

  const fetchAllReplies = async () => {
    try {
      const res = await getReplies(comment.id, 1, 10);

      const normalizedItems = normalize(res.items);

      onReplyAdded(normalizedItems, comment.id, true);
      setAllRepliesLoaded(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async () => {
    try {
      const isLiked = await likeComment(comment.id);
      setLikes((p) => (isLiked ? p + 1 : Math.max(p - 1, 0)));
    } catch (err) {
      console.error(err);
    }
  };

  const replies = comment.previewReplies || [];

  return (
    <div className="py-7 border-b border-white/10 last:border-b-0">
      <div className="max-w-3xl">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-semibold text-white/90">
            {comment.userName}
          </h2>

          <span className="text-[11px] text-white/40">
            {new Date(comment.createdAt).toLocaleDateString()}
          </span>
        </div>

        <p className="text-[15px] text-white/80 mt-3 leading-relaxed wrap-break-word">
          {comment.isDeleted ? "This comment was deleted." : comment.text}
        </p>

        <div className="flex items-center gap-6 mt-4 text-sm text-white/50">
          {canLike && (
            <button
              onClick={handleLike}
              className="flex items-center gap-1 hover:text-amber-300 transition"
            >
              <span>👍</span>
              <span>{likes}</span>
            </button>
          )}

          {canReply && (
            <button
              onClick={() => setShowReplyBox((p) => !p)}
              className="flex items-center gap-1 hover:text-white transition"
            >
              <span>↩</span>
              <span>Reply</span>
            </button>
          )}

          {canDelete && (
            <button
              onClick={() => onCommentDeleted(comment.id)}
              className="ml-auto flex items-center gap-1 text-red-400 hover:text-red-300 transition"
            >
              <span>🗑</span>
              <span>Delete</span>
            </button>
          )}
        </div>

        {showReplyBox && (
          <div className="mt-5">
            <CreateComment
              wordId={comment.wordId}
              parentCommentId={comment.id}
              onCommentAdded={handleReplyAdded}
            />
          </div>
        )}
      </div>

      {replies.length > 0 && (
        <div className="mt-6 ml-6 border-l border-white/10 pl-6 space-y-5">
          {replies.map((r) => (
            <Comments
              key={r.id + r.createdAt}
              comment={r}
              currentUserId={currentUserId}
              wordOwnerId={wordOwnerId}
              onCommentDeleted={onCommentDeleted}
              onReplyAdded={onReplyAdded}
            />
          ))}
        </div>
      )}

      {!allRepliesLoaded && comment.replyCount > 1 && (
        <button
          onClick={fetchAllReplies}
          className="mt-4 ml-6 text-xs text-white/40 hover:text-white/70 transition"
        >
          ⬇ See all replies ({comment.replyCount})
        </button>
      )}
    </div>
  );
}
