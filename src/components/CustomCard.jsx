import clsx from "clsx";

const cardClasses = {
  base: `
    relative overflow-hidden
    rounded-2xl p-6

    flex flex-col items-center text-center

    bg-gray-800/70 backdrop-blur

    border border-gray-700/60

    transition-all duration-300 ease-out
  `,

  variants: {
    default: `
    hover:shadow-[0_10px_25px_rgba(0,0,0,0.25),0_0_0_1px_rgba(251,191,36,0.18),0_0_18px_rgba(251,191,36,0.12)]
  `,
  },

  sizes: {
    sm: "w-60 h-40",
    md: "w-72 h-52",
    lg: "w-96 h-60",
  },
};

export default function CustomCard({
  title,
  description,
  children,
  variant = "default",
  size = "md",
}) {
  return (
    <div
      className={clsx(
        cardClasses.base,
        cardClasses.variants[variant],
        cardClasses.sizes[size],
        "flex flex-col items-center justify-center text-center",
      )}
    >
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-linear-to-br from-amber-500/8 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-linear-to-tl from-white/5 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        <h2 className="text-white text-xl font-semibold mb-2">{title}</h2>

        <p className="text-white/50 text-sm mb-4">{description}</p>

        {children}
      </div>
    </div>
  );
}
