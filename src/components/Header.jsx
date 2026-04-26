import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "@/features/auth/services/authService";
import { useAuthStore } from "@/features/auth/model/authStore";
import { AUTH_STATE } from "@/features/auth/model/authState";
import NotificationDropdown from "./NotificationDropdown";
import { FiLogOut } from "react-icons/fi";

export default function Header() {
  const navigate = useNavigate();

  const status = useAuthStore((s) => s.status);
  const user = useAuthStore((s) => s.user);

  const isAuth = status === AUTH_STATE.AUTHENTICATED && !!user;

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }) => `
    px-4 py-2 rounded-xl text-sm font-medium transition
    ${
      isActive
        ? "text-white bg-white/12"
        : "text-white/60 hover:text-white hover:bg-white/5"
    }
  `;

  return (
    <header className="w-full flex justify-center px-4 pt-5">
      <div
        className="
          w-full max-w-6xl
          grid grid-cols-3 items-center

          bg-gray-800/60 border border-gray-700/50
          backdrop-blur-xl rounded-2xl shadow-xl

          px-6 py-3
        "
      >
        <div className="flex items-center">
          <NavLink to="/" className="text-white font-semibold text-lg">
            WORD<span className="text-amber-400">.</span>
          </NavLink>
        </div>

        <div className="flex justify-center">
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            {isAuth && (
              <NavLink
                to="/my-words"
                className={({ isActive }) => `
                  px-4 py-1.5 rounded-lg text-sm font-medium transition
                  ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/50 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                My Words
              </NavLink>
            )}

            <NavLink
              to="/answer-word"
              className={({ isActive }) => `
                px-4 py-1.5 rounded-lg text-sm font-medium transition
                ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }
              `}
            >
              Explore
            </NavLink>

            <NavLink
              to="/ask-your-word"
              className={({ isActive }) => `
                px-4 py-1.5 rounded-lg text-sm font-medium transition
                ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:text-white hover:bg-white/5"
                }
              `}
            >
              Ask
            </NavLink>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          {isAuth ? (
            <>
              <button
                onClick={() => navigate("/profile")}
                className="
                  px-3 py-1.5 rounded-xl
                  bg-white/5 border border-white/10
                  text-white/70 text-sm
                  hover:bg-white/10 hover:text-white
                  transition
                "
              >
                {user?.userName || "User"}
              </button>

              <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl px-1 py-1">
                <div className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 transition">
                  <NotificationDropdown />
                </div>

                <div className="w-px h-5 bg-white/10" />

                <button
                  onClick={handleLogout}
                  className="
                    w-9 h-9 flex items-center justify-center
                    rounded-lg text-white/60
                    hover:text-red-400 hover:bg-white/10
                    transition
                  "
                >
                  <FiLogOut size={16} />
                </button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>

              <button
                onClick={() => navigate("/register")}
                className="
                  bg-amber-400 text-black
                  px-4 py-2 rounded-xl
                  text-sm font-medium
                  hover:opacity-90 active:scale-[0.98]
                  transition
                "
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
