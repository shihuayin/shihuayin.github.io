import React from "react";

const skills = [
  [
    "Programming Languages",
    "JavaScript, Python, HTML5, CSS3"
  ],
  [
    "Frontend Development",
    "React, React Router, Context API, React Native, Recharts, Tailwind CSS, Reusable UI Components, Figma-to-Code"
  ],
  [
    "Backend Development",
    "Python, FastAPI, Pydantic, Node.js, Express.js, RESTful APIs"
  ],
  [
    "Databases",
    "MySQL, MongoDB, Firebase"
  ],
  [
    "Development & Deployment",
    "Git, GitHub, Vite, Amazon S3, Docker, Nginx, GitHub Actions"
  ]
];

const modules = [
  "Web Development",
  "Databases and the Web",
  "Software Design and Development",
  "Object Oriented Programming",
  "Programming with Data",
  "Agile Software Projects",
  "Artificial Intelligence",
];

const EducationAndSkills = () => {
  return (
    <section className="sec edu" id="skills" aria-labelledby="education-heading">
      <div className="g">
        <div className="side">
          <span className="label mono">Background</span>
          <h2 id="education-heading">
            Education
            <br />
            &amp; Skills
          </h2>
        </div>
        <div className="main">
          <div className="edu-card">
            <div>
              <img
                className="logo"
                src={`${process.env.PUBLIC_URL}/Goldsmith.png`}
                alt="Goldsmiths University of London"
              />
              <h3>Goldsmiths, University of London</h3>
              <p className="deg">Computer Science | Bachelor</p>
              <span className="when mono">September 2022 – June 2025</span>
            </div>
            <div>
              <span className="mono m">Course modules</span>
              <div className="chips">
                {modules.map((name) => (
                  <span key={name} className="chip">{name}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="skills">
            {skills.map(([title, description]) => (
              <div key={title} className="sk">
                <span className="mono">{title}</span>
                <p>
                  {description.split(", ").map((item, index) => (
                    <React.Fragment key={item}>
                      {index > 0 && <i> · </i>}
                      <span>{item}</span>
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
          {/* <div>
        <h3 className="text-lg font-bold text-text mb-2">Technical Skills</h3>
        <ul className="list-disc list-inside text-text">
          <li>Programming Languages: JavaScript, Python</li>
          <li>Database: MySQL, MongoDB, Firebase</li>
          <li>
            Frameworks: React.js, Next.js, EJS, Node.js, Express.js, Tailwind
            CSS
          </li>
          <li>Tools & Platforms: GitHub, Notion</li>
        </ul>
      </div> */}
        </div>
      </div>
    </section>
  );
};

export default EducationAndSkills;
