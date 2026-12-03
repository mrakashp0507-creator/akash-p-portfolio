import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Education from './pages/Education';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';

function ScrollToHash() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [hash, pathname]);
  return null;
}

const PageWrap = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <ScrollToHash />
      <main style={{ paddingTop: 'var(--nav-h)' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrap><Home /></PageWrap>} />
            <Route path="/about" element={<PageWrap><About /></PageWrap>} />
            <Route path="/education" element={<PageWrap><Education /></PageWrap>} />
            <Route path="/skills" element={<PageWrap><Skills /></PageWrap>} />
            <Route path="/projects" element={<PageWrap><Projects /></PageWrap>} />
            <Route path="/projects/:id" element={<PageWrap><ProjectDetail /></PageWrap>} />
            <Route path="/certifications" element={<PageWrap><Certifications /></PageWrap>} />
            <Route path="/contact" element={<PageWrap><Contact /></PageWrap>} />
            <Route path="*" element={<PageWrap><Home /></PageWrap>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}