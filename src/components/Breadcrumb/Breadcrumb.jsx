import { Link, useLocation } from "react-router-dom";
import "./Breadcrumb.css";

const ROUTE_LABELS = {
  projects: "Projects",
  "case-studies": "Case Studies",
  builds: "Builds",
  "pantone14k": "Pantone 14K",
  "the-pintern": "The Pintern",
  "virtual-simon": "Virtual Simon",
  "inbox-insight": "From Inbox Chaos to Structured Insight",
  "global-marketing": "Bridging the Global Marketing Gap",
  "source-of-truth": "The Single Source of Truth",
  widgets: "Widgets",
  changelog: "Changelog",
};

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((seg, i) => {
    const path = "/" + segments.slice(0, i + 1).join("/");
    const label = ROUTE_LABELS[seg] || seg;
    const isLast = i === segments.length - 1;
    return { path, label, isLast };
  });

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">Home</Link>
        </li>
        {crumbs.map((crumb) => (
          <li key={crumb.path} className="breadcrumb-item">
            <span className="breadcrumb-separator" aria-hidden="true">/</span>
            {crumb.isLast ? (
              <span className="breadcrumb-current" aria-current="page">
                {crumb.label}
              </span>
            ) : (
              <Link to={crumb.path} className="breadcrumb-link">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
