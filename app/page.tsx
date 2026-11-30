'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface PortalItem {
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
  linkApp: string;
}

const portales: PortalItem[] = [
  {
    id: 'asl-ideas-b2b',
    nombre: 'ASL Ideas SpA',
    subtitulo: 'CASA MATRIZ - DESARROLLO B2B Y LICENCIAS INCLUSIVAS',
    logo: '/logo-asl.png.png',
    oficinaNum: 'OFICINA VIRTUAL 01',
    leyes: ['Ley TEA N° 21.545', 'Accesibilidad Cognitiva UI/UX'],
    descripcionCorta: 'Centro de innovación y gestión corporativa B2B en salud digital accesible.',
    descripcionLarga: 'Especialistas en desarrollo de software accesible a medida para municipalidades, empresas e instituciones de salud. Creamos vitrinas virtuales y entornos digitales amables con baja carga sensorial.',
    serviciosClave: ['Licencias B2B de Software', 'Vitrinas Virtuales PYME', 'Consultoría UI/UX en Ley TEA'],
    beneficios: ['Entornos de baja carga sensorial', 'Integración ágil con Supabase', 'Cumplimiento normativo estricto'],
    enConstruccion: false,
    linkApp: '/sala-virtual?app=ASL%20Ideas%20SpA',
  },
  {
    id: 'lawenmoll-salud',
    nombre: 'LAWENMOLL',
    subtitulo: 'SALUD INTEGRATIVA Y FICHAS CLÍNICAS PROTEGIDAS',
    logo: '/logo-lawenmoll.jpg.png',
    oficinaNum: 'OFICINA VIRTUAL 02',
    leyes: ['Ley N° 21.663 - Ciberseguridad', 'Ficha Clínica SOAP'],
    descripcionCorta: 'Evaluación metabólica inteligente y gestión clínica encriptada de nivel médico.',
    descripcionLarga: 'Plataforma para el diagnóstico preventivo y acompañamiento en enfermedades crónicas no transmisibles. Permite realizar tests de composición metabólica, emisión de reportes y consultas con terapeutas.',
    serviciosClave: ['Test de Bienestar Inteligente', 'Fichas SOAP Encriptadas', 'Telemedicina Integrativa'],
    beneficios: ['Datos de salud protegidos (Ley N° 21.663)', 'Seguimiento metabólico personalizado', 'Atención personalizada sin estrés'],
    enConstruccion: false,
    linkApp: '/sala-virtual?app=LAWENMOLL',
  },
  {
    id: 'wellness-web-app',
    nombre: 'Wellness Web App',
    subtitulo: 'MOVIMIENTO ADAPTADO Y PAUSAS ACTIVAS',
    logo: '/logo-wellness.jpg.jpg',
    oficinaNum: 'OFICINA VIRTUAL 03',
    leyes: ['Movimiento Sin Impacto', 'Salas Interactivas Temáticas'],
    descripcionCorta: 'Salas virtuales en vivo y videoteca de entrenamiento adaptado sin impacto articular.',
    descripcionLarga: 'Espacio enfocado en la reducción del cortisol urbano y la activación física amable. Diseñado para personas con sobrepeso, dolor articular o movilidad reducida mediante salas interactivas.',
    serviciosClave: ['Salas Virtuales Temáticas', 'Ejercicios Adaptados Sin Salto', 'Cocina Demostrativa'],
    beneficios: ['Reducción efectiva del cortisol', 'Entrenamiento amable sin lesiones', 'Videoteca 24/7 disponible'],
    enConstruccion: true,
    linkApp: '/sala-virtual?app=Wellness%20Web%20App',
  },
  {
    id: 'sabiduria-ancestral',
    nombre: 'Sabiduría Ancestral / Bienestar',
    subtitulo: 'COMUNIDAD INCLUSIVA Y FITOTERAPIA NATIVA',
    logo: '/logo-bienestar.png.png',
    oficinaNum: 'OFICINA VIRTUAL 04',
    leyes: ['Diario Mural Popular', 'Recetario Nativo PDF'],
    descripcionCorta: 'Comunidad para la divulgación de medicina herbolaria nativa y secretos familiares.',
    descripcionLarga: 'Portal interactivo dedicado a preservar y difundir los conocimientos tradicionales de fitoterapia chilena. Incluye diario mural colaborativo de la comunidad y descarga directa de recetarios en PDF.',
    serviciosClave: ['Diario Mural Secretos de la Abuela', 'Recetario Herbolario en PDF', 'Asistente Empático Virtual'],
    beneficios: ['Rescate de tradiciones nativas', 'Material descargable ilustrado', 'Comunidad de apoyo sin juicios'],
    enConstruccion: true,
    linkApp: '/sala-virtual?app=Bienestar',
  },
];

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);
  const [openContacto, setOpenContacto] = useState(false);

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#FAF8F5] text-[#2F3E46]'}`}>
      {/* Header Estilo Lotus Corporativo Oficial */}
      <header className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#84A59D]/30 sticky top-0 bg-[#FAF8F5]/95 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-md border-2 border-[#84A59D]/40 flex items-center justify-center">
            <img src="/logo-asl.png.png" alt="ASL Ideas Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#1B4D3E]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs text-[#52796F] font-bold tracking-wide uppercase">
              Estrategia de Salud Digital Inclusiva &amp; Red Cuerpo y Alma
            </p>
          </div>
        </div>

        {/* Botones de Navegación Header */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-3.5 py-2 text-xs font-bold rounded-xl bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884] hover:bg-[#CDD6A9] transition shadow-xs"
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>

          <Link
            href="/sala-virtual"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#1B4D3E] text-white hover:bg-[#2D6A4F] transition shadow-sm flex items-center gap-1 uppercase tracking-wider"
          >
            Ingresar a Sala ▾
          </Link>

          <Link
            href="/sala-virtual?tab=agenda"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884] hover:bg-[#CDD6A9] transition shadow-xs"
          >
            Agenda de Reuniones ▾
          </Link>

          {/* Menú Desplegable Contacto & Redes */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenContacto(!openContacto)}
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-white text-[#1B4D3E] border border-[#84A59D] hover:bg-[#E6E7D5] transition shadow-xs flex items-center gap-1 cursor-pointer"
            >
              <span>Contacto &amp; Redes</span>
              <span className="text-[10px]">{openContacto ? '▲' : '▼'}</span>
            </button>

            {openContacto && (
              <div className="absolute right-0 mt-2 w-64 bg-[#FAF8F5] border-2 border-[#84A59D] rounded-2xl shadow-xl p-4 space-y-3 z-50 text-xs text-[#2F3E46]">
                <div className="border-b border-[#84A59D]/30 pb-2">
                  <p className="font-extrabold text-[#1B4D3E]">Contacto Directo</p>
                </div>
                <div className="flex items-center gap-2 hover:text-[#1B4D3E] font-bold transition">
                  <span>💬 WhatsApp:</span>
                  <span>+56 9 8330 2145</span>
                </div>
                <div className="flex items-center gap-2 hover:text-[#1B4D3E] font-bold transition">
                  <span>✉️ Correo:</span>
                  <span>contacto@aslideas.cl</span>
                </div>
                <hr className="border-[#84A59D]/30 my-1" />
                <div className="space-y-1">
                  <p className="font-extrabold text-[#1B4D3E]">Redes Sociales</p>
                  <div className="flex gap-3 pt-1 font-semibold text-[#52796F]">
                    <span>LinkedIn</span>
                    <span>Instagram</span>
                  </div>
                </div>
                <hr className="border-[#84A59D]/30 my-1" />
                <Link
                  href="/admin"
                  className="block text-[#1B4D3E] font-extrabold hover:underline pt-1"
                  onClick={() => setOpenContacto(false)}
                >
                  ⚙️ Administración ASL
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Banner Principal de la Propuesta de Valor Lotus */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <div className="inline-block bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884] text-xs font-extrabold px-4 py-2 rounded-full uppercase tracking-wider shadow-xs">
          TECNOLOGÍA CON ALMA &amp; EMPATÍA | BAJA CARGA SENSORIAL (LEY TEA N° 21.545)
        </div>
        
        <h2 className="text-2xl md:text-4xl font-black text-[#1B4D3E] max-w-4xl mx-auto leading-tight">
          Desarrollo y soluciones accesibles para PYME y comercio asociado
        </h2>

        <p className="text-sm md:text-base text-[#2F3E46] max-w-4xl mx-auto leading-relaxed bg-[#E6E7D5]/60 p-6 rounded-2xl border border-[#97A884]/40 shadow-sm">
          Desarrollamos soluciones tecnológicas amables diseñadas por y para personas con neurodivergencia y condiciones crónicas de salud, unificando el sistema metabólico, el movimiento adaptado y la sabiduría preventiva. <strong>ASL Ideas SpA Casa Matriz</strong> es la creadora de las tres aplicaciones del ecosistema, desarrolladora de soluciones a medida para el emprendedor.
        </p>
      </section>

      {/* Grid de las 4 Oficinas Virtuales Versión Lotus */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {portales.map((portal) => (
          <div
            key={portal.id}
            className="bg-[#E6E7D5]/70 p-6 sm:p-8 rounded-3xl border-2 border-[#97A884] shadow-lg flex flex-col justify-between space-y-6 hover:shadow-xl transition-all duration-200"
          >
            <div className="space-y-4">
              {/* Cabecera Tarjeta: Logo Circular Medido (~1.5 cm) + Títulos + Badge Estado */}
              <div className="flex items-start justify-between gap-3 border-b border-[#97A884]/30 pb-4">
                <div className="flex items-center gap-3">
                  {/* Logo Circular con Proporción Medida (~1.5 cm / 56px-64px) */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-[#84A59D] p-1.5 flex items-center justify-center shadow-md flex-shrink-0">
                    <img src={portal.logo} alt={portal.nombre} className="w-full h-full object-contain rounded-full" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black tracking-widest text-[#1B4D3E] uppercase block">
                      {portal.oficinaNum}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#1B4D3E]">
                      {portal.nombre}
                    </h3>
                    <p className="text-[11px] font-bold text-[#52796F] uppercase tracking-tight">
                      {portal.subtitulo}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex-shrink-0 ${
                    portal.enConstruccion
                      ? 'bg-[#FFE29A] text-[#8A5A00] border border-[#E6C693]'
                      : 'bg-[#CDD6A9] text-[#1B4D3E] border border-[#97A884]'
                  }`}
                >
                  {portal.enConstruccion ? 'En Construcción' : 'Oficina Oficial Activa'}
                </span>
              </div>

              {/* Descripción Principal */}
              <p className="text-xs sm:text-sm font-semibold text-[#1B4D3E] leading-snug">
                {portal.descripcionCorta}
              </p>
              <p className="text-xs text-[#2F3E46] leading-relaxed">
                {portal.descripcionLarga}
              </p>

              {/* Módulos Clave */}
              <div className="bg-white/80 p-4 rounded-2xl border border-[#97A884]/40 text-xs space-y-2">
                <h4 className="font-extrabold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                  Servicios y Módulos Clave:
                </h4>
                <ul className="space-y-1 text-[#2F3E46] list-disc list-inside font-medium">
                  {portal.serviciosClave.map((servicio, idx) => (
                    <li key={idx}>{servicio}</li>
                  ))}
                </ul>
              </div>

              {/* Etiquetas de Leyes y Normativas */}
              <div className="flex flex-wrap gap-2 pt-1">
                {portal.leyes.map((ley, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-bold px-3 py-1 rounded-full bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884]"
                  >
                    {ley}
                  </span>
                ))}
              </div>
            </div>

            {/* Acciones de Ingreso / Agendamiento */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <Link
                href={portal.linkApp}
                className={`py-3 px-4 text-xs font-black rounded-xl transition text-center shadow-md block ${
                  portal.enConstruccion
                    ? 'bg-[#52796F]/80 text-white cursor-pointer hover:bg-[#1B4D3E]'
                    : 'bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white'
                }`}
              >
                Ver Ficha / Ingresar
              </Link>

              <Link
                href={`${portal.linkApp}&tab=agenda`}
                className="py-3 px-4 bg-white hover:bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884] font-bold text-xs rounded-xl transition text-center shadow-xs block"
              >
                Agenda de Reuniones
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Sección Adicional: Otras Aplicaciones PYME en Desarrollo */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-[#E6E7D5]/40 p-6 sm:p-8 rounded-3xl border-2 border-[#97A884]/60">
          <div className="text-center space-y-2 mb-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#1B4D3E] bg-[#CDD6A9] px-3 py-1 rounded-full border border-[#97A884]">
              Próximos Lanzamientos Ecosistema PYME
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#1B4D3E]">
              Más Aplicaciones &amp; Vitrinas Asociadas
            </h3>
            <p className="text-xs text-[#52796F] font-semibold max-w-2xl mx-auto">
              Soluciones digitales complementarias desarrolladas a medida para comunidades e iniciativas independientes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { nombre: 'P@pitos Luchones', desc: 'Comunidad e iniciativas familiares independientes', tag: 'Vitrina PYME' },
              { nombre: 'Nvikingos', desc: 'Catálogo visual temático para marcas artesanales', tag: 'E-Commerce' },
              { nombre: 'Solos Trueques', desc: 'Plataforma colaborativa de intercambio B2B', tag: 'Comunidad' },
              { nombre: 'Todo Aventura', desc: 'Vitrina digital para turismo y actividades al aire libre', tag: 'Turismo' },
            ].map((app, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-[#97A884]/40 shadow-xs space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-extrabold text-[#52796F] uppercase bg-[#E6E7D5] px-2 py-0.5 rounded-md">
                    {app.tag}
                  </span>
                  <h4 className="font-extrabold text-sm text-[#1B4D3E] mt-2">{app.nombre}</h4>
                  <p className="text-xs text-[#2F3E46] mt-1">{app.desc}</p>
                </div>
                <span className="text-[10px] font-bold text-[#8A5A00] bg-[#FFE29A] px-2.5 py-1 rounded-full text-center block mt-3">
                  En Desarrollo — Próximamente
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
