import React, { useState } from 'react';
import { X, ZoomIn, Check } from 'lucide-react';
import { PortfolioItem } from '../types';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const allProjects: PortfolioItem[] = [
    {
      id: 1,
      title: "Cocina Minimalista",
      category: "Cocina",
      imageUrl: "https://picsum.photos/800/600?random=1",
      description: "Melamina blanco mate con detalles en madera.",
      details: "Diseño integral aprovechando la luz natural. Se utilizaron herrajes de cierre suave y una isla central multifuncional.",
      materials: ["Melamina Vesto Blanco Mate", "Cubierta de Cuarzo", "Tiradores perfil aluminio"]
    },
    {
      id: 2,
      title: "Closet Walk-in",
      category: "Dormitorio",
      imageUrl: "https://picsum.photos/800/600?random=2",
      description: "Diseño abierto color roble con cajoneras.",
      details: "Organización optimizada con zapateras extraíbles y barras de colgado a doble altura. Iluminación LED integrada en repisas.",
      materials: ["Melamina Roble Cava", "Correderas telescópicas", "Iluminación LED cálida"]
    },
    {
      id: 3,
      title: "Vanitorio Moderno",
      category: "Baño",
      imageUrl: "https://picsum.photos/800/600?random=3",
      description: "Cubierta postformada y tiradores ocultos.",
      details: "Mueble suspendido para facilitar la limpieza, resistente a la humedad y con sifón ahorrador de espacio.",
      materials: ["Melamina RH (Hidrófuga)", "Cubierta Postformada Marmol", "Sistema Push-open"]
    },
    {
      id: 4,
      title: "Centro TV",
      category: "Sala de Estar",
      imageUrl: "https://picsum.photos/800/600?random=4",
      description: "Panel flotante con texturas de concreto.",
      details: "Estructura reforzada para soportar TV de 65 pulgadas, con pasacables ocultos para una estética limpia.",
      materials: ["Melamina Concreto Metropolitano", "Fondo MDF Ranurado", "Soportes invisibles"]
    },
    {
      id: 5,
      title: "Escritorio Home Office",
      category: "Oficina",
      imageUrl: "https://picsum.photos/800/600?random=5",
      description: "Espacio de trabajo ergonómico y funcional.",
      details: "Diseñado para maximizar la productividad en espacios pequeños, con cajonera móvil y repisas flotantes.",
      materials: ["Melamina Nogal Terra", "Estructura metálica negra", "Pasacables integrado"]
    },
    {
      id: 6,
      title: "Repisas Decorativas",
      category: "Living",
      imageUrl: "https://picsum.photos/800/600?random=6",
      description: "Sistema modular de repisas asimétricas.",
      details: "Aporta modernidad al ambiente permitiendo exhibir decoración sin saturar visualmente el muro.",
      materials: ["Melamina Blanco y Negro", "Fijación invisible"]
    }
  ];

  // Logic to show limited or all items
  const displayedProjects = showAll ? allProjects : allProjects.slice(0, 4);

  return (
    <section id="proyectos" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 pb-8">
          <div>
            <span className="text-blue-600 font-bold tracking-widest text-sm uppercase">Portafolio Premium</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 tracking-tight">Nuestros Trabajos</h2>
            <p className="text-slate-500 mt-2 text-lg">Inspiración para transformar tus espacios con melamina de alta calidad.</p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden h-[400px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/30 transition-colors duration-500" />

              {/* Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <div className="backdrop-blur-xl bg-white/40 border border-white/40 p-6 rounded-2xl shadow-xl">
                  <span className="inline-block px-3 py-1 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-3 shadow-md">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 leading-tight">{project.title}</h3>
                  <p className="text-slate-700 text-sm mt-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-white/40 backdrop-blur-md p-3 rounded-xl border border-white/50 shadow-lg mt-2">
                  <ZoomIn className="w-6 h-6 text-slate-900" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Toggle Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-lg border border-slate-300 hover:border-blue-600 text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 font-medium"
          >
            {showAll ? "Ver menos proyectos" : "Ver galería completa"}
          </button>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedProject(null)}
          />

          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row animate-fade-in-up">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full text-slate-500 hover:text-red-500 transition-colors shadow-sm backdrop-blur-sm"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Image */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden" />
            </div>

            {/* Modal Content */}
            <div className="w-full md:w-1/2 p-8 flex flex-col">
              <span className="text-blue-600 font-bold uppercase tracking-wider text-xs mb-2">
                {selectedProject.category}
              </span>
              <h3 className="text-3xl font-bold text-slate-900 mb-4">{selectedProject.title}</h3>

              <div className="prose prose-slate mb-6">
                <p className="text-slate-600 leading-relaxed text-lg">
                  {selectedProject.details}
                </p>
              </div>

              <div className="mt-auto bg-slate-50 rounded-xl p-6 border border-slate-100">
                <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                  Materiales utilizados:
                </h4>
                <ul className="space-y-2">
                  {selectedProject.materials.map((material, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-600">
                      <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      {material}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className="mt-6 w-full py-3 bg-slate-900 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
                onClick={() => {
                  setSelectedProject(null);
                  const contactSection = document.getElementById('contacto');
                  if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Cotizar algo similar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;