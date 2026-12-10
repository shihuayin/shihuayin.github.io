import React from "react";

const Header = () => (
  <header className="g">
    <span className="id mono">Shihua Yin / Full-stack</span>
    <nav className="mono" aria-label="Primary">
      <a href="#work"><b>W</b>Work</a>
      <a href="#about"><b>A</b>About</a>
      <a href="#experience"><b>E</b>Experience</a>
      <a href="#contact"><b>C</b>Contact</a>
    </nav>
    <a className="contact-m mono" href="#contact">Contact ↗</a>
  </header>
);

export default Header;
