import { useFormContext } from "react-hook-form";

export default function FormInput({ name, label, type = "text" }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = name.split(".").reduce((acc, key) => acc?.[key], errors);

  const isTextarea = type === "textarea";
  const Component = isTextarea ? "textarea" : "input";

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-white">
        {label}
      </label>
      <Component
        id={name}
        type={isTextarea ? undefined : type}
        {...register(name)}
        className={`p-2 rounded bg-gray-800 text-white border outline-none transition
          ${error ? "border-red-500" : "border-transparent"}
          focus:border-amber-400
        `}
      />

      {/* ERROR */}
      {error && <span className="text-red-400 text-sm">{error.message}</span>}
    </div>
  );
}
