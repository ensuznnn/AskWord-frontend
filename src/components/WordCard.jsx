import { memo } from "react";
import CustomCard from "@/components/CustomCard";

const WordCard = memo(function WordCard({
  word,
  onClick,
  onEdit,
  onDelete,
  deleteLoading,
}) {
  return (
    <CustomCard title={word.text} description={word.description}>
      <div className="flex gap-4 mt-4 justify-center text-sm">
        <button
          onClick={() => onClick(word.id)}
          className="text-white/60 hover:text-white transition flex items-center gap-2  py-1 rounded-md  "
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="text-sm">View</span>
        </button>

        {onEdit && (
          <button
            onClick={() => onEdit(word.id)}
            className="flex items-center gap-2  py-1 rounded-md  text-white/50 hover:text-white transition"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span className="text-sm">Edit</span>
          </button>
        )}

        {onDelete && (
          <button
            onClick={() => onDelete(word.id)}
            disabled={deleteLoading}
            className="text-white/40 hover:text-red-400 transition disabled:opacity-30 flex items-center gap-2 py-1 rounded-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            <span className="text-sm">
              {deleteLoading ? "Deleting..." : "Delete"}
            </span>
          </button>
        )}
      </div>
    </CustomCard>
  );
});

export default WordCard;
