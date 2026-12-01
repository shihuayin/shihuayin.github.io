import React from "react";

const WorkExperience = () => {
  return (
    <section
      aria-labelledby="work-experience-heading"
      className="resume-section experience-section"
    >
      <h2
        id="work-experience-heading"
        className="section-heading"
      >
        Work Experience
      </h2>
      <article className="experience-card">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6">
          <div>
            <h3 className="experience-role">
              Software Developer
            </h3>
            <p className="experience-company">CybaVerse</p>
          </div>
          <p className="experience-date">
            <time dateTime="2025-07">July 2025</time>
            {" – "}
            <time dateTime="2026-11">November 2026</time>
          </p>
        </div>
        <ul className="experience-details">
          <li>
            Developed and maintained the front end of a multi-tenant cybersecurity
            SaaS platform with React and JavaScript, building reusable shared
            components to deliver consistent product pages.
          </li>
          <li>
            Built RESTful APIs with Python and FastAPI, handling cross-service
            communication within a microservices architecture.
          </li>
          <li>
            Delivered core full-stack features, including Asset Manager, template
            management, first-login onboarding and PDF report generation.
          </li>
          <li>
            Implemented encrypted storage and retrieval of penetration-test
            credentials through a dedicated secrets service.
          </li>
          <li>
            Collaborated with product managers, designers and engineers to take
            features from design through implementation to delivery.
          </li>
        </ul>
      </article>
    </section>
  );
};

export default WorkExperience;
