export default function InputGroup({
  name,
  label,
  type = "text",
  register,
  error,
  value,
  onChange,

  ...props
}) {
  const isHookForm = typeof register === "function";

  return (
    <div>
      <label className="mb-1 block text-sm text-white/75">{label}</label>

      <input
        name={name}
        type={type}
        {...(isHookForm ? register(name) : {})}
        value={!isHookForm ? value : undefined}
        onChange={!isHookForm ? onChange : undefined}
        className={`w-full rounded-md border px-3 py-2 text-white bg-transparent
        ${
          error ? "border-red-500" : "border-gray-500/50 focus:border-amber-500"
        }`}
        {...props}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
}
