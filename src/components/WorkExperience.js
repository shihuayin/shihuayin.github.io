import React from "react";

const WorkExperience = () => {
  return (
    <section
      aria-labelledby="work-experience-heading"
      className="bg-gray-900 text-gray-100 rounded-3xl shadow-2xl p-6 sm:p-10 mx-auto mt-12 w-11/12 max-w-4xl"
    >
      <h2
        id="work-experience-heading"
        className="text-3xl font-bold text-indigo-400 mb-6"
      >
        Work Experience
      </h2>
      <article className="bg-gray-800 p-6 rounded-2xl shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-100">
              Software Developer
            </h3>
            <p className="text-indigo-400 mt-1 font-medium">CybaVerse</p>
          </div>
          <p className="text-sm text-gray-400 sm:text-right sm:shrink-0">
            <time dateTime="2025-07">July 2025</time>
            {" – "}
            <time dateTime="2026-11">November 2026</time>
          </p>
        </div>
        <ul className="list-disc pl-5 mt-5 space-y-3 text-gray-300 leading-relaxed">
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
