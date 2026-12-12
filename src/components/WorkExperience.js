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
              Full Stack Software Developer
            </h3>
            <p className="experience-company">CybaVerse</p>
          </div>
          <p className="experience-date sm:text-right">
            <span className="block">Portsmouth, UK</span>
            <time dateTime="2025-07">Jul 2025</time>
            {" – "}
            <time dateTime="2026-11">Nov 2026</time>
          </p>
        </div>
        <ul className="experience-details">
          <li>
            Developed and iterated full-stack features for a microservices SaaS
            platform in an agile environment, translating product designs into
            responsive interfaces and owning feature delivery.
          </li>
          <li>
            Built reusable React and JavaScript UI components—including data
            tables, a rich text editor, and interactive charts—maintaining design
            and interaction consistency across the platform.
          </li>
          <li>
            Designed and maintained backend RESTful APIs and services with Python,
            FastAPI, Pydantic, and MongoDB, supporting frontend-backend integration
            and third-party LLM API integration.
          </li>
          <li>
            Collaborated closely with product designers, platform engineers, and
            tech leads using Git, code reviews, and technical documentation.
          </li>
        </ul>
      </article>
    </section>
  );
};

export default WorkExperience;
