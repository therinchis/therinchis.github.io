import { motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Achievement from './components/Achievement';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AmbientShader from './components/AmbientShader';
import './App.css';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="atelier-app">
      {/* Top Ambient Scroll Progress Indicator */}
      <motion.div
        className="atelier-scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />

      {/* Living Paper Ambient WebGL Shader */}
      <AmbientShader />

      {/* Navigation Bar with Apple-Style Mega-Menu Dropdown */}
      <Navbar />

      <main id="main-content">
        <Hero />
        <Projects />
        <About />
        <Achievement />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
