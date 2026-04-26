import { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

import {
  useNotifications,
  useUnreadCount,
  useMarkAsRead,
} from "../features/notification/hooks/useNotification";

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, right: 0 });

  const { data } = useNotifications(0, open);
  const { data: unreadCount } = useUnreadCount();
  const { mutate: markAsRead } = useMarkAsRead();

  const notifications = data?.items || [];
  const unread = unreadCount ?? 0;

  const formatTime = (date) => {
    const diff = (Date.now() - new Date(date)) / 1000;

    if (diff < 60) return "now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;

    return new Date(date).toLocaleDateString();
  };

  useLayoutEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();

      setPos({
        top: rect.bottom + 12,
        right: window.innerWidth - rect.right,
      });
    }
  }, [open]);

  return (
    <div>
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="relative w-9 h-9 flex items-center justify-center rounded-lg
                   bg-gray-900/30 hover:bg-white/10 transition"
      >
        <span className="text-base">🔔</span>

        {unread >= 0 && (
          <span
            className="absolute -bottom-1 -right-1 min-w-4 h-4 px-1 flex items-center justify-center
                           bg-amber-500 text-black text-[10px] rounded-full"
          >
            {unread}
          </span>
        )}
      </button>
      {open &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: pos.top,
              right: pos.right,
            }}
            className="w-80 z-9999
                       rounded-lg border border-amber-400/20
                       bg-gray-900/70 backdrop-blur-xl
                       shadow-2xl shadow-black/50 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/10 flex justify-between">
              <span className="text-white font-semibold">Notifications</span>

              {unread > 0 && (
                <span className="text-xs text-amber-400">{unread} NEW</span>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => !n.isRead && markAsRead(n.id)}
                  className="p-4 cursor-pointer flex gap-3 border-b border-white/5
                             hover:bg-white/5 transition"
                >
                  {!n.isRead && (
                    <div className="w-2 h-2 mt-2 bg-amber-500 rounded-full" />
                  )}

                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="text-sm text-white">
                        {n.fromUserName}
                      </span>

                      <span className="text-[10px] text-white/40">
                        {formatTime(n.createdAt)}
                      </span>
                    </div>

                    <p className="text-sm text-white/70 mt-1">
                      {n.message} "{n.wordMessage}"
                    </p>
                  </div>
                </div>
              ))}

              {notifications.length === 0 && (
                <div className="p-6 text-center text-white/40 text-sm">
                  🔕 No notifications
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
