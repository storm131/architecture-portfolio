import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer>
      <p className="footer-copy">
        © {new Date().getFullYear()} ArchDesign. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
