import { useState } from 'react';
import './App.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProjectsPage from '../ProjectsPage/ProjectsPage';
import HomePage from '../Home/HomePage';
import PantoneProjectPage from '../ProjectDetailPage/PantonePage/PantoneProjectPage';
import PinternProjectPage from '../ProjectDetailPage/PinternPage/PinternProjectPage';
import SimonProjectPage from '../ProjectDetailPage/SimonPage/SimonProjectPage';
import WidgetsPage from '../WidgetsPage/WidgetsPage';
import ChangelogPage from '../ChangelogPage/ChangelogPage';
import Nav from '../../components/Nav/Nav';
import ThemeToggle from '../../components/Toggle/Toggle';
// 

export default function App() {
  return (
    <>
    <div className="App-shell">
    <aside className="App-sidebar">
      <Nav />
      <ThemeToggle />
      {/* <Header /> */}
    </aside>
    <main className="App-main">
      <Routes>
      <Route path="/*" element={<Navigate to="/" />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<Navigate to="/#projects" replace />}/>
      <Route path="/widgets" element={<WidgetsPage />} />
      <Route path="/changelog" element={<ChangelogPage />} />
      {/* <Route path="/widgets" element={<Navigate to="/#widgets" replace />}/> */}
      <Route path="/projects/pantone14k" element={<PantoneProjectPage />} />
      <Route path="/projects/the-pintern" element={<PinternProjectPage />} />
      <Route path="/projects/virtual-simon" element={<SimonProjectPage />} />

      {/* <Route path="/github" element={<GitHubPage />} /> */}
      {/* <Route path="/resume" element={<ResumePage />} /> */}
      </Routes>
      <Footer />
      </main>
    </div>
      </>
  );
};

