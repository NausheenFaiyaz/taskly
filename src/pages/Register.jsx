import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers, saveUsers } from "../utils/auth";
import Button from "../components/Button";

function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e.preventDefault();

    const users = getUsers();
    const registerEmail = email.trim().toLowerCase();

    if (username.trim().length < 3) {
      setMessage("Name must contain at least 3 characters");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!passwordRegex.test(password)) {
      setMessage(
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === registerEmail,
    );

    if (emailExists) {
      setMessage("User with this email already exists");
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      username: username.trim(),
      email: registerEmail,
      password: password,
      role: "user",
    };

    users.push(newUser);
    saveUsers(users);

    localStorage.setItem("currentTodoUser", newUser.id);
    navigate("/dashboard");
  }

  return (
    <div className="auth-container">
      <Link to="/" className="logo">
        Taskly.
      </Link>

      <div className="auth-card">
        <h1>Create an account</h1>
        <p className="subtitle">Start organizing your tasks today.</p>

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="username">Full Name</label>
            <input
              type="text"
              id="username"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="registerEmail">Email Address</label>
            <input
              type="email"
              id="registerEmail"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="registerPassword">Password</label>
            <input
              type="password"
              id="registerPassword"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <p className="form-message" id="registerMessage">
            {message}
          </p>

          <Button type="submit" className="auth-btn">
            Create Account
          </Button>
        </form>

        <p className="auth-link">
          Already have an account?
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
