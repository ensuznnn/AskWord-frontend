import clsx from "clsx";

export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "default",
  icon,
  ...props
}) {
  const base =
    "flex items-center justify-center gap-2 rounded-md font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-amber-500/80 hover:bg-amber-500 text-white",
    secondary: "bg-gray-900 text-gray-300 hover:bg-gray-800 hover:text-white",
  };

  const sizes = {
    default: "px-4 py-2 text-sm",
    small: "px-3 py-1 text-xs",
  };

  return (
    <button
      type={type}
      className={clsx(base, variants[variant], sizes[size])}
      {...props}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}
