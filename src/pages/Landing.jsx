import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tagline">STAY ORGANIZED, STAY FOCUSED</span>

            <h1>Make every day a little more productive.</h1>

            <p>
              Plan your tasks, track your progress, and make time for what
              matters. Everything you need to stay organized in one place.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="primary-btn">
                Get Started
              </Link>

              <Link to="/login" className="secondary-btn">
                Login
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-card">
              <div className="image-icon">✓</div>
              <h3>Stay on track!</h3>
              <p>One task at a time.</p>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span className="tagline">OUR FEATURES</span>
            <h2>Everything in one place</h2>
            <p>Simple tools to make your everyday work easier.</p>
          </div>

          <div className="feature-container">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Organize Tasks</h3>
              <p>Create and manage your daily tasks easily.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">↗</div>
              <h3>Track Progress</h3>
              <p>Keep track of completed and pending tasks.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">♧</div>
              <h3>Manage Users</h3>
              <p>Enjoy a personal workspace with user management.</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Taskly. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Landing;
