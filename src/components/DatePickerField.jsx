import * as Popover from "@radix-ui/react-popover";
import { DayPicker } from "react-day-picker";
import { format, parseISO } from "date-fns";
import "react-day-picker/dist/style.css";

export default function DatePickerField({
  value,
  onChange,
  disabled,
  fieldBase,
}) {
  const selectedDate = value ? parseISO(value) : undefined;

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={fieldBase + " flex items-center justify-between text-left"}
        >
          {selectedDate ? (
            format(selectedDate, "dd MMM yyyy")
          ) : (
            <span className="text-white/30">Date of birth</span>
          )}

          <span className="opacity-60">📅</span>
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          sideOffset={8}
          className="
            z-50
            w-70
            rounded-xl
            border border-white/10
            bg-[#0B0F19]
            text-white
            shadow-xl
            p-2
          "
        >
          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(date) =>
              onChange({
                target: {
                  name: "dateOfBirth",
                  value: date ? format(date, "yyyy-MM-dd") : "",
                },
              })
            }
            disabled={disabled}
            captionLayout="dropdown"
            fromYear={1950}
            toYear={new Date().getFullYear()}
            className="rdp-profile"
          />

          <Popover.Arrow className="fill-[#0B0F19]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
