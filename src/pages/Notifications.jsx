import { useState, useRef, useEffect } from "react";

export default function Notifications() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const ref = useRef();

  const unreadCount = notifications.filter((n) => !n.read).length;
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      <div
        className={`absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border transition-all duration-200
        ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <h3 className="font-semibold">Notifications</h3>
          <span className="text-xs text-gray-400">{unreadCount} new</span>
        </div>

        <div className="max-h-80 overflow-y-auto">
          {notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => markAsRead(item.id)}
              className={`flex gap-3 px-4 py-3 cursor-pointer transition
              ${!item.read ? "bg-blue-50" : ""}
              hover:bg-gray-50`}
            >
              <img src={item.avatar} className="w-9 h-9 rounded-full" alt="" />

              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="text-sm font-semibold text-blue-500">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>

                <p className="text-xs text-gray-500">{item.action}</p>

                {item.message && <p className="text-sm mt-1">{item.message}</p>}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center py-3 text-blue-500 text-sm hover:underline cursor-pointer">
          See all
        </div>
      </div>
    </div>
  );
}
