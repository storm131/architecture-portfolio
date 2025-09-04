import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProjects from "./components/FeaturedProjects";
import About from "./components/About";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section (with background image inside Hero.css) */}
      <Hero />

      {/* Main Content Wrapper */}
      <div className="content-wrapper">
        {/* Featured Projects */}
        <FeaturedProjects />

        {/* About Section */}
        <About />
      </div>

      {/* Footer */}
      <Footer />

      {/* Floating Contact */}
      <FloatingContact />
    </div>
  );
}

export default App;
