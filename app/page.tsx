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
  const [dropdownSalasOpen, setDropdownSalasOpen] = useState<boolean>(false);
  const [dropdownCitasOpen, setDropdownCitasOpen] = useState<boolean>(false);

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
      id: 'bienestar-comunidad',
      nombre: 'Sabiduría Ancestral / Bienestar',
      subtitulo: 'Comunidad Inclusiva y Fitoterapia Nativa',
      logo: '/logo-bienestar.png.png',
      oficinaNum: 'Oficina Virtual 04',
      leyes: ['Fitoterapia Nativa', 'Red de Apoyo PYME'],
      descripcionCorta: 'Comunidad interactiva de descanso, botiquín natural y vitrina de comercio justo.',
      descripcionLarga: 'Espacio comunitario de contención y descanso con el Módulo Morfeo, guía de fitoterapia nativa chilena y vitrina interactiva para emprendedores de productos saludables.',
      serviciosClave: ['Módulo Morfeo (Higiene del Sueño)', 'Guía de Plantas Medicinales', 'Vitrina de Comercio Justo'],
      beneficios: ['Mejora comprobada del descanso', 'Conexión con la sabiduria ancestral', 'Apoyo directo a pequeños productores'],
      enConstruccion: true,
    },
  ];

  const alianzasPyme = [
    { nombre: 'P@pitos Luchones', rubro: 'Comunidad & Crianza Respetuosa', descripcion: 'Espacio de orientación familiar y apoyo mutuo.' },
    { nombre: 'Nvikingos', rubro: 'Gastronomía & Nutrición Proteica', descripcion: 'Alimentación saludable y consciente para deportistas.' },
    { nombre: 'Solos Trueques', rubro: 'Economía Circular & Sustentabilidad', descripcion: 'Plataforma de intercambio justo de bienes y servicios.' },
    { nombre: 'Todo Aventura', rubro: 'Turismo Inclusivo & Naturaleza', descripcion: 'Rutas accesibles para personas neurodivergentes.' },
  ];

  const obtenerEnlacePortal = (id: string, mode: 'oficina' | 'agendar' = 'oficina'): string => {
    const portal = portales.find((p) => p.id === id);
    const nombreApp = portal ? portal.nombre : 'ASL Ideas SpA';
    const logoApp = portal ? portal.logo : '/logo-asl.png.png';

    if (mode === 'agendar') {
      return `/contacto?asunto=Reunión B2B - ${encodeURIComponent(nombreApp)}`;
    }
    return `/sala-virtual?app=${encodeURIComponent(nombreApp)}&logo=${encodeURIComponent(logoApp)}`;
  };

  return (
    <main className={`min-h-screen transition-colors duration-300 font-sans ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#121E19] text-white'}`}>
      
      {/* BARRA SUPERIOR ESTRUCTURADA */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${modoCalma ? 'bg-[#FAF8F5]/95 border-[#97A884]/30' : 'bg-[#1A2822]/95 border-[#2D6A4F]/40'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* LOGO INSTITUCIONAL DE CABECERA (1.3 cm = 52px) */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo-asl.png.png" 
              alt="Logo ASL Ideas SpA" 
              className="w-[52px] h-[52px] object-contain rounded-2xl bg-white p-1 shadow-md border border-[#E8829C]/40" 
            />
            <div>
              <h1 className={`text-xl md:text-2xl font-black tracking-tight ${modoCalma ? 'text-[#1B4D3E]' : 'text-[#E8829C]'}`}>
                ASL Ideas SpA
              </h1>
              <p className={`text-xs font-medium ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
                Visualización, Diseño & Desarrollo de Aplicaciones a Medida
              </p>
            </div>
          </div>

          {/* BOTONES PRINCIPALES Y NAVEGACIÓN */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-4 py-2 text-xs font-bold rounded-xl border transition shadow-sm ${
                modoCalma 
                  ? 'bg-[#CDD6A9] text-[#1B4D3E] border-[#97A884] hover:bg-[#b8c292]' 
                  : 'bg-[#1A2822] text-[#FFE29A] border-[#2D6A4F] hover:bg-[#253A30]'
              }`}
            >
              {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
            </button>

            {/* DROPDOWN SALAS VIRTUALES */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDropdownSalasOpen(!dropdownSalasOpen);
                  setDropdownCitasOpen(false);
                }}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl border transition shadow-md flex items-center gap-1.5 ${
                  modoCalma 
                    ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] hover:bg-[#2D6A4F]' 
                    : 'bg-[#E8829C] text-slate-900 border-[#E8829C] hover:bg-[#d8708c]'
                }`}
              >
                Ingresar a Sala ▾
              </button>

              {dropdownSalasOpen && (
                <div className={`absolute right-0 mt-2 w-64 rounded-2xl border shadow-xl py-2 z-50 ${modoCalma ? 'bg-white border-[#97A884]/60 text-[#2C3E35]' : 'bg-[#1A2822] border-[#2D6A4F] text-white'}`}>
                  {portales.map((portal) => (
                    <Link
                      key={`sala-${portal.id}`}
                      href={obtenerEnlacePortal(portal.id, 'oficina')}
                      onClick={() => setDropdownSalasOpen(false)}
                      className={`block px-4 py-2.5 text-xs font-semibold transition border-b last:border-b-0 ${
                        modoCalma ? 'hover:bg-[#FAF8F5] text-[#1B4D3E] border-slate-100' : 'hover:bg-[#121E19] text-slate-200 border-slate-800'
                      }`}
                    >
                      {portal.nombre}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* DROPDOWN CITAS B2B */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDropdownCitasOpen(!dropdownCitasOpen);
                  setDropdownSalasOpen(false);
                }}
                className={`px-4 py-2 text-xs font-extrabold rounded-xl border transition shadow-md flex items-center gap-1.5 ${
                  modoCalma 
                    ? 'bg-[#DC8D6C] text-white border-[#DC8D6C] hover:bg-[#c97b5a]' 
                    : 'bg-[#2D6A4F] text-white border-[#2D6A4F] hover:bg-[#255740]'
                }`}
              >
                Agenda B2B ▾
              </button>

              {dropdownCitasOpen && (
                <div className={`absolute right-0 mt-2 w-64 rounded-2xl border shadow-xl py-2 z-50 ${modoCalma ? 'bg-white border-[#97A884]/60 text-[#2C3E35]' : 'bg-[#1A2822] border-[#2D6A4F] text-white'}`}>
                  {portales.map((portal) => (
                    <Link
                      key={`cita-${portal.id}`}
                      href={obtenerEnlacePortal(portal.id, 'agendar')}
                      onClick={() => setDropdownCitasOpen(false)}
                      className={`block px-4 py-2.5 text-xs font-semibold transition border-b last:border-b-0 ${
                        modoCalma ? 'hover:bg-[#FAF8F5] text-[#1B4D3E] border-slate-100' : 'hover:bg-[#121E19] text-slate-200 border-slate-800'
                      }`}
                    >
                      Reunión con {portal.nombre}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/admin"
              className={`px-3 py-2 text-xs font-bold rounded-xl border transition ${
                modoCalma 
                  ? 'bg-[#FAF8F5] text-[#52796F] border-[#97A884]/60 hover:bg-white' 
                  : 'bg-[#121E19] text-slate-300 border-slate-700 hover:bg-[#1A2822]'
              }`}
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* BANNER PROPUESTA DE VALOR (LEY TEA N° 21.545) */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className={`inline-block border text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider ${
          modoCalma 
            ? 'bg-[#CDD6A9]/40 text-[#1B4D3E] border-[#97A884]' 
            : 'bg-[#E8829C]/20 text-[#E8829C] border-[#E8829C]/40'
        }`}>
          TECNOLOGÍA CON ALMA & EMPATÍA | BAJA CARGA SENSORIAL (LEY TEA N° 21.545)
        </span>
        <h2 className={`text-2xl md:text-4xl font-black max-w-4xl mx-auto leading-tight ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
          Diseñamos y desarrollamos soluciones tecnológicas amables y herramientas digitales a medida para emprendedores, PYMEs y comercios asociados.
        </h2>
        <p className={`text-sm md:text-base max-w-3xl mx-auto leading-relaxed font-medium ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
          ASL Ideas SpA Casa Matriz combina diseño gráfico de alta sensibilidad visual con ingeniería de software accesible. Aunque nacimos impulsando el ecosistema de la salud y el bienestar integrativo, creamos plataformas e interfaces visuales adaptadas para potenciar negocios en cualquier área del mercado.
        </p>
      </section>

      {/* SECCIÓN DE LAS 4 OFICINAS VIRTUALES */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {portales.map((portal) => (
          <div
            key={portal.id}
            className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-6 transition-all ${
              modoCalma 
                ? 'bg-white border-[#E6C693]/80 hover:border-[#97A884]' 
                : 'bg-[#1A2822] border-[#2D6A4F] hover:border-[#E8829C]'
            }`}
          >
            <div className="space-y-4">
              {/* HEADER DE TARJETA CON LOGO CALIBRADO A 1.0 cm (40px) */}
              <div className="flex items-center justify-between gap-3">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                  modoCalma 
                    ? 'bg-[#1B4D3E] text-white' 
                    : 'bg-[#2D6A4F] text-white'
                }`}>
                  {portal.oficinaNum}
                </span>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                    portal.enConstruccion
                      ? 'bg-[#FFE29A] text-[#8A5A00] border-[#E6C693]'
                      : 'bg-[#CDD6A9] text-[#1B4D3E] border-[#97A884]'
                  }`}>
                    {portal.enConstruccion ? 'En Construcción' : 'Oficina Activa'}
                  </span>
                  
                  {/* LOGO DE TARJETA EN EXACTOS 40px (1.0 cm) */}
                  <img 
                    src={portal.logo} 
                    alt={`Logo ${portal.nombre}`} 
                    className="w-10 h-10 object-contain rounded-xl bg-white p-1 border shadow-sm"
                  />
                </div>
              </div>

              {/* TÍTULO Y DESCRIPCIÓN */}
              <div>
                <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
                  {portal.nombre}
                </h3>
                <p className={`text-xs font-bold mt-0.5 ${modoCalma ? 'text-[#8A5A00]' : 'text-[#E8829C]'}`}>
                  {portal.subtitulo}
                </p>
              </div>

              <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
                {portal.descripcionLarga}
              </p>

              {/* LEYES Y BENEFICIOS */}
              <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma 
                  ? 'bg-[#FAF8F5] border-[#E6C693]/60' 
                  : 'bg-[#121E19] border-[#2D6A4F]/60'
              }`}>
                <h4 className={`font-bold ${modoCalma ? 'text-[#1B4D3E]' : 'text-[#E8829C]'}`}>
                  Marco Normativo & Servicios:
                </h4>
                <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
                  {portal.serviciosClave.map((servicio, idx) => (
                    <li key={idx}>{servicio}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* BOTÓN DE INGRESO A LA SALA */}
            <Link
              href={obtenerEnlacePortal(portal.id, 'oficina')}
              className={`w-full py-3.5 font-extrabold text-xs rounded-2xl transition text-center shadow-lg block uppercase tracking-wider ${
                portal.enConstruccion
                  ? modoCalma 
                    ? 'bg-[#CDD6A9] text-[#1B4D3E] hover:bg-[#b8c292]' 
                    : 'bg-[#52796F] text-white hover:bg-[#2D6A4F]'
                  : modoCalma 
                    ? 'bg-[#1B4D3E] text-white hover:bg-[#2D6A4F]' 
                    : 'bg-[#E8829C] text-slate-900 hover:bg-[#d8708c]'
              }`}
            >
              Ingresar a {portal.nombre}
            </Link>
          </div>
        ))}
      </section>

      {/* SECCIÓN PRÓXIMAS ALIANZAS PYME */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="text-center mb-8">
          <h3 className={`text-xl md:text-2xl font-black ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
            Próximas Alianzas PYME & Comercio Asociado
          </h3>
          <p className={`text-xs md:text-sm mt-1 ${modoCalma ? 'text-[#52796F]' : 'text-slate-400'}`}>
            Espacios adaptados para visibilización e integración laboral inclusiva.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {alianzasPyme.map((alianza, index) => (
            <div 
              key={index}
              className={`p-5 rounded-2xl border transition shadow-md flex flex-col justify-between ${
                modoCalma 
                  ? 'bg-white border-[#97A884]/40 hover:border-[#1B4D3E]' 
                  : 'bg-[#1A2822] border-[#2D6A4F]/60 hover:border-[#E8829C]'
              }`}
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-[#E8829C]/20 text-[#E8829C] rounded-md">
                  Alianza PYME
                </span>
                <h4 className={`text-base font-bold mt-2 ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
                  {alianza.nombre}
                </h4>
                <p className="text-[11px] font-medium text-[#8A5A00] mt-0.5">
                  {alianza.rubro}
                </p>
                <p className={`text-xs mt-2 ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
                  {alianza.descripcion}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[10px] font-semibold text-slate-400">
                Integración en progreso
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
