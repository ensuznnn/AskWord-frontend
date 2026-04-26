export const notificationKeys = {
  all: ["notifications"],
  list: (page = 0) => ["notifications", "list", page],
  unread: ["notifications", "unread"],
};
