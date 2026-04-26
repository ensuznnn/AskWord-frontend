import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { useZodForm } from "../components/form/useZodForm";
import { createWordSchema } from "../features/word/model/wordSchema";
import { useCreateWord } from "../features/word/model/useCreateWord";
import { useAuthStore } from "@/features/auth/model/authStore";

import FormInput from "../components/form/FormInput";
import Form from "../components/form/Form";
import LanguageDropdown from "../components/LanguageDropdown";

export default function AskYourWord() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [language, setLanguage] = useState("en");

  const methods = useZodForm(createWordSchema, {
    word: "",
    description: "",
  });

  const mutation = useCreateWord();

  if (!user) {
    return (
      <p className="text-white/60 mt-10 text-sm text-center">
        You must be logged in to add a word.
      </p>
    );
  }

  const onSubmit = (data) => {
    mutation.mutate(
      {
        text: data.word,
        description: data.description,
        language,
      },
      {
        onSuccess: (res) => {
          navigate(`/words/${res.id}`);
        },
      },
    );
  };

  return (
    <div className="w-full flex items-center justify-center px-4">
      <div
        className="
        w-full max-w-sm
        rounded-2xl
        p-8

        bg-gray-900/70
        border border-white/10
        backdrop-blur-xl

        transition-colors duration-200
        hover:border-white/20
      "
      >
        <div className="mb-7 text-center">
          <h1 className="text-white text-lg font-semibold">Ask Your Word</h1>
          <p className="text-white/40 text-sm mt-1">Create a new word entry</p>
        </div>
        <Form methods={methods} onSubmit={onSubmit}>
          <div className="flex flex-col gap-7">
            <FormInput name="word" label="Word" className="h-12" />

            <FormInput
              name="description"
              label="Description"
              type="textarea"
              className="min-h-32.5"
            />

            <div className="h-12 flex items-center">
              <LanguageDropdown value={language} onChange={setLanguage} />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="
                  w-full
                  h-12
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
                {mutation.isPending ? "Creating..." : "Ask Word"}
              </button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
