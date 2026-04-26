import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { useZodForm } from "../components/form/useZodForm";
import { createWordSchema } from "../features/word/model/wordSchema";

import { useAuthStore } from "@/features/auth/model/authStore";
import { useGetWordById } from "@/features/word/hooks/useGetWordById";
import { useUpdateWord } from "@/features/word/hooks/useUpdateWord";

import FormInput from "../components/form/FormInput";
import Form from "../components/form/Form";
import LanguageDropdown from "../components/LanguageDropdown";

export default function EditWord() {
  const navigate = useNavigate();
  const { id } = useParams();

  const user = useAuthStore((s) => s.user);

  const [language, setLanguage] = useState("en");

  const { data, isLoading } = useGetWordById(id);
  const mutation = useUpdateWord();

  const methods = useZodForm(createWordSchema, {
    word: "",
    description: "",
  });

  useEffect(() => {
    if (!data) return;

    methods.reset({
      word: data.text,
      description: data.description,
    });

    setLanguage(data.language || "en");
  }, [data]);

  if (!user) {
    return (
      <p className="text-white/60 mt-10 text-sm text-center">
        You must be logged in to edit a word.
      </p>
    );
  }

  if (isLoading || !data) {
    return (
      <p className="text-white/60 mt-10 text-sm text-center">Loading word...</p>
    );
  }

  const onSubmit = (formData) => {
    mutation.mutate(
      {
        id,
        data: {
          text: formData.word,
          description: formData.description,
          language,
        },
      },
      {
        onSuccess: (res) => {
          navigate(`/words/${res.id}`);
        },
      },
    );
  };

  return (
    <div className="w-full flex justify-center px-4 mt-14">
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
        {/* HEADER */}
        <div className="mb-7 text-center">
          <h1 className="text-white text-lg font-semibold">Edit Word</h1>
          <p className="text-white/40 text-sm mt-1">Update your word entry</p>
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
                disabled={mutation.isPending}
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

                  disabled:opacity-50
                "
              >
                {mutation.isPending ? "Updating..." : "Update Word"}
              </button>
            </div>
          </div>
        </Form>
      </div>
    </div>
  );
}
