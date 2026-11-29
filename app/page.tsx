'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#121E19] text-[#FAF8F5]'}`}>
      {/* Header Principal con Colores Corporativos y Rosado */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/40">
        <div className="flex items-center gap-3.5">
          <img 
            src="/logo-asl.png.png" 
            alt="ASL Ideas SpA Logo" 
            className="w-14 h-14 object-contain rounded-2xl bg-white p-1 shadow-lg border-2 border-[#E8829C]" 
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#E8829C]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs text-[#84A59D] font-semibold">
              Desarrollo de Software, Apps a Medida & Red para PYMEs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#1A2822] text-[#FAF8F5] border border-[#E8829C]/50 hover:bg-[#2C3E35] transition shadow"
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className="px-5 py-2.5 text-xs font-bold rounded-xl bg-[#E8829C] text-white hover:bg-[#D8708C] transition shadow-md flex items-center gap-2"
          >
            Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor Oficial */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-5">
        <div className="inline-block bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-xs font-extrabold px-4 py-2 rounded-full uppercase tracking-wider">
          TECNOLOGÍA CON ALMA & EMPATÍA | BAJA CARGA SENSORIAL (LEY TEA N° 21.545)
        </div>
        
        <h2 className="text-2xl md:text-4xl font-black text-white max-w-4xl mx-auto leading-tight">
          Diseño y Vitrinas Virtuales para PYMEs & Desarrollo Accesible
        </h2>

        <p className="text-sm md:text-base text-[#D4E0D9] max-w-4xl mx-auto leading-relaxed bg-[#1A2822]/90 p-6 rounded-2xl border border-[#2D6A4F]/50 shadow-xl">
          Diseñamos y desarrollamos soluciones tecnológicas amables e interfaces visuales a medida para potenciar emprendedores, PYMEs y comercios en cualquier área del mercado. <strong>ASL Ideas SpA Casa Matriz</strong> es la plataforma creadora del ecosistema de vitrinas y aplicaciones interactivas.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA (Casa Matriz & Soluciones PYME) */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#E8829C]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#E8829C] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 01
              </span>
              <span className="text-xs text-[#E8829C] font-bold">Casa Matriz & Vitrinas PYME</span>
            </div>

            <div className="flex items-center gap-3.5">
              <img 
                src="/logo-asl.png.png" 
                alt="Logo ASL Ideas" 
                className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-[#E8829C]/40" 
              />
              <h3 className="text-xl font-extrabold text-white">
                ASL Ideas SpA — Desarrollo & Convenios B2B
              </h3>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              Diseño de Vitrinas Virtuales a medida y desarrollo de aplicaciones web amables para PYMEs y emprendedores. Soluciones accesibles con baja carga sensorial.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Beneficios de Suscribirse y Ser Colaborador B2B:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Diseño y desarrollo de vitrinas y apps a medida para tu PYME.</li>
                <li>Pertenencia a la Red B2B para potenciar tu alcance comercial.</li>
                <li>Asesoría en accesibilidad cognitiva y cumplimiento Ley N° 21.663.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA"
            className="w-full py-3 bg-[#E8829C] hover:bg-[#D8708C] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block uppercase tracking-wider"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL (Gestión Visual & Catálogos Digitales) */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#2D6A4F] shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#2D6A4F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 02
              </span>
              <span className="text-xs text-[#84A59D] font-bold">Catálogos & Gestión B2B</span>
            </div>

            <div className="flex items-center gap-3.5">
              <img 
                src="/logo-lawenmoll.jpg.png" 
                alt="Logo Lawenmoll" 
                className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-[#2D6A4F]" 
              />
              <h3 className="text-xl font-extrabold text-white">
                LAWENMOLL — Catálogos Digitales & Integración B2B
              </h3>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              Plataforma inteligente de gestión visual de servicios y catálogos digitales interactivos, diseñada para conectar comercios con clientes de forma directa.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#84A59D]">Características Principales:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Catálogo de productos y servicios interactivos.</li>
                <li>Gestión de Fichas Oficiales y documentación digital cifrada.</li>
                <li>Atención y cotización directa en salas virtuales.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-3 bg-[#2D6A4F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block uppercase tracking-wider"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP (En Desarrollo) */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#E8829C]/30 shadow-xl flex flex-col justify-between space-y-5 opacity-90">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-amber-600/80 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 03 — En Desarrollo
              </span>
              <span className="text-xs text-amber-400 font-bold">Próximamente</span>
            </div>

            <div className="flex items-center gap-3.5">
              <img 
                src="/logo-wellness.jpg.jpg" 
                alt="Logo Wellness" 
                className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-[#E8829C]/40 grayscale-[30%]" 
              />
              <h3 className="text-xl font-extrabold text-white">
                Wellness Web App — Movimiento & Vida Consciente
              </h3>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              Espacio en desarrollo enfocado en pausas activas, rutinas adaptadas y recetas saludables para el bienestar integral del equipo de trabajo y emprendedores.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">En Fase de Construcción:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Salas virtuales para clases y pausas activas.</li>
                <li>Recetas y gastronomía saludable sin sobrecarga.</li>
                <li>Módulos de descanso e integración diaria.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700/60 text-slate-300 font-bold text-xs rounded-xl text-center shadow border border-slate-600 cursor-not-allowed uppercase tracking-wider"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR (En Desarrollo) */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#2D6A4F]/40 shadow-xl flex flex-col justify-between space-y-5 opacity-90">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-amber-600/80 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wide">
                Oficina 04 — En Desarrollo
              </span>
              <span className="text-xs text-amber-400 font-bold">Próximamente</span>
            </div>

            <div className="flex items-center gap-3.5">
              <img 
                src="/logo-bienestar.png.png" 
                alt="Logo Bienestar" 
                className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-[#2D6A4F] grayscale-[30%]" 
              />
              <h3 className="text-xl font-extrabold text-white">
                Bienestar — Mensajería & Shopping PYME
              </h3>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              App interactiva de comunicación, recordatorios y conexión comercial directa entre clientes y emprendimientos recomendados.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#84A59D]">En Fase de Construcción:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Gestión de recordatorios y agenda personal.</li>
                <li>Marketplace y vitrina comercial interactiva.</li>
                <li>Canal directo de consultas y comunicación.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700/60 text-slate-300 font-bold text-xs rounded-xl text-center shadow border border-slate-600 cursor-not-allowed uppercase tracking-wider"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* MÁS APLICACIONES & VITRINAS EN DESARROLLO */}
      <section className="max-w-7xl mx-auto px-4 pb-16 space-y-6">
        <div className="text-center space-y-2">
          <span className="bg-amber-600/20 text-amber-400 border border-amber-500/40 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            Nuevas Vitrinas & Alianzas Comercializadoras
          </span>
          <h3 className="text-xl md:text-2xl font-black text-white">
            Más Aplicaciones en Desarrollo para PYMEs
          </h3>
          <p className="text-xs md:text-sm text-[#84A59D] max-w-2xl mx-auto">
            Ecosistema en expansión de vitrinas temáticas y aplicaciones colaborativas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* P@pitos Luchones */}
          <div className="bg-[#1A2822] p-5 rounded-2xl border border-amber-500/40 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                En Desarrollo
              </span>
            </div>
            <h4 className="font-extrabold text-base text-white">P@pitos Luchones</h4>
            <p className="text-xs text-[#D4E0D9]">
              Vitrina digital y comunidad de apoyo para emprendedores y comercios independientes independientes.
            </p>
          </div>

          {/* Nvikingos */}
          <div className="bg-[#1A2822] p-5 rounded-2xl border border-amber-500/40 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                En Desarrollo
              </span>
            </div>
            <h4 className="font-extrabold text-base text-white">Nvikingos</h4>
            <p className="text-xs text-[#D4E0D9]">
              Catálogo visual y tienda interactiva temática para productos artesanales y marcas con identidad.
            </p>
          </div>

          {/* Solos Trueques */}
          <div className="bg-[#1A2822] p-5 rounded-2xl border border-amber-500/40 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                En Desarrollo
              </span>
            </div>
            <h4 className="font-extrabold text-base text-white">Solos Trueques</h4>
            <p className="text-xs text-[#D4E0D9]">
              Red colaborativa B2B de intercambio directo de servicios y productos entre emprendedores.
            </p>
          </div>

          {/* Todo Aventura */}
          <div className="bg-[#1A2822] p-5 rounded-2xl border border-amber-500/40 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full uppercase">
                En Desarrollo
              </span>
            </div>
            <h4 className="font-extrabold text-base text-white">Todo Aventura</h4>
            <p className="text-xs text-[#D4E0D9]">
              Vitrina comercial para emprendimientos de turismo, recreación, deporte y actividades al aire libre.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
