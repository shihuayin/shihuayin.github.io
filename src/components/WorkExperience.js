import React from "react";

const duties = [
  "Developed and maintained the front end of a multi-tenant cybersecurity SaaS platform with React and JavaScript, building reusable shared components to deliver consistent product pages.",
  "Built RESTful APIs with Python and FastAPI, handling cross-service communication within a microservices architecture.",
  "Delivered core full-stack features, including Asset Manager, template management, first-login onboarding and PDF report generation.",
  "Implemented encrypted storage and retrieval of penetration-test credentials through a dedicated secrets service.",
  "Collaborated with product managers, designers and engineers to take features from design through implementation to delivery.",
];

const cvHref = `${process.env.PUBLIC_URL}/SHIHUAYIN_CV.pdf`;

const WorkExperience = () => {
  return (
    <section
      aria-labelledby="work-experience-heading"
      className="sec exp"
      id="experience"
    >
      <div className="g">
        <div className="side">
          <span className="label mono">Career</span>
          <h2 id="work-experience-heading">
            Work
            <br />
            Experience
          </h2>
        </div>
        <div className="main">
          <div className="exp-head">
            <div>
              <h3>Software Developer</h3>
              <span className="co">CybaVerse</span>
            </div>
            <p className="date mono">
              <time dateTime="2025-07">July 2025</time>
              <br />
              – <time dateTime="2026-11">November 2026</time>
            </p>
          </div>
          <ul className="rows">
            {duties.map((duty, index) => (
              <li key={duty} data-n={String(index + 1).padStart(2, "0")}>
                {duty}
              </li>
            ))}
          </ul>
          <div className="cvbar">
            <a className="btn btn--fill" href={cvHref} download="SHIHUAYIN_CV.pdf">
              Download CV ↓
            </a>
            <span className="mono">PDF · SHIHUAYIN_CV.pdf</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
