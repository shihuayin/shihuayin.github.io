import "./Projects.css";
import antinode from "../assets/antinode.png";
import RN1 from "../assets/RN1.png";
import RN2 from "../assets/RN2.png";
import RN3 from "../assets/RN3.png";
import RN4 from "../assets/RN4.png";
import poster from "../assets/poster.pdf";

const Projects = () => {
  const projects = [
    {
      category: "Personal Projects",
      items: [
        {
          title: "Violet Expense",
          tech: ["React", "FastAPI", "MongoDB", "Docker", "AWS"],
          description:
            "Submit expenses and follow manager approval, finance review and payment status;Role-based access for employees, managers and administrators;Try the full workflow without signing up, with isolated demo data and role switching;Built with React, FastAPI and MongoDB, deployed on AWS using Docker",
          link: "https://expense.shihuayin.dev/",
        },
        {
          title: "Atlas | Bristol Infrastructure Explorer",
          tech: ["React", "Leaflet", "FastAPI", "PostGIS", "GeoPandas"],
          description:
            "Explore 253 OpenStreetMap features representing schools, hospitals and rail stations in the Bristol area;Run radius and polygon queries on the interactive map using PostGIS spatial indexes;Import and export point data in WGS 84, British National Grid or Web Mercator;Deployed on Vercel with Neon PostGIS",
          link: "https://atlas-vercel-upload-eight.vercel.app/",
        },
        {
          title: "Financial Management Tool",
          tech: ["React", "Firebase", "Recharts"],
          description:
            "Create, edit and delete financial records with descriptions, amounts, types and dates;Filter transactions by description, category and date range;Explore financial metrics and category breakdowns with interactive pie and line charts;Store records in Firebase Firestore with real-time updates",
          link: "https://personal-finance-app-amber.vercel.app/",
        },
        {
          title: "Stock Data Dashboard",
          tech: ["Python", "FastAPI", "React"],
          description:
            "Explore historical stock prices and analyst ratings in one dashboard;View related news and word clouds to explore market sentiment;Compare closing-price trends through interactive Recharts line charts;React views connect to Python and FastAPI services using yfinance and NewsAPI",
          link: "https://stock-two-alpha.vercel.app/",
        },
      ],
    },
    {
      category: "Mobile Application Project",
      items: [
        {
          title: "TravelMate",
          tech: ["React Native", "Firebase", "Expo", "JavaScript (ES6+)"],
          description:
            "Manage trips: expenses, packing lists, photos;Secure auth via Firebase;Modular navigation stacks for easy maintenance",
          link: "#",
          video:
            "https://drive.google.com/file/d/1xtxHF7GIjDutTS-WNYSdjXf2DQK25Lbt/view?usp=sharing",
          images: [RN1, RN2, RN3, RN4],
          poster: poster,
        },
      ],
    },
    {
      category: "WebGL Project",
      items: [
        {
          title: "Antinode",
          tech: [
            "React",
            "TypeScript",
            "Three.js",
            "React Three Fiber",
            "GLSL",
            "Vite",
          ],
          description:
            "An interactive WebGL piece: click the floor to send waves;Where the waves interfere strongly enough, a hidden catenary chain net is revealed;A GPU wave-equation simulation in custom GLSL drives the reveal;Shareable prints and replay links, with adaptive quality for laptop GPUs",
          link: "https://antinode-sooty.vercel.app/",
          code: "https://github.com/shihuayin/antinode",
          images: [antinode],
        },
      ],
    },
    {
      category: "Python Projects",
      items: [
        {
          title: "Handwritten Digit Recognition",
          tech: ["Python", "TensorFlow", "Keras", "Tkinter", "PIL"],
          description:
            "A Tkinter-based GUI lets users draw digits and shows classification probabilities from a pretrained CNN optimized with RMSprop;Users can correct any misclassifications, feeding those samples back into an on-the-fly retraining loop—achieving over 99% accuracy within 10 epochs.",
          link: "#",
        },
        {
          title: "TED Persuasive Adjective Explorer",
          tech: ["Python", "requests", "BeautifulSoup", "SpaCy", "VADER"],
          description:
            "Scrape and store subtitles from the decade’s most popular TED talks, then applies SpaCy and VADER to extract and score persuasive adjectives;Generates word clouds and sentiment-trend charts to compare high-impact adjective usage across different talk topics",
          link: "#",
        },
      ],
    },
  ];

  return (
    <section className="projects-section">
      {projects.map((group) => {
        const singleColumn =
          group.category === "Mobile Application Project" ||
          group.category === "WebGL Project";

        return (
          <div key={group.category} className="mb-10">
            <h3 className="section-heading">{group.category}</h3>

            {group.category === "Personal Projects" ? (
              <div className="personal-projects-grid">
                {group.items.map((p) => (
                  <ProjectCard key={p.title} project={p} featured />
                ))}
              </div>
            ) : (
              <div
                className={
                  singleColumn
                    ? "grid grid-cols-1 gap-4"
                    : "grid grid-cols-1 sm:grid-cols-2 gap-4"
                }
              >
                {group.items.map((p) => (
                  <ProjectCard key={p.title} project={p} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
};

const ProjectCard = ({ project, featured = false }) => (
  <div className={`project-card ${featured ? "project-card--featured" : ""} flex h-full flex-col`}>
    <h4 className="project-card__title">
      <a
        href={project.link}
        target={project.link !== "#" ? "_blank" : "_self"}
        rel={project.link !== "#" ? "noopener noreferrer" : ""}
        className={project.link !== "#" ? "hover:underline" : ""}
      >
        {project.title}
      </a>
    </h4>
    <div className="project-card__tags mb-3 flex flex-wrap gap-2">
      {project.tech.map((t) => (
        <span
          key={t}
          className="tech-tag"
        >
          {t}
        </span>
      ))}
    </div>
    <ul className="project-card__description">
      {project.description.split(";").map((line, idx) => (
        <li key={idx}>{line.trim()}</li>
      ))}
    </ul>
    {project.images?.length === 1 && (
      <img
        src={project.images[0]}
        alt={`${project.title} preview`}
        className="rounded-lg shadow-md w-full object-cover mb-4"
      />
    )}
    {project.images?.length > 1 && (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        {project.images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${project.title} ${i + 1}`}
            className="rounded-lg shadow-md w-full object-cover"
          />
        ))}
      </div>
    )}
    {(project.video || project.poster) && (
      <div className="flex justify-center gap-4 mb-4">
        {project.video && (
          <a
            href={project.video}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-neutral-800 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition"
          >
            {/* <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M4 4v12l12-6L4 4z" />
            </svg> */}
            Watch Video
          </a>
        )}
        {project.poster && (
          <a
            href={project.poster}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-neutral-800 text-white px-4 py-2 rounded-lg hover:bg-neutral-700 transition"
          >
            View Poster
          </a>
        )}
      </div>
    )}
    {project.code ? (
      <div className="mt-auto self-start flex flex-wrap gap-2">
        {project.link !== "#" && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link inline-flex items-center"
          >
            <span>View Project</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        )}
        <a
          href={project.code}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__link inline-flex items-center"
        >
          <span>View Code</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </div>
    ) : (
      project.link !== "#" && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__link mt-auto self-start inline-flex items-center"
        >
          <span>View Project</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 ml-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      )
    )}
  </div>
);

export default Projects;
