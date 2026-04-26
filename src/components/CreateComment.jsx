import { useState } from "react";
import { createComment } from "@/features/comments/commentService";

export default function CreateComment({
  wordId,
  onCommentAdded,
  parentCommentId = null,
}) {
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (!comment.trim()) return;

    try {
      const payload = {
        WordId: wordId,
        CommentText: comment,
        ParentCommentId: parentCommentId,
      };

      const res = await createComment(payload);

      if (res) onCommentAdded(res);

      setComment("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="group flex gap-x-3 py-2 px-2 -mx-2 rounded-lg bg-white/5 hover:bg-white/10 transition text-white">
      <textarea
        className="flex-1 bg-transparent text-sm text-white/80 placeholder-white/30 resize-none h-20 focus:outline-none leading-relaxed"
        placeholder={parentCommentId ? "Reply..." : "Write a comment..."}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="text-xs px-3 py-1 rounded-lg bg-amber-400/10 text-amber-200 border border-amber-400/20 hover:bg-amber-400/15 transition self-start"
      >
        Send
      </button>
    </div>
  );
}
