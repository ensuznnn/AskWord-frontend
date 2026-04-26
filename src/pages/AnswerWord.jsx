import { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Select from "@radix-ui/react-select";

import { useWords } from "@/features/word/hooks/useWords";
import WordSkeleton from "@/components/WordSkeleton";
import WordCard from "@/components/WordCard";

function FilterSelect({ value, onChange }) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger
        className="
          flex items-center gap-2
          bg-white/5 border border-white/10
          rounded-lg px-3 py-1.5
          text-sm text-white/80
          hover:bg-white/10 transition
        "
      >
        <Select.Value />
        <span className="text-white/40 text-xs">▾</span>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          className="
            mt-2 min-w-30
            rounded-xl border border-white/10
            bg-[#0b1220]/95 backdrop-blur-xl
            shadow-xl p-1 z-50
          "
        >
          <Select.Viewport className="p-1">
            <Select.Item
              value="all"
              className="px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white cursor-pointer outline-none"
            >
              <Select.ItemText>All</Select.ItemText>
            </Select.Item>

            <Select.Item
              value="en"
              className="px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white cursor-pointer outline-none"
            >
              <Select.ItemText>EN</Select.ItemText>
            </Select.Item>

            <Select.Item
              value="tr"
              className="px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white cursor-pointer outline-none"
            >
              <Select.ItemText>TR</Select.ItemText>
            </Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export default function AnswerWord() {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [lang, setLang] = useState("all");

  const apiLang = lang === "all" ? "" : lang;

  const size = 9;

  const { data, isLoading } = useWords({
    page,
    size,
    lang: apiLang,
  });

  const words = data?.items ?? [];
  const pagination = data?.pagination;

  const isInitialLoading = isLoading && !data;
  const rows = [];
  for (let i = 0; i < words.length; i += 3) {
    rows.push(words.slice(i, i + 3));
  }

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-full max-w-4xl flex flex-col">
        <div className="flex items-center justify-between mb-5 mx-2">
          <div className="text-white/60 text-sm">Explore Words</div>
          <FilterSelect
            value={lang}
            onChange={(v) => {
              setLang(v);
              setPage(1);
            }}
          />
        </div>
        <div className="flex flex-col gap-4 w-full">
          {isInitialLoading ? (
            <WordSkeleton />
          ) : (
            rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex justify-center gap-4 w-full">
                {row.map((word) => (
                  <div key={word.id} className="w-full max-w-75 cursor-pointer">
                    <WordCard
                      word={word}
                      onClick={() => navigate(`/words/${word.id}`)}
                    />
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
        {!isInitialLoading && words.length === 0 && (
          <div className="text-white/50 text-center mt-10 text-sm">
            No words found
          </div>
        )}
        {pagination && (
          <div className="flex justify-center mt-8">
            <div className="flex items-center gap-3 text-white/70">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                className="disabled:opacity-30 hover:text-white transition text-sm"
              >
                Prev
              </button>

              <div className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-sm">
                {page} / {pagination.totalPages}
              </div>

              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="disabled:opacity-30 hover:text-white transition text-sm"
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
