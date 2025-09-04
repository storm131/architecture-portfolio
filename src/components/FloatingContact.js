// src/components/FloatingContact.js
import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./FloatingContact.css";

const FloatingContact = () => {
  return (
    <div className="floating-contact">
      {/* Phone */}
      <a href="tel:+2348012345678" className="contact-item">
        <FaPhoneAlt className="contact-icon" />
        <span>+234 801 234 5678</span>
      </a>

      {/* Email */}
      <a
        href="mailto:ArchDesign@gmail.com"
        className="contact-item"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaEnvelope className="contact-icon" />
        <span>ArchDesign@gmail.com</span>
      </a>
    </div>
  );
};

export default FloatingContact;
