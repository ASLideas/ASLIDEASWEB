'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#121E19] text-[#FAF8F5]'}`}>
      {/* Header Principal con Logo Proporcionado */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/40">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white p-1.5 shadow-lg border-2 border-[#E8829C] flex items-center justify-center flex-shrink-0">
            <img src="/logo-asl.png.png" alt="ASL Ideas SpA Logo" className="w-full h-full object-contain rounded-full" />
          </div>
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
          Desarrollo y soluciones accesibles para PYME y comercio asociado
        </h2>

        <p className="text-sm md:text-base text-[#D4E0D9] max-w-4xl mx-auto leading-relaxed bg-[#1A2822]/90 p-6 rounded-2xl border border-[#2D6A4F]/50 shadow-xl">
          Desarrollamos soluciones tecnológicas amables diseñadas por y para personas con neurodivergencia y condiciones crónicas de salud, unificando el sistema metabólico, el movimiento adaptado y la sabiduría preventiva. <strong>ASL Ideas SpA Casa Matriz</strong> es la creadora de las aplicaciones del ecosistema, desarrolladora de soluciones a medida para el emprendedor.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales - Estilo Tarjetas de Referencia */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#E8829C]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Cabecera con Logo Circular Ampliado según Foto de Referencia */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white p-2 border-2 border-[#E8829C] shadow-md flex items-center justify-center flex-shrink-0">
                  <img src="/logo-asl.png.png" alt="Logo ASL Ideas" className="w-full h-full object-contain rounded-full" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase text-[#E8829C] tracking-wider block">
                    OFICINA VIRTUAL 01
                  </span>
                  <h3 className="text-xl font-black text-white leading-snug">
                    ASL Ideas SpA
                  </h3>
                  <p className="text-[11px] font-bold uppercase text-[#84A59D] tracking-tight">
                    CASA MATRIZ - DESARROLLO B2B Y LICENCIAS INCLUSIVAS
                  </p>
                </div>
              </div>
              <span className="bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-[10px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap">
                Oficina Oficial Activa
              </span>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              Empresa dedicada al diseño y desarrollo de aplicaciones web y móviles accesibles para PYMEs, comercio asociado y emprendedores. Soluciones a medida con baja carga sensorial y cumplimiento Ley TEA N° 21.545.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C] uppercase text-[11px]">SERVICIOS Y MÓDULOS CLAVE:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Diseño y desarrollo de apps a medida para tu emprendimiento.</li>
                <li>Pertenencia a la Red &quot;Cuerpo y Alma&quot; para llegar a más personas.</li>
                <li>Asesoría en accesibilidad cognitiva y Ley N° 21.663.</li>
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

        {/* OFICINA 02: LAWENMOLL */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#2D6A4F] shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Cabecera con Logo Circular Ampliado según Foto de Referencia */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white p-2 border-2 border-[#2D6A4F] shadow-md flex items-center justify-center flex-shrink-0">
                  <img src="/logo-lawenmoll.jpg.png" alt="Logo Lawenmoll" className="w-full h-full object-contain rounded-full" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase text-[#84A59D] tracking-wider block">
                    OFICINA VIRTUAL 02
                  </span>
                  <h3 className="text-xl font-black text-white leading-snug">
                    LAWENMOLL
                  </h3>
                  <p className="text-[11px] font-bold uppercase text-[#84A59D] tracking-tight">
                    SALUD INTEGRATIVA Y FICHAS CLÍNICAS PROTEGIDAS
                  </p>
                </div>
              </div>
              <span className="bg-[#2D6A4F]/30 text-[#84A59D] border border-[#2D6A4F]/60 text-[10px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap">
                Oficina Oficial Activa
              </span>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              Plataforma inteligente de evaluación metabólica y seguimiento clínico integrativo, diseñada para conectar pacientes con terapeutas y profesionales de la salud.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#84A59D] uppercase text-[11px]">SERVICIOS Y MÓDULOS CLAVE:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Test Metabólico y Composición Corporal Inteligente.</li>
                <li>Fichas Clínicas SOAP cifradas bajo Ley N° 21.663.</li>
                <li>Telemedicina integrativa con seguimiento continuo.</li>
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

        {/* OFICINA 03: WELLNESS WEB APP */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#E8829C]/40 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white p-2 border-2 border-[#E8829C]/60 shadow-md flex items-center justify-center flex-shrink-0">
                  <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness" className="w-full h-full object-contain rounded-full" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase text-[#E8829C] tracking-wider block">
                    OFICINA VIRTUAL 03
                  </span>
                  <h3 className="text-xl font-black text-white leading-snug">
                    Wellness Web App
                  </h3>
                  <p className="text-[11px] font-bold uppercase text-[#E8829C] tracking-tight">
                    MOVIMIENTO ADAPTADO & NUTRICIÓN CONSCIENTE
                  </p>
                </div>
              </div>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap">
                En Desarrollo
              </span>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              Espacio visual e interactivo para reducir el cortisol con ejercicios sin salto y gastronomía saludable. Salas virtuales en vivo e interacción directa con profesores.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C] uppercase text-[11px]">SERVICIOS Y MÓDULOS EN DESARROLLO:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Conexión en Vivo con Profesores e instructores de salud.</li>
                <li>Visita perfiles públicos para ver rutinas y recetas integrativas.</li>
                <li>Pausas activas y cocina demostrativa sin dietas restrictivas.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700/60 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center uppercase tracking-wider border border-slate-600/40"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR */}
        <div className="bg-[#1A2822] p-6 rounded-3xl border-2 border-[#2D6A4F]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white p-2 border-2 border-[#2D6A4F] shadow-md flex items-center justify-center flex-shrink-0">
                  <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-full h-full object-contain rounded-full" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase text-[#84A59D] tracking-wider block">
                    OFICINA VIRTUAL 04
                  </span>
                  <h3 className="text-xl font-black text-white leading-snug">
                    Bienestar
                  </h3>
                  <p className="text-[11px] font-bold uppercase text-[#84A59D] tracking-tight">
                    MENSAJERÍA, SALUD & SHOPPING PYME
                  </p>
                </div>
              </div>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-extrabold px-2.5 py-1 rounded-full whitespace-nowrap">
                En Desarrollo
              </span>
            </div>

            <p className="text-xs md:text-sm text-[#D4E0D9] leading-relaxed">
              App de comunicación y retroalimentación de salud. Guarda tus horas médicas, agua, estado de ánimo, descanso (Morfeo) y conecta personas naturales con PYMEs asociadas.
            </p>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/50 text-xs space-y-2">
              <h4 className="font-bold text-[#84A59D] uppercase text-[11px]">SERVICIOS Y MÓDULOS EN DESARROLLO:</h4>
              <ul className="space-y-1 text-[#D4E0D9] list-disc list-inside">
                <li>Horas médicas, hidratación, ánimo y descanso Morfeo.</li>
                <li>Chat, Agenda y Shopping para conectar usuarios y PYMEs.</li>
                <li>Espacio para visibilizar y potenciar tus emprendimientos.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700/60 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center uppercase tracking-wider border border-slate-600/40"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* Más Aplicaciones PYME Asociadas */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-[#1A2822]/80 p-6 md:p-8 rounded-3xl border border-[#2D6A4F]/50 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl md:text-2xl font-black text-white">
              Más Aplicaciones & Vitrinas en Desarrollo para PYMEs
            </h3>
            <p className="text-xs md:text-sm text-[#84A59D]">
              Ecosistema de herramientas complementarias para impulsar emprendimientos locales e independientes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/40 space-y-2">
              <span className="text-[10px] font-bold text-[#E8829C] uppercase tracking-wider block">Próximamente</span>
              <h4 className="font-extrabold text-white text-base">P@pitos Luchones</h4>
              <p className="text-xs text-[#D4E0D9]">Comunidad y vitrina comercial para emprendimientos y comercios familiares independizados.</p>
            </div>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/40 space-y-2">
              <span className="text-[10px] font-bold text-[#E8829C] uppercase tracking-wider block">Próximamente</span>
              <h4 className="font-extrabold text-white text-base">Nvikingos</h4>
              <p className="text-xs text-[#D4E0D9]">Tienda interactiva y catálogo visual temático para marcas artesanales y de diseño.</p>
            </div>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/40 space-y-2">
              <span className="text-[10px] font-bold text-[#E8829C] uppercase tracking-wider block">Próximamente</span>
              <h4 className="font-extrabold text-white text-base">Solos Trueques</h4>
              <p className="text-xs text-[#D4E0D9]">Plataforma colaborativa de intercambio comercial B2B e insumos entre PYMEs.</p>
            </div>

            <div className="bg-[#121E19] p-4 rounded-2xl border border-[#2D6A4F]/40 space-y-2">
              <span className="text-[10px] font-bold text-[#E8829C] uppercase tracking-wider block">Próximamente</span>
              <h4 className="font-extrabold text-white text-base">Todo Aventura</h4>
              <p className="text-xs text-[#D4E0D9]">Vitrina digital para turismo, recreación al aire libre y actividades de bienestar.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
