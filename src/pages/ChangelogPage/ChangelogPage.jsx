import { useMemo, useState } from "react";
import "./ChangelogPage.css";
import ChangelogFilters from "../../components/ChangelogFilters/ChangelogFilters";
import ChangelogEntry from "../../components/ChangelogEntry/ChangelogEntry";
import changelog from "../../data/changelog.json";

// Entries rendered newest-first (JS7-501).
const ENTRIES = [...changelog].sort((a, b) => new Date(b.date) - new Date(a.date));

// Map the filter UI's type keys onto the entry `type` values.
const TYPE_MATCH = {
  "new-releases": "new-release",
  improvements: "improvement",
  fixes: "fix",
};

// Portfolio-relevant tag labels (JS7-502). The selectable tag set is derived
// from the entries themselves so every filter resolves to real results.
const TAG_LABELS = {
  frontend: "Frontend",
  backend: "Backend",
  design: "Design & Styling",
  routing: "Routing",
  navigation: "Navigation",
  content: "Content",
  devops: "DevOps",
  api: "API",
  accessibility: "Accessibility",
  performance: "Performance",
  security: "Security",
};

const AVAILABLE_TAGS = Array.from(new Set(ENTRIES.flatMap((e) => e.tags || [])))
  .sort()
  .map((value) => ({ value, label: TAG_LABELS[value] || value }));

const RSS_URL = "https://jessysiete.com/changelog.xml"; // generated in JS7-503
const FOLLOW_LINK = { href: "https://github.com/jessysiete", label: "GitHub ↗" };

function matchesType(entry, type) {
  if (!type || type === "all") return true;
  return entry.type === TYPE_MATCH[type];
}

function matchesTags(entry, tags, operator) {
  if (!tags || tags.length === 0) return true;
  const entryTags = entry.tags || [];
  return operator === "and"
    ? tags.every((t) => entryTags.includes(t))
    : tags.some((t) => entryTags.includes(t));
}

export default function ChangelogPage() {
  const [filters, setFilters] = useState({ type: "all", operator: "or", tags: [] });

  const visibleEntries = useMemo(
    () =>
      ENTRIES.filter(
        (entry) =>
          matchesType(entry, filters.type) &&
          matchesTags(entry, filters.tags, filters.operator)
      ),
    [filters]
  );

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
          tags={AVAILABLE_TAGS}
          rssUrl={RSS_URL}
          followLink={FOLLOW_LINK}
          onChange={setFilters}
        />

        <p className="changelog-about">
          A running log of what's shipped across versions of this site — from v1
          to the v3 overhaul in progress.
          <br />
          🛠️
        </p>

        <section className="changelog-grid">
          {visibleEntries.length > 0 ? (
            visibleEntries.map((entry) => (
              <ChangelogEntry key={entry.id} entry={entry} />
            ))
          ) : (
            <p className="changelog-empty" role="status">
              No entries match these filters.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
