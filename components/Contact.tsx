import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import GlassCard from './GlassCard';

const Contact = () => {
  return (
    <section id="contacto" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="animate-fade-in-left">
            <span className="text-blue-600 font-bold tracking-widest text-sm uppercase">Hablemos</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 mt-4 tracking-tight">Potenciemos Tu Espacio</h2>
            <p className="text-slate-600 mb-12 text-lg leading-relaxed">
              Estamos listos para hacer realidad tu proyecto. Agenda una visita técnica personalizada o solicita un presupuesto detallado hoy mismo.
            </p>

            <div className="space-y-8">
              <div className="flex items-center group">
                <div className="flex-shrink-0 bg-blue-500/10 p-4 rounded-2xl border border-blue-200/50 group-hover:bg-blue-500/20 transition-all duration-300">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-6">
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">WhatsApp Directo</h3>
                  <p className="text-xl font-bold text-slate-900">+56 9 1234 5678</p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="flex-shrink-0 bg-indigo-500/10 p-4 rounded-2xl border border-indigo-200/50 group-hover:bg-indigo-500/20 transition-all duration-300">
                  <Mail className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="ml-6">
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">Email</h3>
                  <p className="text-xl font-bold text-slate-900">contacto@melaminahogar.cl</p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="flex-shrink-0 bg-emerald-500/10 p-4 rounded-2xl border border-emerald-200/50 group-hover:bg-emerald-500/20 transition-all duration-300">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="ml-6">
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">Cobertura</h3>
                  <p className="text-xl font-bold text-slate-900">Santiago de Chile</p>
                </div>
              </div>
            </div>
          </div>

          <GlassCard className="p-10 md:p-12 animate-fade-in-right border-white/40 shadow-2xl" hoverEffect={false}>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">Nombre</label>
                  <input type="text" className="w-full bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400" placeholder="Ej. Juan Pérez" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">Teléfono</label>
                  <input type="tel" className="w-full bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400" placeholder="+56 9..." />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3">Tu idea o Proyecto</label>
                <textarea rows={4} className="w-full bg-white/50 backdrop-blur-sm border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400" placeholder="Cuéntanos qué tienes en mente..." />
              </div>

              <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-8 rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95">
                Enviar Solicitud
              </button>
            </form>
          </GlassCard>

        </div>
      </div>

      <div className="w-full py-12 text-center border-t border-slate-200/50 bg-white/30 backdrop-blur-sm relative z-20">
        <p className="text-slate-500 text-sm font-medium tracking-wide">© 2025 Muebles Melamina Futura. Calidad que Transforma.</p>
      </div>
    </section>
  );
};

export default Contact;