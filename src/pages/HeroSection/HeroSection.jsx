import { useState } from "react";
import { Link } from "react-router-dom";
import "./HeroSection.css";

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    items: ["HTML5", "CSS3", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Frameworks",
    items: ["React", "NextJS", "NodeJS", "ExpressJS", "Vite"],
  },
  {
    label: "Styling",
    items: ["TailwindCSS", "Bootstrap"],
  },
  {
    label: "Data & APIs",
    items: ["GraphQL", "MongoDB"],
  },
  {
    label: "DevOps",
    items: ["Git", "Heroku", "Docker"],
  },
  {
    label: "Design",
    items: ["Figma"],
  },
  {
    label: "Product & Ops",
    items: ["Jira", "Confluence", "Asana", "Lattice", "Zendesk", "Salesforce", "Hubspot"],
  },
];

export default function HeroSection() {
  const [skillsOpen, setSkillsOpen] = useState(false);

  return (
    <section id="hero">
      <div className="hero-page">
        <div className="hero-intro">
          <h1 className="hero-name" title="Also goes by Jessy or Jess">
            Jessica Mendez
          </h1>
          <p className="hero-role">Technical Product × Full-Stack Developer</p>
          <p className="hero-bio">
            I build tools, systems, and experiences at the intersection of
            product thinking and engineering craft. My background in Product
            Operations and Human-Centered Design shapes how I approach every
            problem — from the user story to the deployment pipeline.
          </p>
          <div className="hero-ctas">
            <a href="#case-studies" className="hero-cta hero-cta--primary">
              Case Studies
            </a>
            <Link to="/about" className="hero-cta hero-cta--secondary">
              About
            </Link>
            <a
              href="/assets/Documents/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta hero-cta--secondary"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Collapsible skills */}
        <div className="hero-skills">
          <button
            className="hero-skills-toggle"
            onClick={() => setSkillsOpen((o) => !o)}
            aria-expanded={skillsOpen}
          >
            <span className={`hero-skills-arrow${skillsOpen ? " is-open" : ""}`}>
              &#9656;
            </span>
            Skills &amp; Tech Stack
          </button>

          {skillsOpen && (
            <div className="hero-skills-grid">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.label} className="hero-skill-group">
                  <h3 className="hero-skill-group-label">{cat.label}</h3>
                  <ul className="hero-skill-list">
                    {cat.items.map((item) => (
                      <li key={item} className="hero-skill-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
