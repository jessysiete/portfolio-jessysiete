import "./ChangelogPage.css";
import ChangelogFilters from "../../components/ChangelogFilters/ChangelogFilters";
import ChangelogEntry from "../../components/ChangelogEntry/ChangelogEntry";
import changelog from "../../data/changelog.json";

// Entries rendered newest-first (JS7-501).
const ENTRIES = [...changelog].sort((a, b) => new Date(b.date) - new Date(a.date));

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
          A running log of what's shipped across versions of this site — from v1
          to the v3 overhaul in progress.
          <br />
          🛠️
        </p>

        <section className="changelog-grid">
          {ENTRIES.map((entry) => (
            <ChangelogEntry key={entry.id} entry={entry} />
          ))}
        </section>
      </div>
    </section>
  );
}
