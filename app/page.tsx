'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface PortalOficina {
  id: string;
  nombre: string;
  subtitulo: string;
  logo: string;
  oficinaNum: string;
  leyes: string[];
  descripcionCorta: string;
  descripcionLarga: string;
  serviciosClave: string[];
  beneficios: string[];
  enConstruccion: boolean;
}

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState<boolean>(true);

  const portales: PortalOficina[] = [
    {
      id: 'asl-ideas-b2b',
      nombre: 'ASL Ideas SpA',
      subtitulo: 'Casa Matriz - Desarrollo B2B y Licencias Inclusivas',
      logo: '/logo-asl.png.png',
      oficinaNum: 'Oficina Virtual 01',
      leyes: ['Ley TEA N° 21.545', 'Accesibilidad Cognitiva UI/UX'],
      descripcionCorta: 'Centro de innovación y gestión corporativa B2B en salud digital accesible.',
      descripcionLarga: 'Especialistas en desarrollo de software accesible a medida para municipalidades, empresas e instituciones de salud. Creamos vitrinas virtuales y entornos digitales amables con baja carga sensorial.',
      serviciosClave: ['Licencias B2B de Software', 'Vitrinas Virtuales PYME', 'Consultoría UI/UX en Ley TEA'],
      beneficios: ['Entornos de baja carga sensorial', 'Integración ágil con Supabase', 'Cumplimiento normativo estricto'],
      enConstruccion: false,
    },
    {
      id: 'lawenmoll-salud',
      nombre: 'LAWENMOLL',
      subtitulo: 'Salud Integrativa y Fichas Clínicas Protegidas',
      logo: '/logo-lawenmoll.jpg.png',
      oficinaNum: 'Oficina Virtual 02',
      leyes: ['Ley N° 21.663 - Ciberseguridad', 'Ficha Clínica SOAP'],
      descripcionCorta: 'Evaluación metabólica inteligente y gestión clínica encriptada de nivel médico.',
      descripcionLarga: 'Plataforma para el diagnóstico preventivo y acompañamiento en enfermedades crónicas no transmisibles. Permite realizar tests de composición metabólica, emisión de reportes y consultas con terapeutas.',
      serviciosClave: ['Test de Bienestar Inteligente', 'Fichas SOAP Encriptadas', 'Telemedicina Integrativa'],
      beneficios: ['Datos de salud protegidos (Ley N° 21.663)', 'Seguimiento metabólico personalizado', 'Atención personalizada sin estrés'],
      enConstruccion: false,
    },
    {
      id: 'wellness-web-app',
      nombre: 'Wellness Web App',
      subtitulo: 'Movimiento Adaptado y Pausas Activas',
      logo: '/logo-wellness.jpg.jpg',
      oficinaNum: 'Oficina Virtual 03',
      leyes: ['Movimiento Sin Impacto', 'Salas Interactivas Temáticas'],
      descripcionCorta: 'Salas virtuales en vivo y videoteca de entrenamiento adaptado sin impacto articular.',
      descripcionLarga: 'Espacio enfocado en la reducción del cortisol urbano y la activación física amable. Diseñado para personas con sobrepeso, dolor articular o movilidad reducida mediante salas interactivas.',
      serviciosClave: ['Salas Virtuales Temáticas', 'Ejercicios Adaptados Sin Salto', 'Cocina Demostrativa'],
      beneficios: ['Reducción efectiva del cortisol', 'Entrenamiento amable sin lesiones', 'Videoteca 24/7 disponible'],
      enConstruccion: true,
    },
    {
      id: 'sabiduria-ancestral',
      nombre: 'Sabiduría Ancestral',
      subtitulo: 'Comunidad Inclusiva y Fitoterapia Nativa',
      logo: '/logo-bienestar.png.png',
      oficinaNum: 'Oficina Virtual 04',
      leyes: ['Patrimonio Etnobotánico', 'Bienestar Holístico Inclusivo'],
      descripcionCorta: 'Red de apoyo comunitario y aprendizaje integrativo de medicina natural.',
      descripcionLarga: 'Plataforma comunitaria dedicada al rescate de saberes botánicos ancestrales y formulaciones botánicas amables. Fomenta hábitos de vida conscientes en armonía con el entorno.',
      serviciosClave: ['Guías Botánicas Interactivas', 'Cursos de Fitoterapia Nativa', 'Encuentros Comunitarios Virtuales'],
      beneficios: ['Conexión con medicina natural', 'Espacios inclusivos sin sobreestimulación', 'Comunidad de aprendizaje activo'],
      enConstruccion: true,
    },
  ];

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#121E19] text-white'}`}>
      {/* Header Principal */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#97A884]/30">
        <div className="flex items-center gap-3">
          <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-12 h-12 object-contain rounded-2xl bg-white p-1 shadow-md border border-[#E6C693]" />
          <div>
            <h1 className={`text-xl md:text-2xl font-black tracking-tight ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
              ASL Ideas SpA
            </h1>
            <p className={`text-xs font-semibold ${modoCalma ? 'text-[#DC8D6C]' : 'text-[#FFE29A]'}`}>
              TECNOLOGÍA CON ALMA & EMPATÍA | BAJA CARGA SENSORIAL (LEY TEA N° 21.545)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition shadow-sm border ${
              modoCalma
                ? 'bg-[#CDD6A9] text-[#1B4D3E] border-[#97A884] hover:bg-[#b8c292]'
                : 'bg-[#1A2822] text-[#FFE29A] border-[#2D6A4F] hover:bg-[#253A30]'
            }`}
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className={`px-4 py-2 text-xs font-bold rounded-xl transition shadow-md flex items-center gap-2 border ${
              modoCalma
                ? 'bg-[#DC8D6C] text-white border-[#DC8D6C] hover:bg-[#c97b5a]'
                : 'bg-[#2D6A4F] text-white border-[#2D6A4F] hover:bg-[#255740]'
            }`}
          >
            📹 Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor Oficial */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider border ${
          modoCalma
            ? 'bg-[#CDD6A9]/40 text-[#1B4D3E] border-[#97A884]'
            : 'bg-[#DC8D6C]/20 text-[#FFE29A] border-[#DC8D6C]/40'
        }`}>
          ASL IDEAS SPA — CASA MATRIZ
        </span>
        <h2 className={`text-2xl md:text-4xl font-black max-w-4xl mx-auto leading-tight ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
          Visualización, Diseño y Desarrollo de Apps para PYMEs y Comercio Asociado
        </h2>
        <p className={`text-xs md:text-sm max-w-4xl mx-auto leading-relaxed font-medium ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
          Diseñamos y desarrollamos soluciones tecnológicas amables y herramientas digitales a medida para emprendedores, PYMEs y comercios. ASL Ideas SpA Casa Matriz combina diseño gráfico de alta sensibilidad visual con ingeniería de software accesible. Aunque nacimos impulsando el ecosistema de la salud y el bienestar integrativo, creamos plataformas e interfaces visuales adaptadas para potenciar negocios en cualquier área del mercado.
        </p>

        {/* Misión y Visión Casa Matriz */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-left max-w-5xl mx-auto">
          <div className={`p-6 rounded-2xl border shadow-sm space-y-2 ${modoCalma ? 'bg-white border-[#E6C693]' : 'bg-[#1A2822] border-[#2D6A4F]'}`}>
            <h3 className={`text-base font-bold ${modoCalma ? 'text-[#DC8D6C]' : 'text-[#FFE29A]'}`}>Nuestra Misión</h3>
            <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-[#2C3E35]' : 'text-slate-200'}`}>
              Diseñar aplicaciones web y móviles amables con baja carga sensorial, adaptadas a personas con neurodivergencias y neurotípicas, otorgando a distintas áreas mayor visibilidad con las herramientas digitales e integrar a personas con discapacidad al mundo laboral.
            </p>
          </div>
          <div className={`p-6 rounded-2xl border shadow-sm space-y-2 ${modoCalma ? 'bg-white border-[#E6C693]' : 'bg-[#1A2822] border-[#2D6A4F]'}`}>
            <h3 className={`text-base font-bold ${modoCalma ? 'text-[#DC8D6C]' : 'text-[#FFE29A]'}`}>Nuestra Visión</h3>
            <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-[#2C3E35]' : 'text-slate-200'}`}>
              Ser la empresa líder en soluciones tecnológicas accesibles para personas neurodivergentes y con discapacidad, dando trabajo y visibilidad a distintas empresas y dando soluciones a distintas problemáticas que enfrentamos como sociedad a través del diseño, tecnología, conectando personas y emprendedores, bajo estándares de ciberseguridad de la Ley N° 21.663.
            </p>
          </div>
        </div>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {portales.map((portal) => (
          <div
            key={portal.id}
            className={`p-6 rounded-3xl border-2 shadow-lg flex flex-col justify-between space-y-5 transition-all ${
              modoCalma
                ? 'bg-white border-[#E6C693] hover:border-[#97A884]'
                : 'bg-[#1A2822] border-[#2D6A4F] hover:border-[#DC8D6C]'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                  modoCalma
                    ? 'bg-[#1B4D3E] text-white'
                    : 'bg-[#2D6A4F] text-white'
                }`}>
                  {portal.oficinaNum}
                </span>
                <span className={`text-xs font-bold border px-2.5 py-0.5 rounded-full ${
                  portal.enConstruccion
                    ? modoCalma ? 'bg-[#FFE29A] text-[#8A5A00] border-[#E6C693]' : 'bg-[#FFE29A]/20 text-[#FFE29A] border-[#FFE29A]/40'
                    : modoCalma ? 'bg-[#CDD6A9] text-[#1B4D3E] border-[#97A884]' : 'bg-[#1B4D3E]/40 text-[#CDD6A9] border-[#2D6A4F]'
                }`}>
                  {portal.enConstruccion ? '🔨 En Construcción' : '✅ Operativa'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={portal.logo}
                  alt={`Logo ${portal.nombre}`}
                  className="w-10 h-10 object-contain rounded-xl bg-white p-1 border border-[#E6C693] shadow-sm"
                />
                <div>
                  <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
                    {portal.nombre}
                  </h3>
                  <p className={`text-xs font-semibold ${modoCalma ? 'text-[#DC8D6C]' : 'text-[#FFE29A]'}`}>
                    {portal.subtitulo}
                  </p>
                </div>
              </div>

              <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
                {portal.descripcionLarga}
              </p>

              <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma
                  ? 'bg-[#FAF8F5] border-[#E6C693]/60'
                  : 'bg-[#121E19] border-[#2D6A4F]/60'
              }`}>
                <h4 className={`font-bold ${modoCalma ? 'text-[#1B4D3E]' : 'text-[#FFE29A]'}`}>
                  🌱 Leyes & Estándares:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {portal.leyes.map((ley, idx) => (
                    <span key={idx} className="bg-white/80 border border-slate-300 px-2 py-0.5 rounded text-[11px] text-slate-700">
                      {ley}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href={`/sala-virtual?app=${encodeURIComponent(portal.nombre)}`}
              className={`w-full py-3 font-bold text-xs rounded-xl transition text-center shadow-md block ${
                portal.enConstruccion
                  ? modoCalma
                    ? 'bg-[#CDD6A9] text-[#1B4D3E] hover:bg-[#b8c292]'
                    : 'bg-[#52796F] text-white hover:bg-[#2D6A4F]'
                  : modoCalma
                    ? 'bg-[#1B4D3E] text-white hover:bg-[#2D6A4F]'
                    : 'bg-[#DC8D6C] text-white hover:bg-[#c97b5a]'
              }`}
            >
              Ingresar a {portal.nombre}
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}
