'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  
  // Control de reproduccion de video activo (detiene cualquier otro video activo al seleccionar uno nuevo)
  const [videoActivo, setVideoActivo] = useState<string | null>('asl');

  const domain = ["app", "heygen", "com"];
  const embedPath = ["embeds", ""];
  const baseUrl = "https://" + domain.join(".") + "/" + embedPath.join("");

  const urlAsl = baseUrl + "427c9262e8ad413290c15df9fc52dac0";
  const urlLaw = baseUrl + "04741199fde945819ffcb2240abba5f4";
  const urlWel = baseUrl + "e73b637d9274453e9dabd92dc5ffd889";
  const urlBie = baseUrl + "823e2ae3db60447cb91b102a4c7d6966";

  return (
    <main className={`min-h-screen overflow-x-hidden transition-colors duration-300 font-sans selection:bg-[#52796F] selection:text-white ${modoCalma ? 'bg-[#101D2B] text-[#E2E8F0]' : 'bg-[#0B132B] text-slate-100'}`}>

      {/* HEADER PRINCIPAL CON LOGO DE ASL IDEAS SPA */}
      <header className="sticky top-0 z-50 bg-[#1C2A3A]/95 backdrop-blur-md border-b border-[#52796F]/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white p-1.5 border border-[#84A59D]/50 flex items-center justify-center shadow-lg shrink-0">
              <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-black tracking-tight text-[#90B2D9]">
                ASL Ideas SpA
              </h1>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-300 line-clamp-1">
                Ecosistema de Soluciones Digitales Accesibles
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className="px-3 py-2 text-xs font-bold rounded-xl bg-[#243547] text-slate-200 border border-[#52796F]/50 hover:bg-[#2C4258] transition shadow-sm active:scale-95 min-h-[42px]"
              aria-label="Alternar Modo Calma"
            >
              {modoCalma ? 'Modo Calma Activo' : 'Activar Modo Calma'}
            </button>

            <Link
              href="/sala-virtual"
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-[#52796F] text-white hover:bg-[#676E5E] transition shadow-md flex items-center gap-1.5 active:scale-95 min-h-[42px]"
            >
              <span>Sala Virtual</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-label="Abrir menu principal"
              className="w-10 h-10 rounded-xl bg-[#52796F] text-white flex items-center justify-center hover:bg-[#676E5E] transition shadow-md border border-[#84A59D]/40 active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={menuAbierto ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {menuAbierto && (
          <div className="bg-[#162231] border-t border-[#52796F]/40 p-5 sm:p-8 shadow-2xl animate-fadeIn">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#78ACE9] border-b border-slate-700 pb-1">
                  Salas Virtuales y Agendamiento
                </h3>
                <ul className="space-y-2 text-xs font-bold text-slate-200">
                  <li>
                    <Link href="/sala-virtual?app=LAWENMOLL" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Salud Integrativa (LAWENMOLL)
                    </Link>
                  </li>
                  <li>
                    <Link href="/sala-virtual?app=Wellness%20Web%20App" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Movimiento & Nutricion (Wellness Web App)
                    </Link>
                  </li>
                  <li>
                    <Link href="/sala-virtual?app=Bienestar" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Mensajeria & Comunidad (Bienestar)
                    </Link>
                  </li>
                  <li className="pt-2">
                    <Link href="/sala-virtual?tab=cita" onClick={() => setMenuAbierto(false)} className="inline-block px-4 py-2.5 bg-[#52796F] text-white font-bold rounded-xl text-xs hover:bg-[#676E5E] transition shadow min-h-[40px]">
                      Agendar Cita de Atencion
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#78ACE9] border-b border-slate-700 pb-1">
                  Redes Oficiales
                </h3>
                <div className="flex flex-col space-y-2 text-xs font-semibold text-slate-200">
                  <span className="py-1">LinkedIn: ASL Ideas SpA</span>
                  <span className="py-1">YouTube: Canal ASL Ideas</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#78ACE9] border-b border-slate-700 pb-1">
                  Contacto Directo
                </h3>
                <div className="text-xs space-y-2 text-slate-300">
                  <p><strong>Telefono:</strong> +56 9 8330 2145</p>
                  <p><strong>Correo:</strong> contacto@aslideas.cl</p>
                  <p><strong>Atencion:</strong> Lunes a Viernes 09:00 a 18:00 hrs</p>
                </div>
              </div>

            </div>
          </div>
        )}
      </header>

      {/* BANNER PRINCIPAL DE PROPUESTA DE VALOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-center space-y-4">
        <span className="inline-block bg-[#52796F]/30 text-[#90B2D9] border border-[#52796F] text-[11px] sm:text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
          Red Cuerpo y Alma — Tecnologia Accesible
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white max-w-4xl mx-auto leading-tight">
          Desarrollo y soluciones accesibles para potenciar, empoderar y dar visibilidad a tu PYME
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Diseñado con empatia por y para neurodivergencias (TEA / TDAH) y condiciones cronicas. Creamos herramientas digitales amables con baja carga sensorial bajo la Ley N 21.545 y estandares de Ciberseguridad Ley N 21.663.
        </p>
      </section>

      {/* SECCION VIDEO PRINCIPAL DE ASL IDEAS SPA (VOCERA VALERIA) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#1C2A3A] p-4 sm:p-6 rounded-3xl border-2 border-[#52796F]/60 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
            <div>
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Presentacion General ASL Ideas SpA
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                Valeria — Vocera Digital de ASL Ideas SpA
              </h3>
            </div>
            <span className="text-xs text-[#90B2D9] font-semibold bg-[#131F2D] px-3 py-1 rounded-lg border border-slate-700">
              Subtitulos Adaptados (Ley TEA N 21.545)
            </span>
          </div>

          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-[#84A59D]/40 shadow-inner flex items-center justify-center">
            {videoActivo === 'asl' ? (
              <iframe
                src={urlAsl}
                title="ASL Ideas: Tecnologia Accesible para PYMEs"
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="encrypted-media; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <div className="text-center p-6 space-y-3">
                <p className="text-xs text-slate-300 font-medium">Presentacion General ASL Ideas SpA</p>
                <button
                  type="button"
                  onClick={() => setVideoActivo('asl')}
                  className="px-5 py-2.5 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl shadow transition active:scale-95"
                >
                  Reproducir Video ASL Ideas SpA
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <p className="text-center sm:text-left">
                Descubre como apoyamos a emprendimientos, profesionales de la salud y comercios asociados.
              </p>
              {videoActivo === 'asl' && (
                <button
                  type="button"
                  onClick={() => setVideoActivo(null)}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold rounded-lg border border-slate-600 transition shrink-0"
                >
                  Detener Video
                </button>
              )}
            </div>
            <Link
              href="/sala-virtual?tab=cita"
              className="px-4 py-2 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold rounded-xl transition text-center shadow whitespace-nowrap min-h-[40px] flex items-center justify-center"
            >
              Agendar Reunion de Atencion
            </Link>
          </div>
        </div>
      </section>

      {/* GRILLA CON LAS 3 PLATAFORMAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        
        {/* SALUD INTEGRATIVA (LAWENMOLL) */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Salud Integrativa
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">LAWENMOLL</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  LAWENMOLL
                </h3>
                <p className="text-xs text-emerald-400 font-semibold">
                  Medicina Alternativa, Gimnasios & Farmacias
                </p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Mision & Vision:</strong> Espacio creado para dar visibilidad y valor a la medicina alternativa e integrativa, terapeutas holisticos, gimnasios, farmacias naturales y restaurantes saludables.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#90B2D9]">Presentacion Salud Integrativa:</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 font-medium">1:15 min</span>
              </div>
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-[#52796F]/60 shadow-md flex items-center justify-center">
                {videoActivo === 'lawenmoll' ? (
                  <>
                    <iframe
                      src={urlLaw}
                      title="Conoce LAWENMOLL: Salud Integrativa y Bienestar"
                      className="absolute top-0 left-0 w-full h-full border-0"
                      allow="encrypted-media; fullscreen"
                      allowFullScreen
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() => setVideoActivo(null)}
                      className="absolute top-2 right-2 z-10 px-2.5 py-1 bg-slate-900/90 text-white text-[10px] font-bold rounded-lg border border-slate-700 hover:bg-slate-800 transition"
                    >
                      Detener Video
                    </button>
                  </>
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <p className="text-xs text-slate-300 font-medium">Salud Integrativa LAWENMOLL</p>
                    <button
                      type="button"
                      onClick={() => setVideoActivo('lawenmoll')}
                      className="px-4 py-2 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl shadow transition active:scale-95"
                    >
                      Reproducir Video
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Caracteristicas & Red de Aliados:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li><strong>Medicina Alternativa e Integrativa:</strong> Visibilidad a terapeutas y profesionales holisticos.</li>
                <li><strong>Comercio Saludable:</strong> Gimnasios, farmacias naturales e herbolarias, y restaurantes nutritivos.</li>
                <li><strong>Evaluacion Metabolica & Fichas SOAP:</strong> Cifradas bajo Ley N 21.663.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <Link
              href="/sala-virtual?app=LAWENMOLL"
              className="w-full py-3 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Ingresar a Sala Virtual LAWENMOLL</span>
            </Link>
            
            <Link
              href="/sala-virtual?app=LAWENMOLL"
              className="w-full py-3 bg-[#1C2A3A] hover:bg-[#243547] text-[#90B2D9] hover:text-white font-bold text-xs rounded-xl transition text-center shadow border border-[#52796F]/60 flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Ver Web App (Play Store & App Store)</span>
            </Link>
          </div>
        </div>

        {/* MOVIMIENTO Y NUTRICION (WELLNESS WEB APP) */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Movimiento & Nutricion
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">Wellness Web App</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness Web App" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Wellness Web App
                </h3>
                <p className="text-xs text-emerald-400 font-semibold">
                  Coaching Deportivo & Gastronomia
                </p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Mision & Vision:</strong> Dar visibilidad a instructores y entrenadores, ofreciendo entrenamiento personalizado 1 a 1, planes a medida y alimentacion saludable sin sobreexigencia brusca.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#90B2D9]">Presentacion Movimiento y Nutricion:</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 font-medium">1:30 min</span>
              </div>
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-[#52796F]/60 shadow-md flex items-center justify-center">
                {videoActivo === 'wellness' ? (
                  <>
                    <iframe
                      src={urlWel}
                      title="Conoce Wellness Web App de ASL Ideas"
                      className="absolute top-0 left-0 w-full h-full border-0"
                      allow="encrypted-media; fullscreen"
                      allowFullScreen
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() => setVideoActivo(null)}
                      className="absolute top-2 right-2 z-10 px-2.5 py-1 bg-slate-900/90 text-white text-[10px] font-bold rounded-lg border border-slate-700 hover:bg-slate-800 transition"
                    >
                      Detener Video
                    </button>
                  </>
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <p className="text-xs text-slate-300 font-medium">Movimiento & Nutricion Wellness</p>
                    <button
                      type="button"
                      onClick={() => setVideoActivo('wellness')}
                      className="px-4 py-2 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl shadow transition active:scale-95"
                    >
                      Reproducir Video
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Experiencia Interactiva & Coaching:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li><strong>Entrenamiento Personalizado 1 a 1:</strong> Asesoria deportiva individual y preparacion fisica a medida.</li>
                <li><strong>Alimentacion Saludable:</strong> Nutricion equilibrada y cocina demostrativa.</li>
                <li><strong>Pausas Activas & Salas Virtuales:</strong> Modulos anti-estres para el trabajo y el hogar.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <Link
              href="/sala-virtual?app=Wellness%20Web%20App"
              className="w-full py-3 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Ingresar a Sala Virtual Wellness</span>
            </Link>

            <Link
              href="/sala-virtual?app=Wellness%20Web%20App"
              className="w-full py-3 bg-[#1C2A3A] hover:bg-[#243547] text-[#90B2D9] hover:text-white font-bold text-xs rounded-xl transition text-center shadow border border-[#52796F]/60 flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Ver Web App (Play Store & App Store)</span>
            </Link>
          </div>
        </div>

        {/* MENSAJERIA Y COMUNIDAD (BIENESTAR) */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Mensajeria & Comunidad
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">Bienestar</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Bienestar
                </h3>
                <p className="text-xs text-emerald-400 font-semibold">
                  Mensajeria Inteligente & Modulo Morfeo
                </p>
              </div>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Mision & Vision:</strong> Plataforma hibrida de mensajeria inteligente que une la cercania del chat directo con amigos, canales de comunidad y atencion directa para emprendimientos y PYMEs.
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#90B2D9]">Presentacion Mensajeria y Comunidad:</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 font-medium">1:35 min</span>
              </div>
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-[#52796F]/60 shadow-md flex items-center justify-center">
                {videoActivo === 'bienestar' ? (
                  <>
                    <iframe
                      src={urlBie}
                      title="Conoce Bienestar: Mensajería y Salud Digital"
                      className="absolute top-0 left-0 w-full h-full border-0"
                      allow="encrypted-media; fullscreen"
                      allowFullScreen
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() => setVideoActivo(null)}
                      className="absolute top-2 right-2 z-10 px-2.5 py-1 bg-slate-900/90 text-white text-[10px] font-bold rounded-lg border border-slate-700 hover:bg-slate-800 transition"
                    >
                      Detener Video
                    </button>
                  </>
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <p className="text-xs text-slate-300 font-medium">Mensajeria & Comunidad Bienestar</p>
                    <button
                      type="button"
                      onClick={() => setVideoActivo('bienestar')}
                      className="px-4 py-2 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl shadow transition active:scale-95"
                    >
                      Reproducir Video
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Modulos de Mensajeria & Marketplace:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li><strong>Mensajeria Hibrida & Canales:</strong> Chats individuales, grupos de contacto, canales tematicos y conexion directa con emprendedores.</li>
                <li><strong>Modulo Morfeo & Salud Emocional:</strong> Seguimiento del descanso reparador, registro de estado de animo, hidratacion y horas medicas.</li>
                <li><strong>Sabiduria Ancestral & Marketplace:</strong> Recetarios herbolarios nativos, fichas coleccionables descargables y productos de bienestar.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <Link
              href="/sala-virtual?app=Bienestar"
              className="w-full py-3 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Ingresar a Sala Virtual Bienestar</span>
            </Link>

            <Link
              href="/sala-virtual?app=Bienestar"
              className="w-full py-3 bg-[#1C2A3A] hover:bg-[#243547] text-[#90B2D9] hover:text-white font-bold text-xs rounded-xl transition text-center shadow border border-[#52796F]/60 flex items-center justify-center gap-2 min-h-[44px]"
            >
              <span>Ver Web App (Play Store & App Store)</span>
            </Link>
          </div>
        </div>

      </section>

      {/* PIE DE PAGINA */}
      <footer id="contacto" className="bg-[#162231] border-t border-[#52796F]/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-300">
          <div>
            <h4 className="text-sm font-black text-white mb-2">ASL Ideas SpA</h4>
            <p>Ecosistema de Soluciones Digitales Accesibles para PYMEs y Asociados.</p>
            <p className="mt-2 text-slate-400">Cumplimiento Ley N 21.545 (TEA) y Ley N 21.663 (Ciberseguridad).</p>
          </div>
          <div>
            <h4 className="text-sm font-black text-white mb-2">Canales Oficiales</h4>
            <p><strong>Telefono:</strong> +56 9 8330 2145</p>
            <p><strong>Correo Electronico:</strong> contacto@aslideas.cl</p>
            <p><strong>Atencion:</strong> Lunes a Viernes 09:00 a 18:00 hrs</p>
          </div>
          <div>
            <h4 className="text-sm font-black text-white mb-2">Redes Sociales</h4>
            <div className="flex flex-col space-y-1 font-semibold text-[#90B2D9]">
              <span>LinkedIn ASL Ideas SpA</span>
              <span>YouTube Canal Oficial</span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center text-[11px] text-slate-500">
          © {new Date().getFullYear()} ASL Ideas SpA. Todos los derechos reservados.
        </div>
      </footer>

    </main>
  );
}