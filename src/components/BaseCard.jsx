import clsx from "clsx";

const baseCardClasses = {
  base: "border rounded-lg shadow-lg transition-all flex flex-col justify-center items-center font-extrabold font-mono tracking-widest text-center p-5",
  variants: {
    default:
      "bg-gray-900/25 border-orange-400/25 shadow-amber-500/10 hover:shadow-amber-500/20",
    outline: "bg-transparent border-white/25 hover:border-white/40",
    solid: "bg-amber-500/20 border-amber-400/30 hover:bg-amber-500/25",
  },
  sizes: {
    sm: "w-60 h-40",
    md: "w-72 h-52",
    lg: "w-96 h-60",
  },
};

export default function BaseCard({
  children,
  variant = "default",
  size = "md",
  className,
}) {
  return (
    <div
      className={clsx(
        baseCardClasses.base,
        baseCardClasses.variants[variant],
        baseCardClasses.sizes[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
