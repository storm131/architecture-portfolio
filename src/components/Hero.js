import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h2>Welcome to ArchDesign</h2>
        <p>Innovative architecture solutions for modern living.</p>
        <a href="#projects" className="btn">View Projects</a>
      </div>
    </section>
  );
}

export default Hero;
