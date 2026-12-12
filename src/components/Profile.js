import React from "react";
import WorkExperience from "./WorkExperience";

const skills = [
  [
    "Frontend",
    "JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, HTML5, CSS3, Vite"
  ],
  [
    "3D & Visualisation",
    "Three.js, React Three Fiber, WebGL, GLSL, Leaflet, Recharts"
  ],
  [
    "Backend & Databases",
    "Python, FastAPI, Pydantic, RESTful APIs, Microservices, MongoDB, PostgreSQL, SQL"
  ],
  [
    "Cloud, DevOps & AI",
    "AWS (S3, Lightsail), Docker, Git, GitHub Actions (CI/CD), Nginx, LLM / OpenAI API Integration"
  ]
];

const Profile = () => (
  <section className="profile-section">
    <div className="profile-hero">
      <div>
        <p className="eyebrow">London · Full-stack Software Developer</p>
        <h1>Shihua Yin<span>.</span></h1>
        <div className="profile-contact">
          <a href="mailto:shihuaok@gmail.com">shihuaok@gmail.com</a>
          <span>+44 07880 809 267</span>
        </div>
      </div>
      <img src="/me.jpg" alt="Shihua Yin's avatar" className="profile-avatar" />
    </div>
    <section aria-labelledby="about-me-heading" className="resume-section">
      <h2 id="about-me-heading" className="section-heading">About Me</h2>
      <p className="about-copy">Full-stack Software Developer with commercial experience building
            multi-tenant SaaS applications in the cybersecurity sector. Experienced
            in developing responsive user interfaces with React and JavaScript,
            designing RESTful APIs with Python and FastAPI, and integrating services
            within a microservices architecture. I work closely with product,
            design and engineering teams throughout the software development
            lifecycle, with a focus on maintainable code, reliable functionality
            and a consistent user experience.</p>
    </section>
    <WorkExperience />
    <div className="cv-action">
      <a href="mailto:shihuaok@gmail.com" className="primary-button">
        Contact Me <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div className="skills-grid">
      {skills.map(([title, description]) => (
        <div key={title} className="skill-item">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Profile;
