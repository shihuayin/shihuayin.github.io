import React from "react";
import Header from "./components/Header";
import Profile, { HeroIntro } from "./components/Profile";
import WorkExperience from "./components/WorkExperience";
import Projects from "./components/Projects";
import EducationAndSkills from "./components/EducationAndSkills";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="page ln ln2">
      <div className="rails" aria-hidden="true">
        <i className="rl" />
        <i className="rr" />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="glow glow--exp" aria-hidden="true" />
      <div className="glow glow--work" aria-hidden="true" />
      <div className="glow glow--end" aria-hidden="true" />

      <section className="hero" id="top">
        <Header />
        <HeroIntro />
      </section>

      <main>
        <Profile />
        <WorkExperience />
        <Projects />
        <EducationAndSkills />
        <Footer />
      </main>
    </div>
  );
}

export default App;
