import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center px-4  text-white">
      <div className="text-center max-w-md">
        <h1 className="text-7xl font-extrabold tracking-widest text-amber-400/75">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-semibold">Page not found</h2>

        <p className="mt-3 text-white/60 text-sm leading-relaxed">
          The page you’re looking for doesn’t exist or has been moved. Please
          check the URL or go back to the homepage.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-lg border border-white/20 hover:border-white/40 transition"
          >
            Go Back
          </button>

          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-lg bg-amber-400/85 text-black font-semibold hover:bg-amber-400 transition"
          >
            Home
          </button>
        </div>

        <p className="text-xs text-white/30 mt-8">Lost in space 🚀</p>
      </div>
    </div>
  );
}
