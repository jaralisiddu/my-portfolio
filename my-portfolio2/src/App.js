import React from "react";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <h1>Siddaroodh N J</h1>
      <p>Frontend Developer | React Enthusiast</p>
    </header>
  );
}

function Project({ title, description, link }) {
  return (
    <div className="project">
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={link} target="_blank" rel="noreferrer">
        View Project
      </a>
    </div>
  );
}

function Portfolio() {
  const projects = [
    {
      title: "React Dashboard",
      description: "A dashboard built using React and hooks.",
      link: "#",
    },
    {
      title: "Job Form App",
      description: "A React form with validation and submission handling.",
      link: "#",
    },
    {
      title: "Product Card",
      description: "A simple product card component with styling.",
      link: "#",
    },
  ];

  return (
    <div className="portfolio">
      <h2>My Projects</h2>
      <div className="project-list">
        {projects.map((p, i) => (
          <Project key={i} {...p} />
        ))}
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="contact">
      <h2>Contact Me</h2>
      <p>Email: Sid@example.com</p>
      <p>LinkedIn: <a href="https://linkedin.com/in/siddu">linkedin.com/in/siddu</a></p>
    </div>
  );
}

export default function App() {
  return (
    <div className="container">
      <Header />
      <Portfolio />
      <Contact />
    </div>
  );
}
