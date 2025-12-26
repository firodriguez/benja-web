import React from 'react';
import { ArrowRight, Ruler } from 'lucide-react';
import { NavLinkType } from '../types';

interface HeroProps {
  scrollToSection: (section: NavLinkType) => void;
}

import MeshGradient from './MeshGradient';

interface HeroProps {
  scrollToSection: (section: NavLinkType) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <div id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50/50">
      {/* Mesh Gradient Background */}
      <MeshGradient />

      {/* Subtle overlay for better text contrast */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-blue-200/50 bg-white/40 backdrop-blur-md mb-8 animate-fade-in-up shadow-sm">
          <Ruler className="w-4 h-4 text-blue-600 mr-2" />
          <span className="text-blue-900 text-sm font-semibold tracking-wide uppercase">Diseño y Fabricación a Medida</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
          Calidad que Transforma <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
            Tu Hogar
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed font-light">
          Especialistas en muebles de melamina. Creamos espacios funcionales y estéticos para tu cocina, baño y dormitorios con terminaciones de primera.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection(NavLinkType.CONTACT)}
            className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg shadow-blue-200 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <div className="relative flex items-center justify-center font-semibold text-white">
              Cotizar Proyecto <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={() => scrollToSection(NavLinkType.PORTFOLIO)}
            className="px-8 py-4 rounded-lg border border-slate-300 hover:border-blue-600 text-slate-600 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 font-medium"
          >
            Ver Trabajos
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;