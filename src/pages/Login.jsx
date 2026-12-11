import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUsers } from "../utils/auth";
import Button from "../components/Button";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [users] = useState(getUsers());

  function handleLogin(e) {
    e.preventDefault();
    const loginEmail = email.trim().toLowerCase();

    const loggedInUser = users.find(
      (user) =>
        user.email.toLowerCase() === loginEmail && user.password === password,
    );

    if (!loggedInUser) {
      setMessage("Invalid email or password.");
      return;
    }
    localStorage.setItem("currentTodoUser", loggedInUser.id);
    navigate("/dashboard");
  }

  return (
    <div className="auth-container">
      <Link to="/" className="logo">
        Taskly.
      </Link>

      <div className="auth-card">
        <h1>Welcome back!</h1>
        <p className="subtitle">Login to continue managing your tasks.</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="loginEmail">Email Address</label>
            <input
              type="email"
              id="loginEmail"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="loginPassword">Password</label>
            <input
              type="password"
              id="loginPassword"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <p className="form-message" id="loginMessage">
            {message}
          </p>

          <Button type="submit" className="auth-btn">
            Login
          </Button>
        </form>

        <p className="auth-link">
          Don't have an account?
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
