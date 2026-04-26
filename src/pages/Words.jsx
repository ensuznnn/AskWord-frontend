import { useState } from "react";
import { useNavigate } from "react-router-dom";

import WordCard from "@/components/WordCard";
import WordSkeleton from "@/components/WordSkeleton";
import { useMyWords } from "@/features/word/hooks/useMyWords";
import { useDeleteWord } from "@/features/word/hooks/useDeleteWord";
import { useAuthStore } from "@/features/auth/model/authStore";
import { AUTH_STATE } from "@/features/auth/model/authState";

export default function MyWordsPage() {
  const navigate = useNavigate();

  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);

  const isAuth = status === AUTH_STATE.AUTHENTICATED && !!user;

  const [page, setPage] = useState(1);
  const size = 9;

  const { data, isLoading, isError, error, refetch } = useMyWords({
    page,
    size,
    enabled: isAuth,
  });

  const { mutateAsync: deleteWord, isPending } = useDeleteWord();

  const words = data?.items ?? [];
  const pagination = data?.pagination;

  const isInitialLoading = isLoading && !data;

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete this word?");
    if (!ok) return;
    await deleteWord(id);
  };

  if (!isAuth) {
    return (
      <div className="flex justify-center mt-24">
        <div className="text-white/70 bg-white/5 border border-white/10 px-6 py-3 rounded-xl backdrop-blur">
          You must log in to see your words.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-12 flex flex-col items-center">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-10">
          <h1 className="text-white text-3xl font-semibold">My Words</h1>
        </div>

        {isError && (
          <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-200 px-5 py-3 rounded-xl backdrop-blur">
            <div className="flex items-center gap-4">
              <span>{error?.message}</span>
              <button
                onClick={refetch}
                className="text-white/80 text-sm underline hover:text-white"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-6">
          {isInitialLoading &&
            Array.from({ length: 6 }).map((_, i) => <WordSkeleton key={i} />)}

          {!isInitialLoading && words.length === 0 && (
            <div className="text-white/40 bg-white/5 border border-white/10 px-6 py-4 rounded-xl">
              No words found
            </div>
          )}

          {!isInitialLoading &&
            words.map((word) => (
              <WordCard
                key={word.id}
                word={word}
                onClick={() => navigate(`/words/${word.id}`)}
                onEdit={() => navigate(`/words/edit/${word.id}`)}
                onDelete={() => handleDelete(word.id)}
                deleteLoading={isPending}
              />
            ))}
        </div>

        {pagination && (
          <div className="mt-10 flex justify-center">
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-5 py-2.5 rounded-xl">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                className="text-white/60 hover:text-white disabled:opacity-30"
              >
                Prev
              </button>

              <span className="text-white/60 text-sm">
                {page} / {pagination.totalPages}
              </span>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="text-white/60 hover:text-white disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
