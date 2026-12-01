import "./ProjectsPage.css";
import WorkCard from "../../components/WorkCard/WorkCard";
import { CASE_STUDIES } from "../../data/work";

export default function ProjectsPage() {
  return (
    <section id="case-studies">
      <div className="projects-page">
        <header className="ProjectsHeader">
          <h1 className="Heading--2">
            <span>Case Studies</span>
          </h1>
          <p className="section-kicker">Professional work from my product career</p>
        </header>
        <p className="projects-about">
          My Technical Product background, Product Operations experience, and
          love of Human-Centered design all come together in these case studies.
          Each one is a deep dive into a project I've worked on, sharing the
          process, challenges, and outcomes.
          <br />
          👩🏼‍💻✨
        </p>
        <section className="projects-grid">
          {CASE_STUDIES.map((item) => (
            <WorkCard key={item.id} {...item} />
          ))}
        </section>
      </div>
    </section>
  );
}
