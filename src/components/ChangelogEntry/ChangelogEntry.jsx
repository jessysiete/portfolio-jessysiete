import "./ChangelogEntry.css";

const TYPE_LABELS = {
  "new-release": "New release",
  improvement: "Improvement",
  fix: "Fix",
};

function formatDate(iso) {
  // Parse at local midnight to avoid a UTC off-by-one on the displayed day.
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ChangelogEntry({ entry }) {
  const { version, date, type, title, body, highlights = [], tags = [], links } = entry;
  const typeLabel = TYPE_LABELS[type] || type;
  // "View" points at a shipped, visitable version — so only on new releases.
  // Improvements and fixes inherit their parent release's site.
  const showLink = type === "new-release" && Boolean(links?.site);

  return (
    <article className="changelog-entry">
      <div className="changelog-entry-meta">
        {version && <span className="changelog-version">v{version}</span>}
        {type && (
          <span className={`changelog-type changelog-type--${type}`}>
            {typeLabel}
          </span>
        )}
        {date && (
          <time className="changelog-date" dateTime={date}>
            {formatDate(date)}
          </time>
        )}
      </div>

      {title && <h2 className="changelog-entry-title">{title}</h2>}
      {body && <p className="changelog-entry-body">{body}</p>}

      {highlights.length > 0 && (
        <ul className="changelog-highlights">
          {highlights.map((h, i) => (
            <li key={i} className="changelog-highlight">{h}</li>
          ))}
        </ul>
      )}

      {(tags.length > 0 || showLink) && (
        <div className="changelog-entry-footer">
          {tags.length > 0 && (
            <ul className="changelog-tags" aria-label="Tags">
              {tags.map((t) => (
                <li key={t} className="changelog-tag">{t}</li>
              ))}
            </ul>
          )}
          {showLink && (
            <a
              className="changelog-link"
              href={links.site}
              target="_blank"
              rel="noreferrer"
            >
              View ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}
