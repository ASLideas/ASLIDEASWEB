'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#0F172A] text-white'}`}>
      {/* Header Principal */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/30">
        <div className="flex items-center gap-4">
          <img
            src="/logo-asl.png.png"
            alt="Logo ASL Ideas SpA"
            className="w-16 h-16 object-contain rounded-2xl bg-white p-1.5 shadow-lg border-2 border-[#B08D4B]/40"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#2D6A4F] dark:text-[#84A59D]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs text-slate-300">
              Diseño y Vitrinas Virtuales para PYMEs & Desarrollo Accesible
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#1B4D3E] text-white border border-[#B08D4B]/40 hover:bg-[#2D6A4F] transition shadow-sm"
          >
            {modoCalma ? 'Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#E8829C] text-white hover:bg-[#d66d87] transition shadow-md block"
          >
            Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className="bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block">
          Plataforma Visual & Soluciones Accesibles para PYMEs
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white max-w-4xl mx-auto leading-tight">
          Diseño y Vitrinas Virtuales para PYMEs y Comercios Asociados
        </h2>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Diseñamos y desarrollamos soluciones tecnológicas amables e interfaces visuales a medida para potenciar emprendedores, PYMEs y comercios en cualquier área del mercado. ASL Ideas SpA combina diseño gráfico de alta sensibilidad visual con ingeniería de software accesible, adaptada para personas neurodivergentes y neurotípicas.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales Principales */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA (Casa Matriz) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/logo-asl.png.png" alt="Logo ASL Ideas" className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-md border border-slate-600" />
                <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Oficina 01
                </span>
              </div>
              <span className="text-xs text-[#B08D4B] font-bold">Casa Matriz & Desarrollo PYME</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              ASL Ideas SpA — Casa Matriz & Vitrinas Virtuales
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Quiénes Somos:</strong> Fundados por una Diseñadora Gráfica con neurodivergencia (TEA 1 / TDAH), creamos desarrollo de software, plataformas visuales y soluciones accesibles para comercios e instituciones.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Servicios & Desarrollo a la Medida:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li><strong>Vitrinas Virtuales:</strong> Plataformas interactivas para exhibición y venta de productos.</li>
                <li><strong>Diseño Accesible:</strong> Interfaces sin sobrecarga sensorial para público diverso.</li>
                <li><strong>Integración B2B:</strong> Redes comerciales y herramientas de agendamiento.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA"
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block border border-[#B08D4B]/30"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL (Servicios Integrativos & Comercio) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-md border border-slate-600" />
                <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Oficina 02
                </span>
              </div>
              <span className="text-xs text-[#B08D4B] font-bold">Gestión Visual & Integración</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              LAWENMOLL — Vitrina de Servicios & Plataforma B2B
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Plataforma visual e interfaz accesible diseñada para gestionar vitrinas de servicios, formularios interactivos y agendamiento para profesionales e instituciones.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Características Principales:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Catálogos interactivos con gestión visual avanzada.</li>
                <li>Agendamiento y salas de reunión B2B amables.</li>
                <li>Fichas digitales estructuradas y personalizables.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block border border-[#B08D4B]/30"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP (En Desarrollo) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-amber-500/40 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness Web App" className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-md border border-slate-600" />
                <span className="bg-amber-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  En Desarrollo
                </span>
              </div>
              <span className="text-xs text-amber-400 font-bold">Próximamente</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Wellness Web App — Movimiento Adaptado & Gastronomía Consciente
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Espacio visual e interactivo en desarrollo para conectar movimiento, cocina saludable y pausas activas para comercios y usuarios.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-amber-400">En Desarrollo:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Plataforma en proceso de diseño visual y maquetación.</li>
                <li>Integración de vitrinas de profesores y especialistas.</li>
                <li>Módulos de pausas activas para entornos laborales.</li>
              </ul>
            </div>
          </div>
          <button
            type="button"
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center shadow block border border-slate-600"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR (En Desarrollo) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-amber-500/40 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-md border border-slate-600" />
                <span className="bg-amber-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  En Desarrollo
                </span>
              </div>
              <span className="text-xs text-amber-400 font-bold">Próximamente</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Bienestar — App de Mensajería & Shopping PYME
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              App interactiva de comunicación, hábitos y marketplace para conectar usuarios con comercios asociados y PYMEs locales.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-amber-400">En Desarrollo:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Marketplace e integración comercial PYME.</li>
                <li>Módulos de comunicación y recordatorios.</li>
                <li>Canal directo para emprendedores y clientes.</li>
              </ul>
            </div>
          </div>
          <button
            type="button"
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center shadow block border border-slate-600"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* Sección Adicional: Más Aplicaciones & Ecosistema de Vitrinas PYME */}
      <section className="max-w-7xl mx-auto px-4 pb-16 space-y-6">
        <div className="text-center space-y-2 border-t border-slate-800 pt-10">
          <span className="bg-[#1B4D3E]/40 text-[#84A59D] border border-[#2D6A4F]/50 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            Nuevas Plataformas & Aplicaciones PYME
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-white">
            Más Aplicaciones en Desarrollo & Vitrinas Asociadas
          </h3>
          <p className="text-xs md:text-sm text-slate-300 max-w-2xl mx-auto">
            Expandimos el ecosistema con nuevas vitrinas digitales e interfaces adaptadas para comunidades, comercios y emprendimientos temáticos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* App 01: P@pitos luchones */}
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 hover:border-[#E8829C]/50 transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-full uppercase">
                  En Desarrollo
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Comunidad PYME</span>
              </div>
              <h4 className="text-lg font-bold text-white">P@pitos Luchones</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Plataforma y vitrina virtual para emprendedores, padres trabajadores y comercios familiares independientes.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="w-full py-2 bg-slate-700 text-slate-400 text-xs font-bold rounded-lg cursor-not-allowed"
            >
              Próximamente
            </button>
          </div>

          {/* App 02: Nvikingos */}
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 hover:border-[#E8829C]/50 transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-full uppercase">
                  En Desarrollo
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Tienda & Marca</span>
              </div>
              <h4 className="text-lg font-bold text-white">Nvikingos</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Vitrina interactiva y catálogo comercial enfocado en productos temáticos, diseño e identidad artesanal.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="w-full py-2 bg-slate-700 text-slate-400 text-xs font-bold rounded-lg cursor-not-allowed"
            >
              Próximamente
            </button>
          </div>

          {/* App 03: solos trueques */}
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 hover:border-[#E8829C]/50 transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-full uppercase">
                  En Desarrollo
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Intercambio B2B</span>
              </div>
              <h4 className="text-lg font-bold text-white">Solos Trueques</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Plataforma colaborativa de economía circular y trueque directo de bienes y servicios entre PYMEs.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="w-full py-2 bg-slate-700 text-slate-400 text-xs font-bold rounded-lg cursor-not-allowed"
            >
              Próximamente
            </button>
          </div>

          {/* App 04: todo aventura */}
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 hover:border-[#E8829C]/50 transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-full uppercase">
                  En Desarrollo
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Turismo & Recreación</span>
              </div>
              <h4 className="text-lg font-bold text-white">Todo Aventura</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Vitrina digital para tour operadores, actividades al aire libre y servicios de entretenimiento accesible.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="w-full py-2 bg-slate-700 text-slate-400 text-xs font-bold rounded-lg cursor-not-allowed"
            >
              Próximamente
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}
