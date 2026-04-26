const isObject = (v) => v && typeof v === "object" && !Array.isArray(v);

const mapKeys = (obj, mapper) => {
  if (Array.isArray(obj)) {
    return obj.map((v) => mapKeys(v, mapper));
  }

  if (!isObject(obj)) return obj;

  return Object.keys(obj).reduce((acc, key) => {
    const newKey = mapper(key);
    acc[newKey] = mapKeys(obj[key], mapper);
    return acc;
  }, {});
};

const toPascal = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const toCamel = (str) => str.replace(/_([a-z])/g, (_, g) => g.toUpperCase());

export const toFrontend = (data) => mapKeys(data, toCamel);
