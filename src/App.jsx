import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Experience from './components/Experience';
import ValuesBanner from './components/ValuesBanner';
import CompanySpotlight from './components/CompanySpotlight';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAmbient from './components/AIAmbient';
import Certifications from './components/Certifications';
import { UI_TEXT } from './data/translations';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('en');
  const [selectedProject, setSelectedProject] = useState(null);

  const t = UI_TEXT[lang] || UI_TEXT.en;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = t.dir;
  }, [lang, t.dir]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-shell">
      <div className="bg-ambient" aria-hidden="true" />
      <AIAmbient />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onChangeLang={setLang}
        t={t}
      />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Process t={t} />
        <Skills t={t} />
        <Projects onSelectProject={setSelectedProject} t={t} />
        <Experience t={t} />
        <Certifications t={t} />
        <ValuesBanner t={t} />
        <CompanySpotlight t={t} />
        <Faq t={t} />
        <Contact t={t} />
      </main>
      <Footer />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        t={t}
      />
    </div>
  );
}
