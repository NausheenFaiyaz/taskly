export function getUsers() {
  let users = JSON.parse(localStorage.getItem("todoUsers")) || [];
  let admin = users.find((user) => user.role === "admin");
  if (!admin) {
    admin = {
      id: crypto.randomUUID(),
      username: "Admin",
      email: "admin@gmail.com",
      password: "admin123",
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
