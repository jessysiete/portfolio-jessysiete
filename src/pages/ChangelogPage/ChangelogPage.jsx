import "./ChangelogPage.css";
import ChangelogFilters from "../../components/ChangelogFilters/ChangelogFilters";
import Project1Card from "../../components/ProjectCard/Project1/Project1";
import Project2Card from "../../components/ProjectCard/Project2/Project2";
import Project4Card from "../../components/ProjectCard/Project4/Project4";

export default function ChangelogPage() {
  return (
    <section id="changelog" className="changelog-page-section">
      <div className="changelog-page">
        <header className="ChangelogHeader">
          <h1 className="Heading--2">
            <span>Changelog</span>
          </h1>

          <div className="SocialLinks">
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
          </div>
        </header>

        {/* Filters */}
        <ChangelogFilters
          onChange={(filters) => {
            // Next: connect this to your changelog items (type/tags/operator)
            // console.log(filters);
          }}
        />


{/* 	
	1. Decide my data contract for changelog items (even if it’s a local JSON file first), e.g.:
2.	In ChangelogPage.jsx, keep the filters in state and filter the items list:

	•	type filter (all vs specific)
	•	tags filter (operator === "or" = any tag matches, and = all tags match)

	3.	Once that works locally, you can optionally fetch from an RSS or GitHub API later, but the UI won’t need to change.

⸻
 */}


{/* end of filters */}


        <p className="changelog-about">
          Another thing I built for fun and learning.
          <br />
          👩🏼‍🍳
        </p>

        <section className="changelog-grid">
          <div className="one">
            <Project1Card />
          </div>
          <div className="two">
            <Project2Card />
          </div>
          <div className="four">
            <Project4Card />
          </div>
        </section>
      </div>
    </section>
  );
}