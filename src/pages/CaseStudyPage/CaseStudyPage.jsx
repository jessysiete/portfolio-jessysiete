import { Link } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import { CASE_STUDY_DETAILS } from "../../data/caseStudies";
import "./CaseStudyPage.css";

/**
 * Data-driven case-study detail page (JS7-104).
 * One component renders any case study by slug, from src/data/caseStudies.js.
 */
export default function CaseStudyPage({ slug }) {
  const study = CASE_STUDY_DETAILS[slug];

  // Defensive: an unknown slug shouldn't hard-crash the app.
  if (!study) {
    return (
      <section className="case-study-page case-study-missing">
        <Breadcrumb />
        <h1>Case study not found</h1>
        <p>
          This case study doesn't exist (yet). <Link to="/">Back to home</Link>.
        </p>
      </section>
    );
  }

  const { title, subtitle, lede, tags = [], metrics = [], sections = [], note } = study;

  return (
    <article className="case-study-page">
      <Breadcrumb />

      <header className="case-study-header">
        {subtitle && <p className="case-study-eyebrow">{subtitle}</p>}
        <h1 className="case-study-title">{title}</h1>
        {lede && <p className="case-study-lede">{lede}</p>}
        {tags.length > 0 && (
          <ul className="case-study-tags" aria-label="Skills and tools">
            {tags.map((tag) => (
              <li key={tag} className="case-study-tag">{tag}</li>
            ))}
          </ul>
        )}
      </header>

      {metrics.length > 0 && (
        <section className="case-study-metrics" aria-label="Key outcomes">
          {metrics.map((m) => (
            <div key={m.label} className="case-study-metric">
              <span className="case-study-metric-value">{m.value}</span>
              <span className="case-study-metric-label">{m.label}</span>
            </div>
          ))}
        </section>
      )}

      <div className="case-study-body">
        {sections.map((section) => (
          <section key={section.heading} className="case-study-section">
            <h2 className="case-study-section-heading">{section.heading}</h2>
            {section.body.map((para, i) => (
              <p key={i} className="case-study-section-text">{para}</p>
            ))}
          </section>
        ))}
      </div>

      {note && <p className="case-study-note">{note}</p>}

      <nav className="case-study-footer-nav" aria-label="Case study navigation">
        <Link to="/#case-studies" className="case-study-back">← All case studies</Link>
      </nav>
    </article>
  );
}
