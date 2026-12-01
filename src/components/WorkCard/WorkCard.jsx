import { Link } from "react-router-dom";
import "./WorkCard.css";

export default function WorkCard({ type, title, subtitle, tags, href, image }) {
  const isCaseStudy = type === "case-study";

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
      {isCaseStudy && (
        <span className="work-card-badge">Case Study</span>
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
