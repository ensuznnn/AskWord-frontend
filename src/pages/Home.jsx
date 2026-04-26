import { useNavigate } from "react-router-dom";
import CustomCard from "@/components/CustomCard";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 h-full justify-center items-center">
      <CustomCard
        title="Ask a Word"
        description="Don’t know a word? Ask the community and get clear explanations."
        buttonText="Ask now"
      >
        <button
          onClick={() => navigate("/ask-your-word")}
          className="
            mt-3 px-3 py-1.5 rounded-lg
            bg-white/5 border border-white/10
            text-sm font-medium text-white/60
            hover:text-orange-300 hover:bg-white/10 hover:border-orange-300/30
            transition
          "
        >
          Ask word →
        </button>
      </CustomCard>

      <CustomCard
        title="Answer Words"
        description="Share your knowledge and help others understand new words."
        buttonText="Start answering"
      >
        <button
          onClick={() => navigate("/answer-word")}
          className="
            mt-3 px-3 py-1.5 rounded-lg
            bg-white/5 border border-white/10
            text-sm font-medium text-white/60
            hover:text-orange-300 hover:bg-white/10 hover:border-orange-300/30
            transition
          "
        >
          See questions →
        </button>
      </CustomCard>
    </div>
  );
}
