import React from 'react';
import { Ruler, FileText, Hammer, CheckCircle } from 'lucide-react';
import GlassCard from './GlassCard';

const Services = () => {
  const steps = [
    {
      icon: Ruler,
      title: "1. Visita y Medición",
      desc: "Vamos presencialmente a tu hogar para tomar medidas exactas del espacio, asegurando un ajuste perfecto.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: FileText,
      title: "2. Cotización y Materiales",
      desc: "Calculamos los materiales necesarios y contactamos a los mejores proveedores de melamina.",
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      icon: Hammer,
      title: "3. Fabricación",
      desc: "Cortes, uniones y ensamblaje personal. Cuidamos cada detalle del proceso de construcción.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: CheckCircle,
      title: "4. Instalación",
      desc: "Llevamos el mueble a tu hogar y lo instalamos en su lugar definitivo, listo para usar.",
      color: "bg-emerald-50 text-emerald-600"
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Nuestro Proceso</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Un servicio integral y profesional. Nos encargamos de todo el ciclo de producción con atención al detalle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <GlassCard key={index} className="p-8 h-full">
              <div className={`w-14 h-14 rounded-2xl ${step.color} p-3 mb-6 flex items-center justify-center shadow-inner`}>
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {step.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;