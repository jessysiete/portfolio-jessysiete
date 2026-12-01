import "./WidgetsPage.css";
import WorkCard from "../../components/WorkCard/WorkCard";
import { WIDGETS } from "../../data/work";

export default function WidgetsPage() {
  return (
    <section id="widgets" className="widgets-page-section">
      <div className="widgets-page">
        <p className="widgets-about">
          Some things I've built for fun and learning.
          <br />
          👩🏼‍💻✨
        </p>
        <section className="widgets-grid">
          {WIDGETS.map((item) => (
            <WorkCard key={item.id} {...item} />
          ))}
        </section>
      </div>
    </section>
  );
}
