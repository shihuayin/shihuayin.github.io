import "./Projects.css";
import RN1 from "../assets/RN1.png";
import RN2 from "../assets/RN2.png";
import RN3 from "../assets/RN3.png";
import RN4 from "../assets/RN4.png";
import poster from "../assets/poster.pdf";

const Projects = () => {
  const projects = [
    {
      category: "Personal projects",
      items: [
        {
          title: "Violet Expense",
          kicker: "01 — Web",
          subtitle: "Expense approval workflow",
          tech: ["React", "FastAPI", "MongoDB", "Docker", "AWS"],
          description:
            "Submit expenses and follow manager approval, finance review and payment status;Role-based access for employees, managers and administrators;Try the full workflow without signing up, with isolated demo data and role switching;Built with React, FastAPI and MongoDB, deployed on AWS using Docker",
          link: "https://expense.shihuayin.dev/",
          stack: [
            { k: "UI", v: "React" },
            { k: "API", v: "FastAPI", tone: "sv" },
            { k: "DATA", v: "MongoDB" },
            { k: "SHIP", v: "Docker · AWS" },
          ],
        },
        {
          title: "Atlas",
          kicker: "02 — Geospatial",
          subtitle: "Bristol Infrastructure Explorer",
          tech: ["React", "Leaflet", "FastAPI", "PostGIS", "GeoPandas"],
          description:
            "Explore 253 OpenStreetMap features representing schools, hospitals and rail stations in the Bristol area;Run radius and polygon queries on the interactive map using PostGIS spatial indexes;Import and export point data in WGS 84, British National Grid or Web Mercator;Deployed on Vercel with Neon PostGIS",
          link: "https://atlas-vercel-upload-eight.vercel.app/",
          stack: [
            { k: "UI", v: "React · Leaflet" },
            { k: "API", v: "FastAPI", tone: "sv" },
            { k: "DATA", v: "PostGIS · GeoPandas" },
            { k: "SHIP", v: "Vercel · Neon" },
          ],
        },
        {
          title: "Financial Management Tool",
          kicker: "03 — Web",
          subtitle: "Records, filters and charts",
          tech: ["React", "Firebase", "Recharts"],
          description:
            "Create, edit and delete financial records with descriptions, amounts, types and dates;Filter transactions by description, category and date range;Explore financial metrics and category breakdowns with interactive pie and line charts;Store records in Firebase Firestore with real-time updates",
          link: "https://personal-finance-app-amber.vercel.app/",
          stack: [
            { k: "UI", v: "React · Recharts" },
            { k: "API", v: "— direct to Firestore", tone: "off" },
            { k: "DATA", v: "Firebase Firestore" },
            { k: "SHIP", v: "Vercel" },
          ],
        },
        {
          title: "Stock Data Dashboard",
          kicker: "04 — Web",
          subtitle: "Prices, ratings and sentiment",
          tech: ["Python", "FastAPI", "React"],
          description:
            "Explore historical stock prices and analyst ratings in one dashboard;View related news and word clouds to explore market sentiment;Compare closing-price trends through interactive Recharts line charts;React views connect to Python and FastAPI services using yfinance and NewsAPI",
          link: "https://stock-two-alpha.vercel.app/",
          stack: [
            { k: "UI", v: "React · Recharts" },
            { k: "API", v: "Python · FastAPI", tone: "sv" },
            { k: "DATA", v: "yfinance · NewsAPI" },
            { k: "SHIP", v: "Vercel" },
          ],
        },
      ],
    },
    {
      category: "Mobile application project",
      items: [
        {
          title: "TravelMate",
          kicker: "05 — Mobile",
          subtitle: "Trips, expenses, packing lists and photos",
          tech: ["React Native", "Expo", "Firebase", "JavaScript (ES6+)"],
          description:
            "Manage trips: expenses, packing lists, photos;Secure auth via Firebase;Modular navigation stacks for easy maintenance",
          link: "#",
          video:
            "https://drive.google.com/file/d/1xtxHF7GIjDutTS-WNYSdjXf2DQK25Lbt/view?usp=sharing",
          images: [RN1, RN2, RN3, RN4],
          imageAlts: [
            "TravelMate — Photo Manager",
            "TravelMate — Expense Tracker",
            "TravelMate — Packing List",
            "TravelMate — Trip overview",
          ],
          poster: poster,
        },
      ],
    },
    {
      category: "Python projects",
      items: [
        {
          title: "Handwritten Digit Recognition",
          kicker: "06 — Python",
          tech: ["Python", "TensorFlow", "Keras", "Tkinter", "PIL"],
          description:
            "A Tkinter-based GUI lets users draw digits and shows classification probabilities from a pretrained CNN optimized with RMSprop;Users can correct any misclassifications, feeding those samples back into an on-the-fly retraining loop—achieving over 99% accuracy within 10 epochs.",
          link: "#",
        },
        {
          title: "TED Persuasive Adjective Explorer",
          kicker: "07 — Python",
          tech: ["Python", "requests", "BeautifulSoup", "SpaCy", "VADER"],
          description:
            "Scrape and store subtitles from the decade’s most popular TED talks, then applies SpaCy and VADER to extract and score persuasive adjectives;Generates word clouds and sentiment-trend charts to compare high-impact adjective usage across different talk topics",
          link: "#",
        },
      ],
    },
  ];

  return (
    <section className="sec work" id="work">
      <div className="wh g">
        <div className="kicker">
          <span className="label mono">Work</span>
        </div>
        <h2>
          Work, drawn as <span>systems.</span>
        </h2>
        <p>
          Every project is a stack. Each sheet shows which layers it touches — interface, service, data, ship — and what each one is built with.
        </p>
      </div>

      {projects.map((group) => (
        <ProjectGroup key={group.category} group={group} />
      ))}
    </section>
  );
};

const linesOf = (description) =>
  description.split(";").map((line) => line.trim()).filter(Boolean);

const hostOf = (link) => {
  try {
    return new URL(link).host;
  } catch (error) {
    return "";
  }
};

const Rows = ({ items }) => (
  <ul className="rows">
    {items.map((line, index) => (
      <li key={line} data-n={String(index + 1).padStart(2, "0")}>
        {line}
      </li>
    ))}
  </ul>
);

const ProjectGroup = ({ group }) => {
  const count = String(group.items.length).padStart(2, "0");
  const isWeb = group.items.every((item) => item.stack);
  const isMobile = group.items.some((item) => item.images);
  const gap = !isWeb;

  return (
    <>
      <div className={`grp mono${gap ? " grp-gap" : ""}`}>
        <span>{group.category}</span>
        <span>{count}</span>
      </div>
      {isWeb && group.items.map((project) => (
        <SpecCard key={project.title} project={project} />
      ))}
      {isMobile && group.items.map((project) => (
        <TravelMate key={project.title} project={project} />
      ))}
      {!isWeb && !isMobile && (
        <div className="py g">
          {group.items.map((project) => (
            <PythonCard key={project.title} project={project} />
          ))}
        </div>
      )}
    </>
  );
};

const SpecCard = ({ project }) => (
  <article className="spec g">
    <div className="meta">
      <span className="no mono">{project.kicker}</span>
      <h3>{project.title}</h3>
      <p className="sub">{project.subtitle}</p>
      <div className="go-wrap">
        <a
          className="btn btn--ghost"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open project: ${project.title}`}
        >
          Open project ↗
        </a>
        <span className="url">{hostOf(project.link)}</span>
      </div>
    </div>
    <div className="what">
      <span className="mono">What it does</span>
      <Rows items={linesOf(project.description)} />
    </div>
    <div className="stack">
      <span className="mono">Stack</span>
      {project.stack.map((layer) => (
        <div key={layer.k} className={`ly${layer.tone ? ` ${layer.tone}` : ""}`}>
          <span className="k">{layer.k}</span>
          <span className="v">{layer.v}</span>
        </div>
      ))}
    </div>
  </article>
);

const TravelMate = ({ project }) => (
  <article className="app g" id="travelmate">
    <div className="meta">
      <span className="no mono">{project.kicker}</span>
      <h3>{project.title}</h3>
      <p className="sub">{project.subtitle}</p>
      <Rows items={linesOf(project.description)} />
      <div className="chips">
        {project.tech.map((tag) => (
          <span key={tag} className="chip">{tag}</span>
        ))}
      </div>
      <div className="btns">
        {project.video && (
          <a
            href={project.video}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--fill"
          >
            {/* <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M4 4v12l12-6L4 4z" />
            </svg> */}
            Watch video ↗
          </a>
        )}
        {project.poster && (
          <a
            href={project.poster}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
          >
            View poster ↗
          </a>
        )}
      </div>
    </div>
    <div className="stage">
      <span className="tag mono">React Native · Expo</span>
      <span className="tag r mono">4 screens</span>
      <div className="phones">
        {project.images.map((src, index) => (
          <div className="phone" key={project.imageAlts[index]}>
            <img src={src} alt={project.imageAlts[index]} />
          </div>
        ))}
      </div>
    </div>
  </article>
);

const PythonCard = ({ project }) => (
  <article className="pyc">
    <span className="no mono">{project.kicker}</span>
    <h3>{project.title}</h3>
    <div className="chips">
      {project.tech.map((tag) => (
        <span key={tag} className="chip">{tag}</span>
      ))}
    </div>
    <Rows items={linesOf(project.description)} />
  </article>
);

export default Projects;
