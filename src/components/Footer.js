import React from "react";

const cvHref = `${process.env.PUBLIC_URL}/SHIHUAYIN_CV.pdf`;

const Footer = () => (
  <section className="sec contact" id="contact">
    <div className="packet">
      <i aria-hidden="true" />
      <span className="mono">GET /contact → 200 OK</span>
    </div>
    <a className="mailbig" href="mailto:shihuaok@gmail.com">
      shihuaok@<span>gmail.com</span>
      <svg className="arr" viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M6 18 18 6M8 6h10v10" />
      </svg>
    </a>
    <div className="contact-row">
      <div className="l">
        <div>
          <span className="mono">Based in</span>
          London
        </div>
        <div>
          <span className="mono">Phone</span>
          +44 07880 809 267
        </div>
      </div>
      <a className="btn btn--fill" href={cvHref} download="SHIHUAYIN_CV.pdf">
        Download CV ↓
      </a>
    </div>
    <footer className="foot mono">
      <span>© 2026 Shihua Yin. All rights reserved.</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  </section>
);

export default Footer;
