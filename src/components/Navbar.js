import React, { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((v) => !v);

  // Lock body scroll when drawer is open & close on resize to desktop
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onResize = () => {
      if (window.innerWidth > 768 && isOpen) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  return (
    <>
      <nav className="navbar">
        <a href="#hero" className="logo">ArchDesign</a>

        {/* Desktop links */}
        <ul className="nav-links desktop">
          <li><a href="#hero">Home</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#about">About</a></li>
        </ul>

        {/* Hamburger (mobile) */}
        <button
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-drawer"
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      {/* Mobile drawer */}
      <aside
        id="mobile-drawer"
        className={`drawer ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="drawer-header">
          <span className="drawer-title">Menu</span>
          <button className="drawer-close" onClick={closeMenu} aria-label="Close menu">×</button>
        </div>
        <ul className="drawer-links">
          <li><a href="#hero" onClick={closeMenu}>Home</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
        </ul>
      </aside>

      {/* Backdrop */}
      <div
        className={`backdrop ${isOpen ? "show" : ""}`}
        onClick={closeMenu}
      />
    </>
  );
}

export default Navbar;
