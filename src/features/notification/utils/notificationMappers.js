const mapped = (n) => ({
  id: n.id,
  user: n.fromUserName,
  message: n.message,
  read: n.isRead,
  time: n.createdAt.toLocaleString(),
});
