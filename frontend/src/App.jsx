import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import TechStack from './components/TechStack';
import WhyUs from './components/WhyUs';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-main)] font-sans transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <TechStack />
        <WhyUs />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
