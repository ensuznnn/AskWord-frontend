import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as Select from "@radix-ui/react-select";

import PreferredLanguagesSelect from "../components/PreferredLanguagesSelect";

import {
  useProfile,
  useUpdateProfile,
} from "@/features/profile/hooks/useProfile";

import {
  mapProfileToForm,
  mapProfileToPayload,
} from "@/features/profile/utils/profileMappers";

import InputGroup from "../components/InputGroup";
import Button from "../components/Button";

export default function ProfilePage() {
  const { data, isLoading } = useProfile();
  const { mutateAsync, isPending } = useUpdateProfile();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    if (!data) return;
    if (isEditing) return;
    setDraft(mapProfileToForm(data));
  }, [data, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDraft((p) => ({ ...p, [name]: value }));
  };

  const handleCancel = () => {
    setDraft(mapProfileToForm(data));
    setIsEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!draft) return;

    await mutateAsync(
      mapProfileToPayload({
        ...draft,
        preferredLanguages: Array.isArray(draft.preferredLanguages)
          ? draft.preferredLanguages
          : [],
      }),
    );

    setIsEditing(false);
  };

  if (isLoading || !data || !draft) {
    return (
      <div className="flex items-center justify-center text-white/60">
        Loading...
      </div>
    );
  }

  const fieldBase = (disabled) =>
    [
      "w-full h-11 px-3 rounded-xl border transition-all duration-150",
      "backdrop-blur-md text-white/90 placeholder:text-white/40",
      disabled
        ? "bg-white/[0.03] border-white/5 text-white/30 cursor-not-allowed"
        : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20",
      "focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-400/40",
    ].join(" ");

  const cardBase =
    "rounded-2xl border border-white/10 " +
    "bg-gradient-to-b from-white/10 to-white/[0.03] " +
    "backdrop-blur-xl shadow-xl";

  const primaryButton =
    "px-4 py-2 rounded-xl border border-indigo-400/30 " +
    "bg-indigo-500/10 text-indigo-200 " +
    "hover:bg-indigo-500/20 hover:border-indigo-400/50 transition";

  const secondaryButton =
    "px-4 py-2 rounded-xl border border-white/10 text-white/70 " +
    "hover:text-white hover:border-white/20 transition";

  const AppSelect = ({ value, onValueChange, disabled, options }) => (
    <Select.Root
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <Select.Trigger
        className={fieldBase(disabled) + " flex items-center justify-between"}
      >
        <Select.Value />
        <Select.Icon className="text-white/50">▾</Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content className="bg-[#0b1220] border border-white/10 rounded-xl p-1 shadow-xl z-50">
          <Select.Viewport>
            {options.map((o) => (
              <Select.Item
                key={o.value}
                value={o.value}
                className="
                  px-3 py-2 rounded-lg text-white/80
                  hover:bg-white/10 hover:text-white
                  cursor-pointer outline-none
                "
              >
                <Select.ItemText>{o.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );

  return (
    <div className="text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-semibold text-white/90">
            Welcome, {draft.firstName}
          </h1>
        </header>

        <div className={cardBase + " p-10"}>
          <div className="flex justify-between mb-8">
            <div>
              <h2 className="text-white/90 font-medium text-lg">
                {draft.firstName} {draft.lastName}
              </h2>
              <p className="text-white/40 text-sm">{draft.email}</p>
            </div>

            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className={primaryButton}
              >
                Edit Profile
              </button>
            ) : (
              <button onClick={handleCancel} className={secondaryButton}>
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <InputGroup
                label="First Name"
                name="firstName"
                value={draft.firstName || ""}
                onChange={handleChange}
                readOnly={!isEditing}
                className={fieldBase(!isEditing)}
              />

              <InputGroup
                label="Last Name"
                name="lastName"
                value={draft.lastName || ""}
                onChange={handleChange}
                readOnly={!isEditing}
                className={fieldBase(!isEditing)}
              />

              <AppSelect
                value={draft.gender || "Hidden"}
                onValueChange={(v) => setDraft((p) => ({ ...p, gender: v }))}
                disabled={!isEditing}
                options={[
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                  { value: "Hidden", label: "Hidden" },
                ]}
              />

              <AppSelect
                value={draft.mainLanguage || "en"}
                onValueChange={(v) =>
                  setDraft((p) => ({ ...p, mainLanguage: v }))
                }
                disabled={!isEditing}
                options={[
                  { value: "en", label: "English" },
                  { value: "tr", label: "Turkish" },
                ]}
              />
            </div>

            <PreferredLanguagesSelect
              value={draft?.preferredLanguages || []}
              disabled={!isEditing}
              onChange={(updated) =>
                setDraft((p) => ({
                  ...p,
                  preferredLanguages: updated,
                }))
              }
            />

            <div className="flex justify-between items-center pt-6">
              {!isEditing ? (
                <button
                  type="button"
                  className={secondaryButton}
                  onClick={() => navigate("/change-password")}
                >
                  Change Password
                </button>
              ) : (
                <div />
              )}

              {isEditing ? (
                <Button
                  type="submit"
                  disabled={isPending}
                  className="
                  px-4 py-2 text-sm
                  rounded-lg
                  bg-amber-400/20
                  text-amber-100
                  border border-amber-400/30
                  transition-colors duration-200
                  hover:bg-amber-400/25
                  hover:border-amber-400/40
                  focus:outline-none
                  focus:ring-2
                  focus:ring-amber-400/30
                "
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </Button>
              ) : (
                <div className="invisible px-6 py-3">placeholder</div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
