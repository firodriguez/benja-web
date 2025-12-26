import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import { NavLinkType } from './types';

const App = () => {
  const [activeSection, setActiveSection] = useState<NavLinkType>(NavLinkType.HOME);

  const scrollToSection = (section: NavLinkType) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(section);
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />
      
      <main>
        <Hero scrollToSection={scrollToSection} />
        <Services />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
};

export default App;