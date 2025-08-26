import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <img src="/assets/sam.jpg" alt="profile" className="profile-img" />
      <h1>Hi, I'm mo sameer</h1>
      <p>A Front-End Developer builds and maintains the user-facing parts of websites and applications using HTML, CSS, JavaScript, and modern frameworks. They focus on creating responsive, interactive, and visually appealing interfaces for a seamless user experience.</p>
      <a href="#projects" className="btn">View My Work</a>
    </section>
  );
}
