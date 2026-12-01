import React from "react";
import WorkExperience from "./WorkExperience";

const Profile = () => {
  return (
    <section className="bg-gray-900 text-gray-100 rounded-3xl shadow-2xl p-6 sm:p-10 mx-auto mt-12 w-11/12 max-w-4xl relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-500 to-pink-600 rounded-full blur-3xl opacity-25 transform -translate-x-1/3 -translate-y-1/3 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-56 h-56 bg-gradient-to-tl from-blue-500 to-indigo-600 rounded-full blur-3xl opacity-25 transform translate-x-1/4 translate-y-1/4 animate-pulse"></div>

      {/* Avatar Section */}
      <div className="flex flex-col items-center relative z-10">
        <div className="relative group">
          {/* Animated Outer Ring */}
          <div className="absolute -inset-3 rounded-full border-2 border-indigo-500 transition-transform duration-300 ease-in-out group-hover:scale-110"></div>
          <img
            src="/me.jpg"
            alt="Avatar"
            className="relative rounded-full w-36 h-36 border-4 border-indigo-500 shadow-lg object-cover"
          />
        </div>
        <h2 className="text-4xl font-extrabold mt-6 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent transition duration-300 hover:from-pink-500 hover:to-yellow-500">
          SHIHUA YIN
        </h2>
        <p className="text-sm text-gray-400 mt-3">
          London | shihuaok@gmail.com | +44 07880 809 267
        </p>
      </div>

      {/* About Section */}
      <div className="mt-10 text-center relative z-10">
        <section aria-labelledby="about-me-heading" className="text-left">
          <h2 id="about-me-heading" className="text-2xl font-semibold text-indigo-400 border-b border-gray-700 pb-3 mb-4">
            About Me
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Full-stack Software Developer with around 1.5 years of commercial
            experience developing a multi-tenant cybersecurity SaaS platform. My work
            spans responsive interfaces and reusable components with React and
            JavaScript, RESTful APIs with Python and FastAPI, and service integration
            within a microservices architecture. I collaborate with product managers,
            designers and engineers to deliver features from design and development
            through testing to release, including asset management, onboarding and
            PDF reporting, with a focus on code quality and consistent user experiences.
          </p>
        </section>

        <WorkExperience />

        <div className="flex justify-center mt-10 relative z-10">
          <a
            href={`${process.env.PUBLIC_URL}/SHIHUAYIN_CV.pdf`}
            download="SHIHUAYIN_CV.pdf"
            className="inline-flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-6 rounded-full shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
          >
            Download CV
          </a>
        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-10">
          {/* Programming Languages - Full Width */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-2 transition duration-300 col-span-1 sm:col-span-2">
            <h4 className="text-xl font-bold text-indigo-400 mb-4">
              Programming Languages
            </h4>
            <div className="flex flex-col items-center space-y-2">
              <span className="text-gray-300">
                JavaScript, Python, HTML5, CSS3
              </span>
            </div>
          </div>

          {/* Frontend Development */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h4 className="text-xl font-bold text-indigo-400 mb-2">
              Frontend Development
            </h4>
            <p className="text-gray-300">
              React, React Router, Context API, React Native, Recharts, Tailwind CSS, Reusable UI Components, Figma-to-Code
            </p>
          </div>

          {/* Backend Development */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h4 className="text-xl font-bold text-indigo-400 mb-2">
              Backend Development
            </h4>
            <p className="text-gray-300">Python, FastAPI, Pydantic, Node.js, Express.js, RESTful APIs</p>
          </div>

          {/* Databases */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h4 className="text-xl font-bold text-indigo-400 mb-2">
              Databases
            </h4>
            <p className="text-gray-300">MySQL, MongoDB, Firebase</p>
          </div>

          {/* Development & Deployment */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-2 transition duration-300">
            <h4 className="text-xl font-bold text-indigo-400 mb-2">
              Development & Deployment
            </h4>
            <p className="text-gray-300">
              Git, GitHub, Vite, Amazon S3, Docker, Nginx, GitHub Actions
            </p>
          </div>




        </div>
      </div>


    </section>
  );
};

export default Profile;
