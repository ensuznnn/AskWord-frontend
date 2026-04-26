import { useState, useRef, useEffect } from "react";

const languages = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "zh", label: "Chinese (Mandarin)", flag: "🇨🇳" },
  { code: "hi", label: "Hindi", flag: "🇮🇳" },
  { code: "es", label: "Spanish", flag: "🇪🇸" },
  { code: "fr", label: "French", flag: "🇫🇷" },
  { code: "ar", label: "Arabic", flag: "🇸🇦" },
  { code: "bn", label: "Bengali", flag: "🇧🇩" },
  { code: "ru", label: "Russian", flag: "🇷🇺" },
  { code: "pt", label: "Portuguese", flag: "🇵🇹" },
  { code: "ur", label: "Urdu", flag: "🇵🇰" },
  { code: "id", label: "Indonesian", flag: "🇮🇩" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "ja", label: "Japanese", flag: "🇯🇵" },
  { code: "sw", label: "Swahili", flag: "🇰🇪" },
  { code: "mr", label: "Marathi", flag: "🇮🇳" },
  { code: "te", label: "Telugu", flag: "🇮🇳" },
  { code: "tr", label: "Turkish", flag: "🇹🇷" },
  { code: "ko", label: "Korean", flag: "🇰🇷" },
  { code: "ta", label: "Tamil", flag: "🇮🇳" },
  { code: "it", label: "Italian", flag: "🇮🇹" },
];

export default function LanguageDropdown({ value = "en", onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const dropdownRef = useRef(null);

  const filtered = languages.filter((lang) =>
    lang.label.toLowerCase().includes(search.toLowerCase()),
  );

  const selected = languages.find((l) => l.code === value);

  const getSelectedIndex = () =>
    Math.max(
      0,
      filtered.findIndex((l) => l.code === value),
    );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOpen = () => {
    setOpen((prev) => !prev);

    setHighlightIndex(getSelectedIndex());
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearch(val);

    const idx = filtered.findIndex((l) => l.code === value);
    setHighlightIndex(idx >= 0 ? idx : 0);
  };

  const handleKeyDown = (e) => {
    if (!open) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((p) => (p + 1) % filtered.length);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((p) => (p === 0 ? filtered.length - 1 : p - 1));
    }

    if (e.key === "Enter") {
      e.preventDefault();

      const item = filtered[highlightIndex];
      if (item) {
        onChange(item.code);
        setOpen(false);
        setSearch("");
        setHighlightIndex(getSelectedIndex());
      }
    }

    if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="relative w-full"
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        onClick={handleOpen}
        className="
          w-full h-12
          flex justify-between items-center
          px-3 rounded-lg
          bg-white/5 text-white/90
          border border-white/10
          hover:bg-white/10 hover:border-white/20
          transition
        "
      >
        <span className="flex items-center gap-2">
          <span>{selected?.flag}</span>
          <span className="text-sm">{selected?.label}</span>
        </span>

        <span className="text-white/40">▾</span>
      </button>
      {open && (
        <div
          className="
          absolute z-20 mt-2 w-full
          rounded-lg
          border border-white/10
          bg-gray-900/95
          overflow-hidden
        "
        >
          <input
            value={search}
            onChange={handleSearchChange}
            placeholder="Search language..."
            className="
              w-full px-3 py-2
              bg-white/5 text-white
              placeholder-white/30
              outline-none
            "
          />
          <div className="max-h-60 overflow-y-auto custom-scroll">
            {filtered.length === 0 && (
              <div className="px-3 py-2 text-white/30 text-sm">No results</div>
            )}

            {filtered.map((lang, idx) => {
              const isActive = highlightIndex === idx;
              const isSelected = value === lang.code;

              return (
                <div
                  key={lang.code}
                  onClick={() => {
                    onChange(lang.code);
                    setOpen(false);
                    setSearch("");
                    setHighlightIndex(getSelectedIndex());
                  }}
                  className={`
                    flex items-center justify-between
                    px-3 py-2 text-sm
                    cursor-pointer transition

                    ${
                      isActive
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }
                  `}
                >
                  <div className="flex items-center gap-2">
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </div>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
