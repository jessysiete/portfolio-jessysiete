import GitHubSection from "../GitHubProfileSection/GitHubProfileSection";
import "./AboutSection.css";

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <header className="about-header">
        <h1 className="about-title">About</h1>
        <p className="about-intro">
          A live snapshot of my GitHub profile — pulled straight from the API.
        </p>
      </header>
      <GitHubSection />
    </section>
  );
}
