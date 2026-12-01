import React from "react";
import Header from "./components/Header";
import Profile from "./components/Profile";
import EducationAndSkills from "./components/EducationAndSkills";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="portfolio">
      <Header />
      <main>
        <Profile />
        <Projects />
        <EducationAndSkills />
      </main>
      <footer className="site-footer">
        <p>© 2026 Shihua Yin. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
