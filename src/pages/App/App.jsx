import './App.css';
import Footer from '../../components/Footer/Footer';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../Home/HomePage';
import AboutSection from '../AboutSection/AboutSection';
import WidgetsPage from '../WidgetsPage/WidgetsPage';
import ChangelogPage from '../ChangelogPage/ChangelogPage';
import PantoneProjectPage from '../ProjectDetailPage/PantonePage/PantoneProjectPage';
import PinternProjectPage from '../ProjectDetailPage/PinternPage/PinternProjectPage';
import SimonProjectPage from '../ProjectDetailPage/SimonPage/SimonProjectPage';
import CaseStudyPage from '../CaseStudyPage/CaseStudyPage';
import NotFoundPage from '../NotFoundPage/NotFoundPage';
import ScrollRedirect from '../../components/ScrollRedirect/ScrollRedirect';
import Nav from '../../components/Nav/Nav';

export default function App() {
  return (
    <>
    <div className="App-shell">
    <aside className="App-sidebar">
      <Nav />
    </aside>
    <main className="App-main">
      <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Case Studies — professional work */}
      <Route path="/case-studies" element={<ScrollRedirect to="/" hash="#case-studies" />} />
      <Route path="/case-studies/inbox-insight" element={<CaseStudyPage slug="inbox-insight" />} />
      <Route path="/case-studies/global-marketing" element={<CaseStudyPage slug="global-marketing" />} />
      <Route path="/case-studies/source-of-truth" element={<CaseStudyPage slug="source-of-truth" />} />

      {/* Builds — personal, free-time projects */}
      <Route path="/builds" element={<WidgetsPage />} />
      <Route path="/builds/pantone14k" element={<PantoneProjectPage />} />
      <Route path="/builds/the-pintern" element={<PinternProjectPage />} />
      <Route path="/builds/virtual-simon" element={<SimonProjectPage />} />

      {/* Back-compat redirects from the old /projects/* + /widgets paths */}
      <Route path="/projects" element={<ScrollRedirect to="/" hash="#case-studies" />} />
      <Route path="/projects/inbox-insight" element={<Navigate to="/case-studies/inbox-insight" replace />} />
      <Route path="/projects/global-marketing" element={<Navigate to="/case-studies/global-marketing" replace />} />
      <Route path="/projects/source-of-truth" element={<Navigate to="/case-studies/source-of-truth" replace />} />
      <Route path="/projects/pantone14k" element={<Navigate to="/builds/pantone14k" replace />} />
      <Route path="/projects/the-pintern" element={<Navigate to="/builds/the-pintern" replace />} />
      <Route path="/projects/virtual-simon" element={<Navigate to="/builds/virtual-simon" replace />} />
      <Route path="/widgets" element={<Navigate to="/builds" replace />} />

      <Route path="/about" element={<AboutSection />} />
      <Route path="/changelog" element={<ChangelogPage />} />
      <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      </main>
    </div>
      </>
  );
}

