import { Link } from "react-router-dom";
function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Taskly.
      </Link>
      <nav>
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <Link to="/login" className="login-btn">
          Login
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;