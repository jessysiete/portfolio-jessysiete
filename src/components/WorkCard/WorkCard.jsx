import { Link } from "react-router-dom";
import "./WorkCard.css";

const BADGE_LABELS = { "case-study": "Case Study", build: "Build" };

export default function WorkCard({ type, title, subtitle, tags, href, image }) {
  const badgeLabel = BADGE_LABELS[type];

  const content = (
    <div className={`work-card work-card--${type}`}>
      {image ? (
        <div className="work-card-image">
          <img src={image} alt={title} />
        </div>
      ) : (
        <div className="work-card-focus">
          {subtitle && <span className="work-card-subtitle">{subtitle}</span>}
        </div>
      )}
      <div className="work-card-info">
        <h3 className="work-card-title">{title}</h3>
        {tags.length > 0 && (
          <div className="work-card-tags">
            {tags.map((tag) => (
              <span key={tag} className="work-card-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
      {badgeLabel && (
        <span className="work-card-badge">{badgeLabel}</span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link to={href} className="work-card-link">
        {content}
      </Link>
    );
  }

  return content;
}
