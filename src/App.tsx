// src/App.tsx
import { Navbar } from './components/Navbar';
import { SidebarSocial } from './components/SidebarSocial';
import { ScrollProgress } from './components/ScrollProgress';
import { ToastProvider } from './components/ToastProvider';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <ToastProvider>
      <a href="#main-content" className="skip-link mono">
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <SidebarSocial />

      <main id="main-content">
        <Hero theme={theme} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </ToastProvider>
  );
}
