import "./ProjectsPage.css";
import Case1Card from "../../components/CaseStudyCard/Case1/Case1Card";
import Case2Card from "../../components/CaseStudyCard/Case2/Case2Card";
import Case3Card from "../../components/CaseStudyCard/Case3/Case3Card";

export default function ProjectsPage() {
  return (
    <>
      <section id="projects">
        <br />
        <br />
        <div className="projects-page">
        <header className="ProjectsHeader">
          <h1 className="Heading--2">
            <span>Case Studies</span>
          </h1>
          {/* <div className="SocialLinks">
            <a
              href="https://v1.jessysiete.com/"
              className="LinkMono LinkMono--muted LinkUnderline"
              target="_blank"
              rel="noreferrer"
            > Version 1 -
            </a>
            <a
              href="https://v2.jessysiete.com/"
              className="LinkMono LinkMono--muted LinkUnderline"
              target="_blank"
              rel="noreferrer"
            > - Version 2 -
            </a>
          </div> */}
        </header>
          <p className="projects-about">
            My Technical Product background, Product Operations experience, and love of Human-Centered design all come together in these case studies. Each one is a deep dive into a project I’ve worked on, sharing the process, challenges, and outcomes. <br />
            👩🏼‍💻✨
          </p>
          <section className="projects-grid">
            <div className="one">
              <Case1Card />
            </div>
            <div className="two">
                <Case2Card />
            </div>
            <div className="three">
                <Case3Card />
            </div>
          </section>
        </div>
        <br />
        <br />
        <br />
      </section>
    </>
  );
}
