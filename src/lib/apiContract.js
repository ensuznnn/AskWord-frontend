export const defineContract = (schema) => {
  return {
    parse: (data) => schema.parse(data),
    safeParse: (data) => schema.safeParse(data),
  };
};
