import React, { useState, useEffect } from 'react';
import { Menu, X, Layers } from 'lucide-react';
import { NavLinkType } from '../types';

interface NavbarProps {
  activeSection: NavLinkType;
  scrollToSection: (section: NavLinkType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', value: NavLinkType.HOME },
    { label: 'Servicios', value: NavLinkType.SERVICES },
    { label: 'Proyectos', value: NavLinkType.PORTFOLIO },
    { label: 'Contacto', value: NavLinkType.CONTACT },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
      ${isScrolled ? 'py-3 bg-white/40 shadow-sm border-white/30 backdrop-blur-xl' : 'py-5 bg-transparent border-transparent'}
      transition-all duration-300 border-b
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-14">

          {/* Logo Area */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer group"
            onClick={() => scrollToSection(NavLinkType.HOME)}
          >
            <div className="relative flex items-center justify-center w-10 h-10 mr-3 overflow-hidden rounded-lg bg-blue-600 text-white shadow-lg shadow-blue-200">
              <Layers className="h-6 w-6 relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-wide text-slate-900 leading-none group-hover:text-blue-700 transition-colors">
                Muebles<span className="text-blue-600">Futura</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 group-hover:text-blue-500 transition-colors">
                Diseño & Melamina
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => scrollToSection(link.value)}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative group
                    ${activeSection === link.value
                      ? 'text-blue-700 bg-blue-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }
                  `}
                >
                  {link.label}
                  {activeSection === link.value && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-600 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-all"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 absolute w-full shadow-lg">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  scrollToSection(link.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
                  ${activeSection === link.value
                    ? 'text-blue-700 bg-blue-50 border-l-4 border-blue-600'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }
                `}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;