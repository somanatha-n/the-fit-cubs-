
import React from "react";
import "./Blogs.css";

function Blogs() {
  return (
    <div className="blogs-page">
      <section className="blogs-hero">
        <span className="blogs-label">THE FIT CUBS</span>

        <h1>
          Welcome to Our <span>Blog!</span>
        </h1>

        <p>
          Discover exciting stories, helpful tips and insights
          about kids' sports, fitness, health and active living.
          Let's play, learn and grow together!
        </p>

        <div className="blogs-icon">
          📚 ⚽ 🏏 🏀
        </div>
      </section>
    </div>
  );
}

export default Blogs;
