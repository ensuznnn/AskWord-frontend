import { languages } from "../../../constants/languages";

export const mapProfileToForm = (data) => {
  if (!data) return null;

  return {
    firstName: data.firstName ?? "",
    lastName: data.lastName ?? "",
    email: data.email ?? "",

    gender: data.gender ?? "Hidden",
    dateOfBirth: data.dateOfBirth?.slice?.(0, 10) ?? "",

    mainLanguage: data.settings?.mainLanguage ?? "en",
    timeZone: data.settings?.timeZone ?? "UTC",

    preferredLanguages: data.settings?.preferredLanguages ?? [],
  };
};

export const mapProfileToPayload = (form) => {
  return {
    dto: {
      userId: form.userId,

      firstName: form.firstName || "",
      lastName: form.lastName || "",
      dateOfBirth: form.dateOfBirth || null,
      gender: form.gender || null,

      mainLanguage: form.mainLanguage || "en",
      timeZone: form.timeZone || "UTC",

      preferredLanguages: Array.isArray(form.preferredLanguages)
        ? form.preferredLanguages
        : [],
    },
  };
};
