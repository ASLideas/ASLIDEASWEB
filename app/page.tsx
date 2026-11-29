'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#0F172A] text-[#FAF8F5]'}`}>
      {/* Header Principal con Logo Equilibrado */}
      <header className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/40">
        <div className="flex items-center gap-3">
          <img 
            src="/logo-asl.png.png" 
            alt="Logo ASL Ideas SpA" 
            className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-xl bg-white p-1 border-2 border-[#E8829C] shadow-md" 
          />
          <div>
            <h1 className="text-lg md:text-xl font-black tracking-tight text-[#E8829C]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs text-[#84A59D] font-semibold">
              Diseño, Apps Accesibles & Vitrinas Virtuales para PYMEs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#1E293B] text-[#FAF8F5] border border-[#E8829C]/50 hover:bg-[#334155] transition shadow-sm"
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#E8829C] text-white hover:bg-[#D8708C] transition shadow-md flex items-center gap-2"
          >
            Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor Oficial */}
      <section className="max-w-7xl mx-auto px-4 py-8 text-center space-y-4">
        <span className="inline-block bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
          PLATAFORMA VISUAL & SOLUCIONES AMABLES PARA COMERCIOS
        </span>
        
        <h2 className="text-2xl md:text-3xl font-black text-white max-w-4xl mx-auto leading-tight">
          Diseño y Vitrinas Virtuales Accesibles para PYMEs & Emprendedores
        </h2>

        <p className="text-xs md:text-sm text-[#CBD5E1] max-w-3xl mx-auto leading-relaxed bg-[#1E293B]/90 p-5 rounded-2xl border border-slate-700 shadow-lg">
          Diseñamos y desarrollamos soluciones tecnológicas amables e interfaces visuales a medida para potenciar emprendedores, PYMEs y comercios en cualquier área del mercado. <strong>ASL Ideas SpA Casa Matriz</strong> combina diseño gráfico de alta sensibilidad visual con ingeniería de software accesible, adaptada para personas neurodivergentes y neurotípicas.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* OFICINA 01: ASL IDEAS SPA (Casa Matriz & Soluciones PYME) */}
        <div className="bg-[#1E293B] p-6 rounded-3xl border-2 border-[#E8829C]/60 shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#E8829C] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 01
              </span>
              <span className="text-xs text-[#E8829C] font-bold">Casa Matriz & Soluciones PYME</span>
            </div>

            <div className="flex items-center gap-3">
              <img src="/logo-asl.png.png" alt="Logo ASL Ideas" className="w-9 h-9 object-contain rounded-lg bg-white p-1 border border-[#E8829C]/40" />
              <h3 className="text-lg font-extrabold text-white">
                ASL Ideas SpA — Plataformas & Vitrinas A Medida
              </h3>
            </div>

            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Desarrollo de software, diseño de interfaces amables y vitrinas virtuales adaptadas para comercios, PYMEs e instituciones.
            </p>

            <div className="bg-[#0F172A] p-3.5 rounded-2xl border border-slate-700 text-xs space-y-1.5">
              <h4 className="font-bold text-[#E8829C]">Servicios Principales:</h4>
              <ul className="space-y-1 text-[#CBD5E1] list-disc list-inside">
                <li>Vitrinas virtuales interactivas y catálogos digitales a medida.</li>
                <li>Diseño gráfico visual adaptado a baja carga sensorial (TEA/TDAH).</li>
                <li>Desarrollo de plataformas y alianzas B2B para PYMEs.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA"
            className="w-full py-2.5 bg-[#E8829C] hover:bg-[#D8708C] text-white font-bold text-xs rounded-xl transition text-center shadow block uppercase tracking-wider"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL (Plataforma Visual & Vitrinas de Servicios) */}
        <div className="bg-[#1E293B] p-6 rounded-3xl border-2 border-[#2D6A4F] shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#2D6A4F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 02
              </span>
              <span className="text-xs text-[#84A59D] font-bold">Gestión Visual & Catálogo B2B</span>
            </div>

            <div className="flex items-center gap-3">
              <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-9 h-9 object-contain rounded-lg bg-white p-1 border border-[#2D6A4F]" />
              <h3 className="text-lg font-extrabold text-white">
                LAWENMOLL — Plataforma Visual & Integración PYME
              </h3>
            </div>

            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Plataforma visual e interfaz accesible diseñada para gestionar vitrinas de servicios, catálogos e integración comercial entre emprendimientos.
            </p>

            <div className="bg-[#0F172A] p-3.5 rounded-2xl border border-slate-700 text-xs space-y-1.5">
              <h4 className="font-bold text-[#84A59D]">Características Principales:</h4>
              <ul className="space-y-1 text-[#CBD5E1] list-disc list-inside">
                <li>Catálogos interactivos con ordenamiento visual intuitivo.</li>
                <li>Integración de fichas de servicio y vitrinas B2B.</li>
                <li>Navegación accesible de alta sensibilidad visual.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-2.5 bg-[#2D6A4F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow block uppercase tracking-wider"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP (En Desarrollo) */}
        <div className="bg-[#1E293B]/80 p-6 rounded-3xl border-2 border-dashed border-[#E8829C]/40 shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#E8829C]/30 text-[#E8829C] border border-[#E8829C]/50 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 03 — En Desarrollo
              </span>
              <span className="text-xs text-[#E8829C] font-semibold">Próximamente</span>
            </div>

            <div className="flex items-center gap-3">
              <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness" className="w-9 h-9 object-contain rounded-lg bg-white p-1 border border-[#E8829C]/30 opacity-90" />
              <h3 className="text-lg font-extrabold text-white">
                Wellness Web App
              </h3>
            </div>

            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Vitrina interactiva y plataforma visual en desarrollo para servicios de movimiento adaptado, bienestar y contenidos visuales para comercios del área.
            </p>

            <div className="bg-[#0F172A]/80 p-3.5 rounded-2xl border border-slate-800 text-xs space-y-1.5">
              <h4 className="font-bold text-[#E8829C]">En Proceso de Creación:</h4>
              <p className="text-slate-400">Diseño de interfaz en desarrollo para talleres, pausa activa y vitrinas temáticas.</p>
            </div>
          </div>
          <button
            disabled
            className="w-full py-2.5 bg-slate-800 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center uppercase tracking-wider border border-slate-700"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR (En Desarrollo) */}
        <div className="bg-[#1E293B]/80 p-6 rounded-3xl border-2 border-dashed border-[#2D6A4F]/40 shadow-xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#2D6A4F]/30 text-[#84A59D] border border-[#2D6A4F]/50 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 04 — En Desarrollo
              </span>
              <span className="text-xs text-[#84A59D] font-semibold">Próximamente</span>
            </div>

            <div className="flex items-center gap-3">
              <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-9 h-9 object-contain rounded-lg bg-white p-1 border border-[#2D6A4F]/30 opacity-90" />
              <h3 className="text-lg font-extrabold text-white">
                Bienestar App
              </h3>
            </div>

            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Marketplace, vitrina comercial y módulo de conexión directa entre usuarios y PYMEs recomendadas.
            </p>

            <div className="bg-[#0F172A]/80 p-3.5 rounded-2xl border border-slate-800 text-xs space-y-1.5">
              <h4 className="font-bold text-[#84A59D]">En Proceso de Creación:</h4>
              <p className="text-slate-400">Modulo comercial y red de recomendación de comercios locales en construcción.</p>
            </div>
          </div>
          <button
            disabled
            className="w-full py-2.5 bg-slate-800 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center uppercase tracking-wider border border-slate-700"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* SECCIÓN MÁS APLICACIONES EN DESARROLLO */}
      <section className="max-w-7xl mx-auto px-4 pb-16 space-y-6">
        <div className="border-t border-slate-800 pt-10 text-center space-y-2">
          <h3 className="text-xl md:text-2xl font-black text-white">
            Más Aplicaciones & Vitrinas Virtuales PYME en Desarrollo
          </h3>
          <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto">
            Soluciones visuales personalizadas para potenciar comunidades, emprendedores y comercios asociados.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* App 1: P@pitos Luchones */}
          <div className="bg-[#1E293B] p-5 rounded-2xl border border-slate-700 space-y-2 hover:border-[#E8829C]/50 transition">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#E8829C] bg-[#E8829C]/10 px-2.5 py-0.5 rounded-md inline-block">
              Próximamente
            </span>
            <h4 className="text-base font-extrabold text-white">P@pitos Luchones</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vitrina interactiva y comunidad digital para emprendedores e iniciativas familiares independientes.
            </p>
          </div>

          {/* App 2: Nvikingos */}
          <div className="bg-[#1E293B] p-5 rounded-2xl border border-slate-700 space-y-2 hover:border-[#2D6A4F]/50 transition">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#84A59D] bg-[#2D6A4F]/10 px-2.5 py-0.5 rounded-md inline-block">
              Próximamente
            </span>
            <h4 className="text-base font-extrabold text-white">Nvikingos</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Catálogo visual temático e interfaz a medida para marcas de diseño, producción y productos artesanales.
            </p>
          </div>

          {/* App 3: Solos Trueques */}
          <div className="bg-[#1E293B] p-5 rounded-2xl border border-slate-700 space-y-2 hover:border-[#E8829C]/50 transition">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#E8829C] bg-[#E8829C]/10 px-2.5 py-0.5 rounded-md inline-block">
              Próximamente
            </span>
            <h4 className="text-base font-extrabold text-white">Solos Trueques</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Plataforma colaborativa de intercambio de servicios y productos B2B entre comercios y PYMEs.
            </p>
          </div>

          {/* App 4: Todo Aventura */}
          <div className="bg-[#1E293B] p-5 rounded-2xl border border-slate-700 space-y-2 hover:border-[#2D6A4F]/50 transition">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#84A59D] bg-[#2D6A4F]/10 px-2.5 py-0.5 rounded-md inline-block">
              Próximamente
            </span>
            <h4 className="text-base font-extrabold text-white">Todo Aventura</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vitrina comercial y catálogo digital para turismo, servicios al aire libre y actividades de recreación.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
