import { useEffect, useRef, useState } from "react";
import { languages } from "../constants/languages";

const ChevronDown = ({ open }) => (
  <svg
    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
      open ? "rotate-180" : ""
    }`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
      clipRule="evenodd"
    />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5 text-amber-400">
    <path
      d="M20 6L9 17l-5-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function PreferredLanguagesSelect({
  value,
  onChange,
  disabled,
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef(null);

  const selected = Array.isArray(value)
    ? value.map((v) => (typeof v === "string" ? v : v.code))
    : [];

  const filtered = languages.filter((l) =>
    l.label.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleLang = (code) => {
    const exists = selected.includes(code);

    const updated = exists
      ? selected.filter((l) => l !== code)
      : [...selected, code];

    onChange(updated);
  };

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full pt-4">
      <div
        onClick={() => !disabled && setOpen((p) => !p)}
        className={`
          min-h-12 px-4 py-3 rounded-xl border
          bg-gray-900/50 flex items-center justify-between
          cursor-pointer transition
          ${open ? "border-gray-400" : "border-gray-700 hover:border-gray-500"}
        `}
      >
        {/* LEFT */}
        <div className="flex flex-wrap gap-2 items-center flex-1">
          {selected.length === 0 && (
            <span className="text-gray-400">Select languages...</span>
          )}

          {selected.map((code) => {
            const lang = languages.find((l) => l.code === code);

            return (
              <div
                key={code}
                onClick={(e) => e.stopPropagation()}
                className="
                  flex items-center gap-2 px-3 py-1.5
                  rounded-full bg-gray-800 text-gray-200 text-sm
                  border border-gray-700
                "
              >
                <span>{lang?.label || code}</span>

                {!disabled && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLang(code);
                    }}
                    className="
                      w-5 h-5 flex items-center justify-center
                      rounded-full hover:bg-gray-700 transition
                    "
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {!disabled && <ChevronDown open={open} />}
      </div>
      {open && !disabled && (
        <div className="absolute z-50 mt-2 w-full rounded-xl border border-gray-700 bg-gray-900 shadow-xl overflow-hidden">
          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search language..."
            className="
              w-full px-3 py-2
              bg-gray-800 text-gray-200
              outline-none border-b border-gray-700
              placeholder-gray-500
            "
          />

          <div className="max-h-60 overflow-y-auto custom-scroll">
            {filtered.map((lang) => {
              const isSelected = selected.includes(lang.code);

              return (
                <div
                  key={lang.code}
                  onClick={() => toggleLang(lang.code)}
                  className={`
                    px-4 py-2 cursor-pointer flex justify-between
                    text-gray-200 transition

                    ${
                      isSelected
                        ? "bg-gray-800/80 border-l-2 border-amber-400"
                        : "hover:bg-gray-800/60"
                    }
                  `}
                >
                  <span>{lang.label}</span>
                  {isSelected && <CheckIcon />}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
