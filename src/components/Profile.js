import React from "react";

const publicUrl = process.env.PUBLIC_URL;

export function HeroIntro() {
  return (
    <>
      <div className="hero-main g">
        <div className="hero-left">
          <span className="mono">Full-stack Software Developer — London</span>
          <h1>
            Shihua
            <br />
            Yin
          </h1>
          <p className="lede">
            From interface to infrastructure — React front ends, Python &amp; FastAPI services, the data underneath and the deploy on top.
          </p>
          <div className="ctas">
            <a className="btn btn--fill" href="#work">See the work ↓</a>
            <a className="btn btn--mail" href="mailto:shihuaok@gmail.com">shihuaok@gmail.com ↗</a>
          </div>
        </div>
        <div className="hero-right">
          <StackDiagram />
        </div>
      </div>
      <div className="strip g">
        <div><span className="mono">Recently</span>Software Developer, CybaVerse · 2025–26</div>
        <div><span className="mono">Education</span>BSc Computer Science, Goldsmiths</div>
        <div><span className="mono">Work</span>7 projects — web, mobile, Python</div>
        <div><span className="mono">Focus</span>Multi-tenant SaaS, REST APIs, microservices</div>
      </div>
    </>
  );
}

function StackDiagram() {
  return (
    <svg viewBox="0 0 520 560" role="img" aria-label="Stack diagram">
      <g className="dg" transform="translate(.5 .5)">
        <rect className="bx" x="40" y="20" width="440" height="92" />
        <rect className="bx sv" x="40" y="166" width="440" height="92" />
        <rect className="bx" x="40" y="312" width="440" height="92" />
        <rect className="bx" x="40" y="458" width="440" height="92" />
        <line className="cn" x1="260" y1="112" x2="260" y2="166" />
        <line className="cn" x1="260" y1="258" x2="260" y2="312" />
        <line className="cn" x1="260" y1="404" x2="260" y2="458" />
      </g>
      <g className="ld" transform="translate(.5 .5)">
        <line x1="480" y1="66" x2="556" y2="66" />
        <path d="M549 66h13M555 60v13" />
        <g className="l">
          <line x1="-32" y1="66" x2="40" y2="66" />
          <path d="M-38 66h13M-32 60v13" />
        </g>
        <line className="a" x1="480" y1="212" x2="556" y2="212" />
        <path className="a" d="M549 212h13M555 206v13" />
        <g className="l">
          <line className="a" x1="-32" y1="212" x2="40" y2="212" />
          <path className="a" d="M-38 212h13M-32 206v13" />
        </g>
        <line x1="480" y1="358" x2="556" y2="358" />
        <path d="M549 358h13M555 352v13" />
        <g className="l">
          <line x1="-32" y1="358" x2="40" y2="358" />
          <path d="M-38 358h13M-32 352v13" />
        </g>
        <line x1="480" y1="504" x2="556" y2="504" />
        <path d="M549 504h13M555 498v13" />
        <g className="l">
          <line x1="-32" y1="504" x2="40" y2="504" />
          <path d="M-38 504h13M-32 498v13" />
        </g>
      </g>
      <g className="tkp" transform="translate(.5 .5)">
        <path className="tk" d="M40 29V20H49M471 20H480V29M480 103V112H471M49 112H40V103" />
        <path className="tk a" d="M40 175V166H49M471 166H480V175M480 249V258H471M49 258H40V249" />
        <path className="tk" d="M40 321V312H49M471 312H480V321M480 395V404H471M49 404H40V395" />
        <path className="tk" d="M40 467V458H49M471 458H480V467M480 541V550H471M49 550H40V541" />
      </g>
      <text className="dl" x="60" y="52">01 / INTERFACE</text>
      <text className="dv" x="60" y="86">React · React Native · Tailwind</text>
      <text className="dl" x="60" y="198" style={{ fill: "var(--acc)" }}>02 / SERVICE</text>
      <circle cx="456" cy="194" r="3" fill="var(--acc)" />
      <text className="dv" x="60" y="232">Python · FastAPI · Node.js</text>
      <text className="dl" x="60" y="344">03 / DATA</text>
      <text className="dv" x="60" y="378">MongoDB · MySQL · Firebase</text>
      <text className="dl" x="60" y="490">04 / SHIP</text>
      <text className="dv" x="60" y="524">Docker · AWS · GitHub Actions</text>
      <circle cx="260.5" cy="139.5" r="5" fill="var(--acc)" />
      <text x="276" y="143" fontSize="10.5" letterSpacing=".6" fill="var(--mute)">GET /work → 200 OK</text>
    </svg>
  );
}

const Profile = () => (
  <section aria-labelledby="about-me-heading" className="sec about" id="about">
    <div className="g">
      <div className="side">
        <span className="label mono">Profile</span>
        <h2 id="about-me-heading">
          About
          <br />
          me
        </h2>
        <div className="portrait">
          <img src={`${publicUrl}/me.jpg`} alt="Shihua Yin's avatar" />
        </div>
      </div>
      <div className="main">
        <p className="statement">
          <em>Full-stack Software Developer</em> with commercial experience building <em>multi-tenant SaaS applications in the cybersecurity sector</em>. Experienced in developing responsive user interfaces with <em>React and JavaScript</em>, designing RESTful APIs with <em>Python and FastAPI</em>, and integrating services within a <em>microservices architecture</em>. I work closely with product, design and engineering teams throughout the software development lifecycle, with a focus on <em>maintainable code, reliable functionality and a consistent user experience</em>.
        </p>
      </div>
    </div>
  </section>
);

export default Profile;
