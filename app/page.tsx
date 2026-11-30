'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Tipos explícitos de TypeScript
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
      nombre: 'Bienestar / Sabiduría Ancestral',
      subtitulo: 'Fitoterapia Nativa y Comunidad Inclusiva',
      logo: '/logo-bienestar.png.png',
      oficinaNum: 'Oficina Virtual 04',
      leyes: ['Fitoterapia Nativa', 'Comercio Justo PYME'],
      descripcionCorta: 'Red de apoyo comunitario, fitoterapia nativa y herramientas de pausa mental.',
      descripcionLarga: 'Comunidad dedicada a la educación en medicina natural, botiquín ancestral y comercio justo para artesanos y productores locales. Incluye módulos de descanso (Módulo Morfeo).',
      serviciosClave: ['Catálogo de Fitoterapia Nativa', 'Módulo Morfeo (Descanso Guíado)', 'Red Comunitaria PYME'],
      beneficios: ['Conexión con botánica local', 'Espacio seguro e inclusivo', 'Fomento del comercio local'],
      enConstruccion: true,
    },
  ];

  // Función helper con tipos explícitos para id y mode para evitar errores TS7006
  const obtenerEnlacePortal = (id: string, mode: 'oficina' | 'agendar' = 'oficina'): string => {
    const portal = portales.find((p: PortalOficina) => p.id === id);
    const nombreApp = portal ? portal.nombre : 'ASL Ideas SpA';
    const logoApp = portal ? portal.logo : '/logo-asl.png.png';
    const query = `app=${encodeURIComponent(nombreApp)}&logo=${encodeURIComponent(logoApp)}`;
    
    if (mode === 'agendar') {
      return `/sala-virtual?${query}&tab=agendar`;
    }
    return `/sala-virtual?${query}`;
  };

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#E6E7D5] text-[#2C3E35]' : 'bg-[#121E19] text-white'}`}>
      
      {/* Header Principal Responsivo */}
      <header className={`border-b transition-colors ${modoCalma ? 'bg-[#FAF8F5]/90 border-[#97A884]/40' : 'bg-[#1A2822]/90 border-[#2D6A4F]/40'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Corporativo e Identidad */}
          <div className="flex items-center gap-3">
            <div className="w-[52px] h-[52px] rounded-2xl bg-white p-1 shadow-md border border-[#E6C693] flex items-center justify-center">
              <img 
                src="/logo-asl.png.png" 
                alt="Logo ASL Ideas SpA" 
                className="w-full h-full object-contain" 
              />
            </div>
            <div>
              <h1 className={`text-xl md:text-2xl font-black tracking-tight ${modoCalma ? 'text-[#1B4D3E]' : 'text-[#E8829C]'}`}>
                ASL Ideas SpA
              </h1>
              <p className={`text-xs font-bold ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
                Visualización, Diseño & Desarrollo de Aplicaciones a Medida
              </p>
            </div>
          </div>

          {/* Menú de Botones y Accesibilidad */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            
            {/* Botón Modo Calma TEA */}
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-4 py-2 text-xs font-extrabold rounded-xl border transition shadow-sm ${
                modoCalma 
                  ? 'bg-[#CDD6A9] text-[#1B4D3E] border-[#97A884] hover:bg-[#b8c292]' 
                  : 'bg-[#1A2822] text-[#FFE29A] border-[#2D6A4F] hover:bg-[#253A30]'
              }`}
            >
              {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
            </button>

            {/* Menú Desplegable Ingresar a Sala */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDropdownSalasOpen(!dropdownSalasOpen);
                  setDropdownCitasOpen(false);
                }}
                className={`px-4 py-2 text-xs font-black rounded-xl border transition shadow-sm flex items-center gap-1.5 ${
                  modoCalma 
                    ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] hover:bg-[#2D6A4F]' 
                    : 'bg-[#E8829C] text-slate-900 border-[#E8829C] hover:bg-[#d8708c]'
                }`}
              >
                Ingresar a Sala ▾
              </button>

              {dropdownSalasOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#97A884]/40 py-2 z-50">
                  <div className="px-4 py-1.5 text-[10px] font-black text-[#52796F] uppercase border-b border-slate-100">
                    Seleccionar Oficina Virtual
                  </div>
                  {portales.map((portal: PortalOficina) => (
                    <Link
                      key={portal.id}
                      href={obtenerEnlacePortal(portal.id, 'oficina')}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#2C3E35] hover:bg-[#FAF8F5] transition border-b border-slate-50 last:border-0"
                      onClick={() => setDropdownSalasOpen(false)}
                    >
                      <img src={portal.logo} alt={portal.nombre} className="w-5 h-5 object-contain rounded-full bg-slate-100" />
                      <span className="font-bold">{portal.nombre}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Menú Desplegable Agendar Reuniones */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDropdownCitasOpen(!dropdownCitasOpen);
                  setDropdownSalasOpen(false);
                }}
                className={`px-4 py-2 text-xs font-black rounded-xl border transition shadow-sm flex items-center gap-1.5 ${
                  modoCalma 
                    ? 'bg-[#DC8D6C] text-white border-[#DC8D6C] hover:bg-[#c97b5a]' 
                    : 'bg-[#2D6A4F] text-white border-[#2D6A4F] hover:bg-[#255740]'
                }`}
              >
                Agenda de Reuniones ▾
              </button>

              {dropdownCitasOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#97A884]/40 py-2 z-50">
                  <div className="px-4 py-1.5 text-[10px] font-black text-[#52796F] uppercase border-b border-slate-100">
                    Agendar Cita B2B / Consultoría
                  </div>
                  {portales.map((portal: PortalOficina) => (
                    <Link
                      key={`agenda-${portal.id}`}
                      href={obtenerEnlacePortal(portal.id, 'agendar')}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-[#2C3E35] hover:bg-[#FAF8F5] transition border-b border-slate-50 last:border-0"
                      onClick={() => setDropdownCitasOpen(false)}
                    >
                      <img src={portal.logo} alt={portal.nombre} className="w-5 h-5 object-contain rounded-full bg-slate-100" />
                      <span className="font-bold">{portal.nombre}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Enlace Administración */}
            <Link
              href="/admin"
              className={`px-3 py-2 text-xs font-bold rounded-xl border transition ${
                modoCalma 
                  ? 'bg-[#FAF8F5] text-[#52796F] border-[#97A884]/60 hover:bg-white' 
                  : 'bg-[#121E19] text-slate-300 border-slate-700 hover:bg-[#1A2822]'
              }`}
            >
              Administración
            </Link>

          </div>
        </div>
      </header>

      {/* Hero Section & Propuesta de Valor */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className={`inline-block border text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider ${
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

      {/* Cuadrícula de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {portales.map((portal: PortalOficina) => (
          <div
            key={portal.id}
            className={`p-6 rounded-3xl border-2 shadow-lg flex flex-col justify-between space-y-5 transition-all ${
              modoCalma 
                ? 'bg-white border-[#E6C693]/80 hover:border-[#97A884]' 
                : 'bg-[#1A2822] border-[#2D6A4F] hover:border-[#E8829C]'
            }`}
          >
            <div className="space-y-4">
              
              {/* Encabezado Tarjeta */}
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                  modoCalma 
                    ? 'bg-[#1B4D3E] text-white' 
                    : 'bg-[#2D6A4F] text-white'
                }`}>
                  {portal.oficinaNum}
                </span>

                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  portal.enConstruccion
                    ? 'bg-[#FFE29A] text-[#8A5A00] border-[#E6C693]'
                    : 'bg-[#CDD6A9] text-[#1B4D3E] border-[#97A884]'
                }`}>
                  {portal.enConstruccion ? 'En Construcción' : 'Oficina Activa'}
                </span>
              </div>

              {/* Título & Logo Circular (40px / 1.0cm) */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 p-0.5 shadow-sm flex items-center justify-center shrink-0">
                  <img 
                    src={portal.logo} 
                    alt={portal.nombre} 
                    className="w-full h-full object-contain rounded-full" 
                  />
                </div>
                <div>
                  <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#1B4D3E]' : 'text-white'}`}>
                    {portal.nombre}
                  </h3>
                  <p className={`text-xs font-semibold ${modoCalma ? 'text-[#8A5A00]' : 'text-[#E8829C]'}`}>
                    {portal.subtitulo}
                  </p>
                </div>
              </div>

              {/* Descripción */}
              <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-[#52796F]' : 'text-slate-300'}`}>
                {portal.descripcionLarga}
              </p>

              {/* Cuadro de Leyes y Beneficios */}
              <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma 
                  ? 'bg-[#FAF8F5] border-[#E6C693]/60' 
                  : 'bg-[#121E19] border-[#2D6A4F]/60'
              }`}>
                <h4 className={`font-bold ${modoCalma ? 'text-[#1B4D3E]' : 'text-[#E8829C]'}`}>
                  Marco Legal & Servicios Clave:
                </h4>
                <ul className="space-y-1 text-slate-600 list-disc list-inside">
                  {portal.beneficios.map((beneficio: string, idx: number) => (
                    <li key={idx} className={modoCalma ? 'text-[#52796F]' : 'text-slate-300'}>
                      {beneficio}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Botón de Acción a la Sala */}
            <Link
              href={obtenerEnlacePortal(portal.id, 'oficina')}
              className={`w-full py-3 text-center text-xs font-black rounded-xl transition shadow-md block ${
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

      {/* Footer Ley TEA y Ciberseguridad */}
      <footer className={`border-t py-8 text-center text-xs ${
        modoCalma 
          ? 'bg-[#FAF8F5] border-[#97A884]/40 text-[#52796F]' 
          : 'bg-[#1A2822] border-[#2D6A4F]/40 text-slate-400'
      }`}>
        <p className="font-bold">
          ASL Ideas SpA — Plataforma accesible bajo Ley TEA N° 21.545 y Ciberseguridad Ley N° 21.663.
        </p>
        <p className="mt-1 opacity-80">
          Santiago, Chile. Todos los derechos reservados.
        </p>
      </footer>

    </main>
  );
}
