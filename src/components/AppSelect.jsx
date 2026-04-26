import * as Select from "@radix-ui/react-select";

export function AppSelect({ value, onValueChange, disabled, options }) {
  return (
    <Select.Root
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <Select.Trigger
        className="
          w-full h-11 px-3 rounded-xl border
          bg-white/5 text-white/90
          border-white/10
          flex items-center justify-between
          hover:bg-white/10 hover:border-white/20
          focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-400/40
          disabled:opacity-40 disabled:cursor-not-allowed
        "
      >
        <Select.Value />
        <Select.Icon className="text-white/50">▾</Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          className="
            z-50
            min-w-45
            rounded-2xl
            border border-white/10
            bg-black/60
            backdrop-blur-xl
            shadow-[0_20px_60px_rgba(0,0,0,0.6)]
            overflow-hidden
          "
        >
          <Select.Viewport className="p-1">
            <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent mb-1" />

            {options.map((opt) => (
              <Select.Item
                key={opt.value}
                value={opt.value}
                className="
                  relative flex items-center
                  px-3 py-2.5 rounded-xl
                  text-white/70 text-sm
                  outline-none cursor-pointer
                  transition

                  hover:bg-white/10 hover:text-white
                  data-highlighted:bg-white/10 data-highlighted:text-white
                  data-[state=checked]:bg-white/10 data-[state=checked]:text-white
                "
              >
                <Select.ItemText>{opt.label}</Select.ItemText>

                <Select.ItemIndicator className="ml-auto">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}

            <div className="h-px w-full bg-linear-to-r from-transparent via-white/10 to-transparent mt-1" />
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
