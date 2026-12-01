import "./HomePage.css";
import HeroSection from "../HeroSection/HeroSection";
import AboutSection from "../AboutSection/AboutSection";
import ProjectsPage from "../ProjectsPage/ProjectsPage";
import WidgetsPage from "../WidgetsPage/WidgetsPage";
import ChangelogPage from "../ChangelogPage/ChangelogPage";

export default function HomePage() {
  return (
    <div className="portfolio-page">
      <HeroSection />
      <ProjectsPage />
      <WidgetsPage />
      <AboutSection />
      <ChangelogPage />
      <p className="bottom-text">
        Built with joy 🩶&nbsp;⚙️ &nbsp; © 2026 Jessysiete
      </p>
    </div>
  );
}