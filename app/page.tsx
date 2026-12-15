'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface AppEcosistema {
  id: string;
  nombre: string;
  subtitulo: string;
  logo: string;
  oficinaNum: string;
  publicoObjetivo: string;
  mision: string;
  vision: string;
  beneficios: string[];
  linkApp: string;
  colorHex: string;
  avatarVideoText: string;
  enConstruccion?: boolean;
}

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  
  // App seleccionada para el Avatar Explicativo Detallado
  const [appSeleccionada, setAppSeleccionada] = useState<AppEcosistema | null>(null);
  const [reproduciendoAvatar, setReproduciendoAvatar] = useState(true);
  const [reproduciendoAvatarGeneral, setReproduciendoAvatarGeneral] = useState(false);

  const portalesApps: AppEcosistema[] = [
    {
      id: 'asl-ideas',
      nombre: 'ASL Ideas SpA',
      subtitulo: 'Casa Matriz - Desarrollo B2B & Licencias Inclusivas',
      logo: '/logo-asl.png.png',
      oficinaNum: 'Oficina Virtual 01',
      publicoObjetivo: 'PYMEs, Municipalidades, Instituciones de Salud y Emprendedores que buscan soluciones tecnológicas amables con accesibilidad cognitiva.',
      mision: 'Diseñar aplicaciones web y móviles amables con baja carga sensorial, adaptadas a personas con neurodivergencias y neurotípicas, otorgando mayor visibilidad a las PYMEs e integrando a personas con discapacidad al mundo laboral.',
      vision: 'Ser la empresa líder en soluciones tecnológicas accesibles para personas neurodivergentes y con discapacidad en Latinoamérica, generando empleo y conectando negocios bajo los estándares de la Ley TEA N° 21.545 y Ciberseguridad Ley N° 21.663.',
      beneficios: [
        'Interfaces con baja carga sensorial y alta accesibilidad UI/UX (TEA/TDAH).',
        'Licencias B2B de software a medida y desarrollo de vitrinas virtuales.',
        'Asesoría técnica y cumplimiento estricto de la Ley N° 21.663.'
      ],
      linkApp: '/sala-virtual?app=ASL%20Ideas%20SpA',
      colorHex: '#1B4D3E',
      avatarVideoText: '¡Hola! Soy el Avatar de Casa Matriz ASL Ideas SpA. Nos dedicamos al desarrollo de software accesible e interfaces amables para potenciar comercios y cuidar la salud mental de los usuarios.'
    },
    {
      id: 'lawenmoll',
      nombre: 'LAWENMOLL',
      subtitulo: 'Salud Integrativa & Fichas Clínicas Protegidas',
      logo: '/logo-lawenmoll.jpg.png',
      oficinaNum: 'Oficina Virtual 02',
      publicoObjetivo: 'Pacientes con condiciones crónicas no transmisibles, médicos, terapeutas integrativos y centros de salud holística.',
      mision: 'Dar a conocer de forma visual e interactiva que existen múltiples posibilidades de acompañamiento metabólico y herramientas tecnológicas integrativas para la salud.',
      vision: 'Conectar de manera transparente y accesible a las personas con servicios médicos integrativos, evaluaciones metabólicas inteligentes y fichas SOAP cifradas.',
      beneficios: [
        'Test metabólico inteligente y evaluación de composición corporal.',
        'Fichas clínicas SOAP encriptadas bajo nivel de ciberseguridad médico.',
        'Telemedicina integrativa sin estrés ni sobrecarga sensorial.'
      ],
      linkApp: '/sala-virtual?app=LAWENMOLL',
      colorHex: '#2D6A4F',
      avatarVideoText: 'Bienvenido a LAWENMOLL. Soy tu guía virtual. Aquí evaluamos tu bienestar metabólico con fichas clínicas ultra protegidas y consultas de telemedicina amable.'
    },
    {
      id: 'wellness-app',
      nombre: 'Wellness Web App',
      subtitulo: 'Movimiento Adaptado & Pausas Activas',
      logo: '/logo-wellness.jpg.jpg',
      oficinaNum: 'Oficina Virtual 03',
      publicoObjetivo: 'Personas con sobrepeso, dolor articular, movilidad reducida o estrés urbano que buscan entrenamiento sin impacto físico.',
      mision: 'Dar mayor visibilidad a profesionales del movimiento adaptado y acercar a personas que no pueden tomar clases presenciales a rutinas saludables sin salto.',
      vision: 'Mejorar la calidad de vida de las personas mediante salas virtuales temáticas en vivo, interactivas y amables con sus capacidades físicas.',
      beneficios: [
        'Rutinas de ejercicio sin salto ni impacto articular para reducir el cortisol.',
        'Salas virtuales interactivas temáticas (Lotus, Cielo, Bosque, Raíz).',
        'Videoteca 24/7 y cocina demostrativa saludable.'
      ],
      linkApp: '/sala-virtual?app=Wellness%20Web%20App',
      colorHex: '#B08D4B',
      avatarVideoText: '¡Hola! En Wellness Web App te acompaño a moverte sin dolor ni lesiones. Disfruta de nuestras pausas activas, salas interactivas y cocina de bienestar.',
      enConstruccion: true
    },
    {
      id: 'bienestar',
      nombre: 'Bienestar / Sabiduría Ancestral',
      subtitulo: 'Mensajería, Salud Holística & Conexión PYME',
      logo: '/logo-bienestar.png.png',
      oficinaNum: 'Oficina Virtual 04',
      publicoObjetivo: 'Comunidad inclusiva, usuarios en búsqueda de hábitos saludables, fitoterapia nativa y emprendedores del rubro bienestar.',
      mision: 'Lograr una comunicación fluida, retroalimentación y acompañamiento emocional amable en la rutina diaria del usuario.',
      vision: 'Crear una agenda de bienestar integral que recuerde horas médicas, hidratación, caminatas y mejore la calidad del sueño REM mediante apoyo comunitario.',
      beneficios: [
        'Diario Mural interactivo "Secretos de la Abuela" y recetarios herbolarios PDF.',
        'Módulo Morfeo con música y relatos para combatir el insomnio.',
        'Conexión comercial y marketplace accesible para PYMEs.'
      ],
      linkApp: '/sala-virtual?app=Bienestar',
      colorHex: '#52796F',
      avatarVideoText: 'Te doy la bienvenida a Bienestar y Sabiduría Ancestral. Soy tu asistente empático. Te ayudaré a recordar tus hábitos de salud y a conectar con medicinas tradicionales.',
      enConstruccion: true
    }
  ];

  const handleAbrirAvatarApp = (app: AppEcosistema) => {
    setAppSeleccionada(app);
    setReproduciendoAvatar(true);
  };

  return (
    <main className={`min-h-screen transition-colors duration-300 font-sans ${modoCalma ? 'bg-[#F0F7FF] text-[#0C4A6E]' : 'bg-[#FAF8F5] text-[#1B4D3E]'}`}>
      
      {/* 1. HEADER RESPONSIVO CON NAVEGACIÓN Y MODO CALMA */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${modoCalma ? 'bg-[#0369A1]/95 text-white border-[#0284C7]/30' : 'bg-[#1B4D3E]/95 text-white border-[#2D6A4F]/30'} px-4 py-3.5 shadow-md`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Marca & Subtítulo */}
          <div className="flex items-center gap-3">
            <img 
              src="/logo-asl.png.png" 
              alt="Logo ASL Ideas SpA" 
              className="w-12 h-12 object-contain rounded-xl bg-white p-1 border border-white/40 shadow-sm"
            />
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white leading-none">
                ASL Ideas SpA
              </h1>
              <p className="text-[10px] sm:text-xs text-emerald-200 font-bold uppercase tracking-wider mt-1">
                Diseñamos y desarrollamos soluciones tecnológicas para pymes y asociados
              </p>
            </div>
          </div>

          {/* Botones de Control */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-3 py-2 text-xs font-bold rounded-xl transition border shadow-xs ${
                modoCalma 
                  ? 'bg-white text-[#0369A1] border-white hover:bg-sky-50' 
                  : 'bg-[#FAF8F5] text-[#1B4D3E] border-[#2D6A4F]/40 hover:bg-emerald-50'
              }`}
            >
              {modoCalma ? 'Modo Océano (TEA)' : 'Activar Modo Calma'}
            </button>

            <Link
              href="/sala-virtual"
              className="px-4 py-2 text-xs font-extrabold rounded-xl bg-[#B08D4B] hover:bg-[#96773D] text-white transition shadow-md hidden sm:inline-block"
            >
              Sala Virtual B2B
            </Link>

            {/* Botón Menú Desplegable */}
            <button
              type="button"
              onClick={() => setMenuAbierto(!menuAbierto)}
              className="w-10 h-10 flex flex-col items-center justify-center gap-1 rounded-xl bg-white/20 hover:bg-white/30 text-white border border-white/30 transition"
              aria-label="Abrir Menú"
            >
              <span className="w-5 h-0.5 bg-white rounded-full"></span>
              <span className="w-5 h-0.5 bg-white rounded-full"></span>
              <span className="w-5 h-0.5 bg-white rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Menú Flotante */}
        {menuAbierto && (
          <div className="max-w-7xl mx-auto mt-3 p-4 bg-white text-[#1B4D3E] rounded-2xl shadow-2xl border-2 border-[#2D6A4F]/30 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <h4 className="font-extrabold uppercase text-[#1B4D3E] border-b pb-1 mb-2">Salas Virtuales</h4>
                <ul className="space-y-1.5 font-semibold">
                  <li><Link href="/sala-virtual?app=ASL%20Ideas%20SpA" onClick={() => setMenuAbierto(false)} className="hover:underline">Oficina 01: Casa Matriz ASL Ideas SpA</Link></li>
                  <li><Link href="/sala-virtual?app=LAWENMOLL" onClick={() => setMenuAbierto(false)} className="hover:underline">Oficina 02: LAWENMOLL Salud Integrativa</Link></li>
                  <li><Link href="/sala-virtual?app=Wellness%20Web%20App" onClick={() => setMenuAbierto(false)} className="hover:underline">Oficina 03: Wellness Web App</Link></li>
                  <li><Link href="/sala-virtual?app=Bienestar" onClick={() => setMenuAbierto(false)} className="hover:underline">Oficina 04: Bienestar & Herbolaria</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-extrabold uppercase text-[#1B4D3E] border-b pb-1 mb-2">Agendamiento B2B</h4>
                <p className="text-slate-600 mb-2">Reserva tu cita corporativa vinculada a la videollamada interactiva.</p>
                <Link href="/sala-virtual?tab=cita" onClick={() => setMenuAbierto(false)} className="inline-block px-3 py-1.5 bg-[#1B4D3E] text-white font-bold rounded-lg hover:bg-[#2D6A4F]">Agendar Cita B2B</Link>
              </div>
              <div>
                <h4 className="font-extrabold uppercase text-[#1B4D3E] border-b pb-1 mb-2">Contacto & Normativa</h4>
                <p><strong>WhatsApp:</strong> +56 9 8330 2145</p>
                <p><strong>Mail:</strong> contacto@aslideas.cl</p>
                <p className="text-[10px] text-slate-500 mt-1">Cumplimiento Ley TEA N° 21.545 & Ley N° 21.663</p>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. SECCIÓN PRINCIPAL: MISIÓN Y VISIÓN DE ASL IDEAS SPA */}
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-10">
          <span className="inline-block bg-[#2D6A4F]/10 text-[#1B4D3E] border border-[#2D6A4F]/30 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
            Tecnología con Alma & Empatía | Ley TEA N° 21.545
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1B4D3E] leading-tight">
            Desarrollo y soluciones accesibles para PYME y comercio asociado
          </h2>
          <p className="text-xs sm:text-base text-slate-700 font-medium leading-relaxed max-w-3xl mx-auto">
            Visualizamos, diseñamos y desarrollamos soluciones tecnológicas amables diseñadas por y para personas con neurodivergencia (TEA/TDAH) y condiciones crónicas de salud, unificando el sistema metabólico, el movimiento adaptado y la sabiduría preventiva.
          </p>
        </div>

        {/* Tarjetas de Misión y Visión Institucional */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
          
          {/* TARJETA MISIÓN */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#2D6A4F]/30 shadow-lg space-y-4 hover:border-[#2D6A4F] transition">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#1B4D3E] flex items-center justify-center font-black text-xl shadow-xs">
                
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-[#2D6A4F] tracking-widest block">Propósito Fundamental</span>
                <h3 className="text-xl font-black text-[#1B4D3E]">Nuestra Misión</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Diseñar aplicaciones web y móviles amables con baja carga sensorial, adaptadas tanto a personas neurodivergentes como neurotípicas. Buscamos otorgar a distintas áreas comerciales mayor visibilidad mediante herramientas digitales amables e integrar de forma efectiva a personas con discapacidad y neurodivergencias al mundo laboral.
            </p>
          </div>

          {/* TARJETA VISIÓN */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#B08D4B]/40 shadow-lg space-y-4 hover:border-[#B08D4B] transition">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#B08D4B] flex items-center justify-center font-black text-xl shadow-xs">
                
              </div>
              <div>
                <span className="text-[10px] font-black uppercase text-[#B08D4B] tracking-widest block">Futuro e Inclusión</span>
                <h3 className="text-xl font-black text-[#1B4D3E]">Nuestra Visión</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Ser la empresa referente en Latinoamérica en soluciones tecnológicas accesibles para personas neurodivergentes y con condiciones crónicas. Buscamos generar oportunidades de empleo, conectar emprendedores y resolver problemáticas sociales a través del diseño amigable y altos estándares de ciberseguridad según la Ley N° 21.663.
            </p>
          </div>

        </div>

        {/* 3. RECUADRO REPRODUCTOR DE VIDEO DEL AVATAR INSTITUCIONAL DE LA EMPRESA */}
        <div className="max-w-5xl mx-auto bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border-4 border-[#2D6A4F] shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700 pb-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src="/logo-asl.png.png" 
                  alt="Avatar ASL" 
                  className="w-14 h-14 rounded-2xl bg-white p-1 border-2 border-emerald-400"
                />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900 animate-ping"></span>
              </div>
              <div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border border-emerald-500/40">
                  Avatar Virtual Institucional
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">
                  Conoce ASL Ideas SpA en 1 Minuto
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setReproduciendoAvatarGeneral(!reproduciendoAvatarGeneral)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              {reproduciendoAvatarGeneral ? 'Pausar Explicación' : 'Reproducir Video Avatar'}
            </button>
          </div>

          {/* Área de Visualización del Video Avatar */}
          <div className="relative w-full aspect-video bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 rounded-2xl border-2 border-slate-700 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
            
            {/* Animación Visual del Avatar Explicativo */}
            <div className="relative z-10 flex flex-col items-center space-y-4 max-w-2xl">
              <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-emerald-900/60 border-4 border-emerald-400 p-2 shadow-2xl flex items-center justify-center ${reproduciendoAvatarGeneral ? 'animate-pulse' : ''}`}>
                <img src="/logo-asl.png.png" alt="Avatar hablando" className="w-full h-full object-contain rounded-full" />
              </div>

              <div className="space-y-2 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700">
                <p className="text-xs sm:text-sm font-bold text-emerald-300">
                  {reproduciendoAvatarGeneral 
                    ? '"¡Hola! Bienvenidos a ASL Ideas SpA. Somos una empresa fundada por y para neurodivergencias. Desarrollamos soluciones amables en salud digital, movimiento adaptado y vitrinas B2B sin sobrecarga sensorial."'
                    : 'Haz clic en "Reproducir Video Avatar" para escuchar la presentación interactiva de nuestra empresa.'}
                </p>
                <span className="text-[10px] text-slate-400 font-mono block">Subtítulos automáticos habilitados bajo Ley TEA N° 21.545</span>
              </div>
            </div>

            {/* Efectos de ondas de sonido si está reproduciendo */}
            {reproduciendoAvatarGeneral && (
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                <div className="w-96 h-96 bg-emerald-500 rounded-full animate-ping"></div>
              </div>
            )}
          </div>
        </div>

      </section>

      {/* 4. SECCIÓN LOGOS DE APPS Y AVATAR EXPLICATIVO INTERACTIVO POR APLICACIÓN */}
      <section className="max-w-7xl mx-auto px-4 py-12 space-y-10">
        
        <div className="text-center space-y-2">
          <span className="text-xs font-black text-[#B08D4B] uppercase tracking-wider bg-amber-50 px-3.5 py-1 rounded-full border border-[#B08D4B]/30">
            Ecosistema de Aplicaciones
          </span>
          <h3 className="text-2xl sm:text-4xl font-black text-[#1B4D3E]">
            Nuestras Aplicaciones y Portales Interactivos
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Pincha el logo o botón de cualquiera de nuestras aplicaciones para activar su **Avatar Explicativo**, conocer a quién va dirigida, su misión, visión, beneficios y acceder directamente.
          </p>
        </div>

        {/* Malla de Tarjetas con Logos de Apps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portalesApps.map((app) => (
            <div
              key={app.id}
              onClick={() => handleAbrirAvatarApp(app)}
              className={`bg-white rounded-3xl border-2 p-6 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between space-y-5 cursor-pointer transform hover:-translate-y-1 ${
                appSeleccionada?.id === app.id ? 'border-[#1B4D3E] ring-4 ring-emerald-200' : 'border-slate-200 hover:border-[#1B4D3E]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-[#1B4D3E] px-2.5 py-1 rounded-lg">
                    {app.oficinaNum}
                  </span>
                  {app.enConstruccion && (
                    <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">En Construcción</span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl border-2 border-slate-200 p-1 bg-white shrink-0 shadow-xs flex items-center justify-center">
                    <img src={app.logo} alt={`Logo ${app.nombre}`} className="w-full h-full object-contain rounded-xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#1B4D3E] leading-tight">{app.nombre}</h4>
                    <p className="text-[11px] font-bold text-slate-500 mt-0.5">{app.subtitulo}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  <strong>Público:</strong> {app.publicoObjetivo}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAbrirAvatarApp(app);
                }}
                className="w-full py-2.5 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white text-xs font-black rounded-xl transition shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                Ver Avatar & Explicación
              </button>
            </div>
          ))}
        </div>

        {/* 5. MODAL / DETALLE DEL AVATAR EXPLICATIVO DE LA APP SELECCIONADA */}
        {appSeleccionada && (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl border-4 border-[#1B4D3E] shadow-2xl p-6 sm:p-8 space-y-6 animate-fadeIn mt-8">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
              <div className="flex items-center gap-3">
                <img src={appSeleccionada.logo} alt="" className="w-14 h-14 rounded-2xl border-2 border-[#1B4D3E] p-1 bg-white shadow-xs" />
                <div>
                  <span className="bg-emerald-100 text-[#1B4D3E] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                    Explicación Avatar de {appSeleccionada.nombre}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1B4D3E]">{appSeleccionada.nombre}</h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAppSeleccionada(null)}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-xl border border-slate-300"
              >
                Cerrar Explicación
              </button>
            </div>

            {/* Recuadro Avatar de la Aplicación */}
            <div className="bg-slate-900 text-white p-5 rounded-2xl border-2 border-emerald-600 flex flex-col md:flex-row items-center gap-5">
              <div className="w-24 h-24 rounded-full bg-emerald-900 border-4 border-emerald-400 p-1 shrink-0 flex items-center justify-center animate-pulse">
                <img src={appSeleccionada.logo} alt="" className="w-full h-full object-contain rounded-full" />
              </div>
              <div className="space-y-2 text-center md:text-left">
                <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">
                  Avatar Hablando de {appSeleccionada.nombre}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-emerald-200 italic">
                  "{appSeleccionada.avatarVideoText}"
                </p>
              </div>
            </div>

            {/* Detalles: Misión, Visión, Público y Beneficios */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
              
              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h4 className="font-extrabold text-[#1B4D3E] text-sm flex items-center gap-2">
                  <span></span> ¿A quién va dirigido?
                </h4>
                <p className="leading-relaxed font-medium">{appSeleccionada.publicoObjetivo}</p>

                <h4 className="font-extrabold text-[#1B4D3E] text-sm flex items-center gap-2 pt-2 border-t">
                  <span></span> Misión de la Aplicación
                </h4>
                <p className="leading-relaxed font-medium">{appSeleccionada.mision}</p>
              </div>

              <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h4 className="font-extrabold text-[#1B4D3E] text-sm flex items-center gap-2">
                  <span></span> Visión de la Aplicación
                </h4>
                <p className="leading-relaxed font-medium">{appSeleccionada.vision}</p>

                <h4 className="font-extrabold text-[#1B4D3E] text-sm flex items-center gap-2 pt-2 border-t">
                  <span></span> Beneficios al Usar este Servicio
                </h4>
                <ul className="space-y-1 list-disc list-inside font-medium text-slate-700">
                  {appSeleccionada.beneficios.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Enlace Directo a la Aplicación */}
            <div className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-bold">
                Acceso directo a la Sala y Oficina Virtual de {appSeleccionada.nombre}
              </span>
              <Link
                href={appSeleccionada.linkApp}
                className="w-full sm:w-auto px-6 py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white text-xs font-black rounded-xl transition shadow-md text-center cursor-pointer"
              >
                Ir a la Aplicación ({appSeleccionada.nombre})
              </Link>
            </div>

          </div>
        )}

      </section>

      {/* 6. PIE DE PÁGINA INSTITUCIONAL */}
      <footer className="bg-[#1B4D3E] text-white py-12 px-4 border-t-4 border-[#B08D4B] mt-12 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="text-lg font-black text-white">ASL Ideas SpA</h3>
            <p className="text-slate-200 leading-relaxed">
              Diseñamos y desarrollamos soluciones tecnológicas para pymes y asociados. Desarrollamos soluciones tecnológicas amables diseñadas por y para personas con neurodivergencia y condiciones crónicas de salud.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 uppercase text-xs">Contactos Oficiales</h4>
            <p><strong>WhatsApp:</strong> +56 9 8330 2145</p>
            <p><strong>Correos:</strong> contacto@aslideas.cl | contacto@lawenmoll.cl</p>
            <p>Santiago, Chile</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-amber-300 uppercase text-xs">Cumplimiento Normativo</h4>
            <p className="text-slate-200 leading-relaxed">
              Plataforma desarrollada en cumplimiento estricto con la Ley N° 21.545 (Ley TEA) y Estándares de Ciberseguridad Ley N° 21.663.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-4 border-t border-emerald-700 text-center text-slate-300 text-[11px]">
          © 2026 ASL Ideas SpA. Todos los derechos reservados.
        </div>
      </footer>

    </main>
  );
}
