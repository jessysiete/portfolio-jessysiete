import { useEffect, useMemo, useRef, useState } from "react";
import "./ChangelogFilters.css";

const DEFAULT_TYPE_FILTERS = [
  { key: "all", label: "All" },
  { key: "new-releases", label: "New Releases" },
  { key: "improvements", label: "Improvements" },
  { key: "fixes", label: "Fixes" },
];

// Portfolio-relevant defaults (JS7-502). Callers can override via the `tags`
// prop — ChangelogPage derives the set from the actual entries.
const DEFAULT_TAGS = [
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "design", label: "Design & Styling" },
  { value: "routing", label: "Routing" },
  { value: "navigation", label: "Navigation" },
  { value: "content", label: "Content" },
  { value: "devops", label: "DevOps" },
  { value: "api", label: "API" },
  { value: "accessibility", label: "Accessibility" },
  { value: "performance", label: "Performance" },
  { value: "security", label: "Security" },
];

/**
 * ChangelogFilters
 * Props:
 * - rssUrl: string (optional)
 * - typeFilters: [{key,label}] (optional)
 * - tags: [{value,label}] (optional)
 * - onChange: ({ type, operator, tags }) => void (optional)
 */
export default function ChangelogFilters({
  rssUrl = "https://jessysiete.com/changelog.xml",
  typeFilters = DEFAULT_TYPE_FILTERS,
  tags = DEFAULT_TAGS,
  followLink = { href: "https://github.com/jessysiete", label: "GitHub ↗" },
  onChange,
}) {
  const dialogRef = useRef(null);

  const [activeType, setActiveType] = useState("all");
  const [operator, setOperator] = useState("or"); // "or" (Any) | "and" (All)
  const [selectedTags, setSelectedTags] = useState([]); // array of tag values

  const selectedCount = selectedTags.length;

  const selectedTagObjects = useMemo(() => {
    const map = new Map(tags.map((t) => [t.value, t]));
    return selectedTags.map((v) => map.get(v)).filter(Boolean);
  }, [selectedTags, tags]);

  // Notify parent whenever filters change
  useEffect(() => {
    if (!onChange) return;
    onChange({ type: activeType, operator, tags: selectedTags });
  }, [activeType, operator, selectedTags, onChange]);

  const openDialog = () => {
    if (!dialogRef.current) return;
    dialogRef.current.showModal();
  };

  const closeDialog = () => {
    if (!dialogRef.current) return;
    dialogRef.current.close();
  };

  const toggleTag = (value) => {
    setSelectedTags((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const clearAll = () => {
    setSelectedTags([]);
    setActiveType("all");
    setOperator("or");
  };

  const removeTag = (value) => {
    setSelectedTags((prev) => prev.filter((v) => v !== value));
  };

  const copyRss = async () => {
    try {
      await navigator.clipboard.writeText(rssUrl);
      // optional: toast / UI feedback
    } catch (e) {
      // fallback: prompt if clipboard blocked
      window.prompt("Copy RSS URL:", rssUrl);
    }
  };

  return (
    <div className="ChangelogFiltersShell" style={{ marginBottom: "3rem" }}>
      {/* Top row: type filters + Filters button */}
      <div className="ChangelogFilters-wrap">
        <nav className="ChangelogFilters" aria-label="Changelog filters">
          <div className="ChangelogTypeFilters-wrap">
            <div className="ChangelogTypeFilters" role="group" aria-label="Type filters">
              {/* Scroll buttons are optional; here as “presentational” only */}
              <div className="ChangelogTypeFilters-scroll-button-wrap ChangelogTypeFilters-scroll-button-wrap--start">
                <button
                  type="button"
                  className="ChangelogTypeFilters-scroll-button"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <span>
                    <svg
                      width="16"
                      height="20"
                      viewBox="0 0 16 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M9.78033 5.21967C9.48744 4.92678 9.01256 4.92678 8.71967 5.21967L4.4697 9.46967C4.1768 9.76256 4.1768 10.2374 4.4697 10.5303L8.71967 14.7803C9.01256 15.0732 9.48744 15.0732 9.78033 14.7803C10.0732 14.4874 10.0732 14.0126 9.78033 13.7197L6.06066 10L9.78033 6.28033C10.0732 5.98744 10.0732 5.51256 9.78033 5.21967Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>
              </div>

              <div className="ChangelogFilters-group">
                {typeFilters.map((t, idx) => {
                  const pressed = activeType === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      className={`EditorialButton EditorialButton--alt EditorialButton--${idx + 1} ${
                        pressed ? "is-active" : ""
                      }`}
                      aria-pressed={pressed}
                      onClick={() => setActiveType(t.key)}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <div className="ChangelogTypeFilters-scroll-button-wrap ChangelogTypeFilters-scroll-button-wrap--end">
                <button
                  type="button"
                  className="ChangelogTypeFilters-scroll-button"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <span>
                    <svg
                      width="16"
                      height="20"
                      viewBox="0 0 16 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M6.21967 5.21967C6.51256 4.92678 6.98744 4.92678 7.28033 5.21967L11.5303 9.46967C11.8232 9.76256 11.8232 10.2374 11.5303 10.5303L7.28033 14.7803C6.98744 15.0732 6.51256 15.0732 6.21967 14.7803C5.92678 14.4874 5.92678 14.0126 6.21967 13.7197L9.93934 10L6.21967 6.28033C5.92678 5.98744 5.92678 5.51256 6.21967 5.21967Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="ChangelogFilters-actions">
            <button type="button" className="LinkButtonMono" onClick={copyRss}>
              Copy RSS feed URL
            </button>

            <span className="ChangelogFilters-divider">|</span>

            {followLink && (
              <a
                className="LinkButtonMono"
                href={followLink.href}
                target="_blank"
                rel="noreferrer"
              >
                {followLink.label}
              </a>
            )}

            <button
              type="button"
              className="EditorialButton EditorialButton--5 ChangelogAllFilters"
              aria-haspopup="dialog"
              aria-controls="filter-dialog"
              onClick={openDialog}
            >
              Filters{" "}
              <span className="text-color-muted">
                ({selectedCount}
                <span className="sr-only"> selected</span>)
              </span>
              <span className="FilterIcon" aria-hidden="true">⏷</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Exposed selected filters + clear all */}
      {selectedCount > 0 && (
        <div className="ChangelogFiltersExpose">
          <div className="ChangelogFiltersExpose-items" aria-label="Selected filters">
            {selectedTagObjects.map((t) => (
              <span key={t.value} className="TagPill">
                <span className="TagPill-label">{t.label}</span>
                <button
                  type="button"
                  className="TagPill-remove"
                  onClick={() => removeTag(t.value)}
                  aria-label={`Remove filter ${t.label}`}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.21967 2.21967C2.51256 1.92678 2.98744 1.92678 3.28033 2.21967L5.99978 4.93912L8.7195 2.21984C9.0124 1.92694 9.48744 1.92678 9.78033 2.21967C10.0732 2.51256 10.0732 2.98748 9.78029 3.28037L7.06066 6L9.78018 8.71952C10.0731 9.01241 10.0732 9.48744 9.78033 9.78033C9.48744 10.0732 9.01252 10.0732 8.71963 9.78029L6 7.06066L3.28033 9.78033C2.98744 10.0732 2.51256 10.0732 2.21967 9.78033C1.92678 9.48744 1.92678 9.01256 2.21967 8.71967L4.93934 6L2.21967 3.28033C1.92678 2.98744 1.92678 2.51256 2.21967 2.21967Z" />
                  </svg>
                </button>
              </span>
            ))}
          </div>

          <button type="button" className="ChangelogFiltersExpose-clear" onClick={clearAll} aria-label="Clear all filters">
            Clear all
          </button>
        </div>
      )}

      {/* Dialog */}
      <dialog
        id="filter-dialog"
        ref={dialogRef}
        className="ChangelogDialog"
        aria-label="Filters"
      >
        <div className="ChangelogDialog-inner">
          <div className="ChangelogDialog-heading">
            <h2 id="filter-dialog-title" className="DialogTitle">
              Filters{" "}
              <span className="text-color-muted">
                ({selectedCount}
                <span className="sr-only"> selected</span>)
              </span>
            </h2>

            <button type="button" className="IconButton" onClick={closeDialog} aria-label="Close filter dialog">
              <svg aria-hidden="true" fill="currentColor" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M18.2803 18.2803C18.5732 17.9874 18.5732 17.5126 18.2803 17.2197L13.0607 12L18.2803 6.78033C18.5732 6.48744 18.5732 6.01256 18.2803 5.71967C17.9874 5.42678 17.5126 5.42678 17.2197 5.71967L12 10.9393L6.78033 5.71967C6.48744 5.42678 6.01256 5.42678 5.71967 5.71967C5.42678 6.01256 5.42678 6.48744 5.71967 6.78033L10.9393 12L5.71967 17.2197C5.42678 17.5126 5.42678 17.9874 5.71967 18.2803C6.01256 18.5732 6.48744 18.5732 6.78033 18.2803L12 13.0607L17.2197 18.2803C17.5126 18.5732 17.9874 18.5732 18.2803 18.2803Z"
                />
              </svg>
            </button>
          </div>

          {/* Operator toggle */}
          <div className="FilterDialog-operator-toggle" role="group" aria-label="Filter match type">
            <span className="FilterDialog-operator-label">Match:</span>
            <label className="FilterDialog-operator-switch">
              <span className={`FilterDialog-operator-switch-label ${operator === "or" ? "is-active" : ""}`}>Any</span>
              <input
                type="checkbox"
                className="FilterDialog-operator-input"
                aria-label="Toggle between Any and All"
                checked={operator === "and"}
                onChange={(e) => setOperator(e.target.checked ? "and" : "or")}
              />
              <span className="FilterDialog-operator-switch-slider" aria-hidden="true" />
              <span className={`FilterDialog-operator-switch-label ${operator === "and" ? "is-active" : ""}`}>All</span>
            </label>
          </div>

          {/* Tag list */}
          <div className="FilterDialog-body">
            <div className="FilterDialog-column">
              <div id="filter-dialog-subtitle" className="FilterDialog-column-title">
                Tags
              </div>

              <ul className="FilterDialog-filter-list" aria-labelledby="filter-dialog-title" aria-describedby="filter-dialog-subtitle">
                {tags.map((t) => {
                  const checked = selectedTags.includes(t.value);
                  return (
                    <li key={t.value} className="FilterDialog-filter-item">
                      <label className="CheckboxLabel">
                        <span className="Checkbox-wrap">
                          <svg viewBox="0 0 100 100" aria-hidden="true">
                            <path
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="13"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeMiterlimit="10"
                              d="M12.1 52.1l24.4 24.4 53-53"
                              opacity={checked ? 1 : 0}
                            />
                          </svg>
                          <input
                            type="checkbox"
                            className="Checkbox"
                            value={t.value}
                            checked={checked}
                            onChange={() => toggleTag(t.value)}
                          />
                        </span>
                        {t.label}
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="FilterDialog-footer">
            <button type="button" className="LinkButton" onClick={clearAll} aria-label="Clear all filters">
              Clear all
            </button>

            <button type="button" className="Button Button--primary" onClick={closeDialog} aria-label="Apply filters">
              Apply
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}