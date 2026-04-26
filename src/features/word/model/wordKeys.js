export const wordKeys = {
  all: ["words"],

  list: (page, size, lang) => ["words", "list", page, size, lang || "all"],

  detail: (id) => ["words", "detail", id],
};
