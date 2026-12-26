'use client';

import React, { useState } from 'react';
import FormularioAgendamiento from '@/components/FormularioAgendamiento';

export default function SalaVirtualPage() {
  const [tabActiva, setTabActiva] = useState<'agenda' | 'videollamada'>('agenda');

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-4 md:p-8">
      {/* Encabezado Sala Virtual B2B */}
      <header className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between border-b border-slate-800 pb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-cyan-400 tracking-tight">
            SALA VIRTUAL B2B ‚Äî ASL IDEAS SpA
          </h1>
          <p className="text-xs md:text-sm text-slate-400">
            Modulo Inclusivo de Agendamiento & Videollamada en Vivo
          </p>
        </div>

        {/* Botones de Navegaci√≥n de la Sala Virtual */}
        <div className="flex bg-slate-900/90 p-1.5 rounded-xl border border-slate-700/80">
          <button
            onClick={() => setTabActiva('agenda')}
            className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
              tabActiva === 'agenda'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/50'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Ì≥Ö Agenda / Agendar Cita
          </button>
          <button
            onClick={() => setTabActiva('videollamada')}
            className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all ${
              tabActiva === 'videollamada'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Ì≥π Videollamada en Vivo (Teams)
          </button>
        </div>
      </header>

      {/* Contenido Principal seg√∫n la pesta√±a activa */}
      <section className="max-w-6xl mx-auto">
        {tabActiva === 'agenda' && (
          <div className="animate-fadeIn">
            <FormularioAgendamiento />
          </div>
        )}

        {tabActiva === 'videollamada' && (
          <div className="w-full max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-700 p-8 text-center shadow-2xl">
            <h2 className="text-xl font-bold text-indigo-400 mb-2">
              Modulo de Videollamada B2B
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              Espacio de reunion virtual interactivo conectado a Microsoft Teams / WebRTC.
            </p>
            <div className="w-full h-80 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center text-slate-500 font-mono text-sm">
              [ Transmision de Video en Vivo Activa ]
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
