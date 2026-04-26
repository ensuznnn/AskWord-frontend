export const loginToBackend = (data) => ({
  UserNameOrEmail: data.email,
  Password: data.password,
});

export const registerToBackend = (data) => ({
  UserName: data.userName,
  Email: data.email,
  Password: data.password,
});
