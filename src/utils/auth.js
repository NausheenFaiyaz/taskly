export function getUsers() {
  let users = JSON.parse(localStorage.getItem("todoUsers")) || [];

  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
  const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

  let admin = users.find((user) => user.role === "admin");
  if (!admin) {
    admin = {
      id: crypto.randomUUID(),
      username: "Admin",
      email: adminEmail,
      password: adminPassword,
      role: "admin",
    };
    users.push(admin);
  }
  localStorage.setItem("todoUsers", JSON.stringify(users));
  return users;
}

export function saveUsers(users) {
  localStorage.setItem("todoUsers", JSON.stringify(users));
}
