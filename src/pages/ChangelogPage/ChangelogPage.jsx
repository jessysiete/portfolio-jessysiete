import "./ChangelogPage.css";
import ChangelogFilters from "../../components/ChangelogFilters/ChangelogFilters";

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
            >
              Version 1
            </a>
            <span className="LinkMono LinkMono--muted"> — </span>
            <a
              href="https://v2.jessysiete.com/"
              className="LinkMono LinkMono--muted LinkUnderline"
              target="_blank"
              rel="noreferrer"
            >
              Version 2
            </a>
          </div>
        </header>

        <ChangelogFilters
          onChange={(filters) => {
            // JS7-502: wire filters to changelog entries
          }}
        />

        <p className="changelog-about">
          Another thing I built for fun and learning.
          <br />
          👩🏼‍🍳
        </p>

        {/* JS7-501: Changelog entries will be rendered here from data */}
        <section className="changelog-grid">
          <p style={{ opacity: 0.5, fontFamily: "monospace", fontSize: "0.85rem" }}>
            Changelog entries coming soon — see V3_ROADMAP.md JS7-501
          </p>
        </section>
      </div>
    </section>
  );
}
