import './App.css';
import Footer from '../../components/Footer/Footer';
import { Routes, Route } from 'react-router-dom';
import HomePage from '../Home/HomePage';
import AboutSection from '../AboutSection/AboutSection';
import WidgetsPage from '../WidgetsPage/WidgetsPage';
import ChangelogPage from '../ChangelogPage/ChangelogPage';
import PantoneProjectPage from '../ProjectDetailPage/PantonePage/PantoneProjectPage';
import PinternProjectPage from '../ProjectDetailPage/PinternPage/PinternProjectPage';
import SimonProjectPage from '../ProjectDetailPage/SimonPage/SimonProjectPage';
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
      <Route path="/projects" element={<ScrollRedirect to="/" hash="#projects" />} />
      <Route path="/projects/pantone14k" element={<PantoneProjectPage />} />
      <Route path="/projects/the-pintern" element={<PinternProjectPage />} />
      <Route path="/projects/virtual-simon" element={<SimonProjectPage />} />
      <Route path="/widgets" element={<WidgetsPage />} />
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

