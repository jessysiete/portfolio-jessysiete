import "./WidgetsPage.css";
import WorkCard from "../../components/WorkCard/WorkCard";
import { BUILDS } from "../../data/work";

export default function WidgetsPage() {
  return (
    <section id="builds" className="widgets-page-section">
      <div className="widgets-page">
        <header className="ProjectsHeader">
          <h1 className="Heading--2">
            <span>Builds</span>
          </h1>
          <p className="section-kicker">Things I make for fun &amp; learning</p>
        </header>
        <p className="widgets-about">
          Side projects across code and craft — from a vanilla-JS game to a
          3D-printed pendant to a real pin e-commerce business. Built on my own
          time, start to finish.
          <br />
          👩🏼‍💻✨
        </p>
        <section className="widgets-grid">
          {BUILDS.map((item) => (
            <WorkCard key={item.id} {...item} />
          ))}
        </section>
      </div>
    </section>
  );
}
