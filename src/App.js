import React from "react";
import Header from "./components/Header";
import Profile from "./components/Profile";
import WorkExperience from "./components/WorkExperience";
import EducationAndSkills from "./components/EducationAndSkills";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="bg-background text-text min-h-screen">
      <Header />
      <main>
        <Profile />
        <WorkExperience />
        <Projects />
        <EducationAndSkills />
      </main>
      <footer className="bg-card text-center py-4">
        <p>© 2026 Shihua Yin. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
