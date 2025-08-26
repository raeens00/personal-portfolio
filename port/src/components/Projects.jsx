import React from "react";
import "./Projects.css";

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        <div className="project-card">
          <h3>Project One</h3>
          <p>A cool project built with React.</p>
        </div>
        <div className="project-card">
          <h3>Project Two</h3>
          <p>Another awesome app I created.</p>
        </div>
      </div>
    </section>
  );
}
