import { NavLink } from "react-router-dom";

export default function Footer() {
  const linkClass = ({ isActive }) => `
    text-sm px-3 py-1.5 rounded-lg transition
    ${
      isActive
        ? "text-white bg-white/10"
        : "text-white/40 hover:text-white hover:bg-white/5"
    }
  `;

  return (
    <footer className="w-full">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="
            rounded-2xl
            border-t  border-white/10
            bg-linear-to-b from-white/5 to-transparent
            backdrop-blur-xl
            px-6 py-6
          "
        >
          <div className="justify-center items-center gap-6">
            <div className="flex justify-center">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
                <NavLink to="/privacy" className={linkClass}>
                  Privacy
                </NavLink>
                <NavLink to="/terms" className={linkClass}>
                  Terms
                </NavLink>
                <NavLink to="/contact" className={linkClass}>
                  Contact
                </NavLink>
              </div>
            </div>
          </div>
          <div className="my-3 h-px bg-white/10" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-white/30 leading-none">
              © {new Date().getFullYear()} Word. All rights reserved.
            </p>
            <div className="flex flex-col leading-tight text-center sm:text-right">
              <span className="text-white/40 font-medium text-sm tracking-wide leading-none">
                Word.
              </span>
              <span className="text-white/30 text-[11px] leading-none">
                minimal language experience
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
