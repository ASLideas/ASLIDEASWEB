'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Esquema de Datos Estructurados JSON-LD para Google y Buscadores (SEO)
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ASL Ideas SpA',
    url: '[suspicious link removed]',
    logo: '[suspicious link removed]',
    description: 'Ecosistema de soluciones digitales inclusivas y amables para PYMEs y profesionales en Chile, bajo la Ley N° 21.545 (TEA) y Ley N° 21.663 (Ciberseguridad).',
    telephone: '+56983302145',
    email: 'contacto@aslideas.cl',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CL',
    },
    sameAs: [
      'https://linkedin.com',
      '[suspicious link removed]',
      'https://youtube.com',
    ],
  };

  return (
    <main className={`min-h-screen overflow-x-hidden transition-colors duration-300 font-sans selection:bg-[#52796F] selection:text-white ${modoCalma ? 'bg-[#101D2B] text-[#E2E8F0]' : 'bg-[#0B132B] text-slate-100'}`}>
      
      {/* Script SEO para Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Header Principal Adaptado a Pantallas Táctiles */}
      <header className="sticky top-0 z-50 bg-[#1C2A3A]/95 backdrop-blur-md border-b border-[#52796F]/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          
          {/* Logo y Nombre Principal */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#52796F] flex items-center justify-center font-black text-white text-lg sm:text-xl shadow-lg border border-[#84A59D]/50 shrink-0">
              ASL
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

          {/* Acciones de la Cabecera */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className="px-3 py-2 text-xs font-bold rounded-xl bg-[#243547] text-slate-200 border border-[#52796F]/50 hover:bg-[#2C4258] transition shadow-sm active:scale-95 min-h-[42px]"
              aria-label="Alternar Modo Calma"
            >
              {modoCalma ? '🌿 Modo Calma' : '🌙 Activar Calma'}
            </button>

            <Link
              href="/sala-virtual"
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-[#52796F] text-white hover:bg-[#676E5E] transition shadow-md flex items-center gap-1.5 active:scale-95 min-h-[42px]"
            >
              <span>Sala Virtual B2B</span>
            </Link>

            {/* Menú Desplegable Táctil */}
            <button
              type="button"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-label="Abrir menú principal"
              className="w-10 h-10 rounded-xl bg-[#52796F] text-white flex items-center justify-center hover:bg-[#676E5E] transition shadow-md border border-[#84A59D]/40 active:scale-95"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={menuAbierto ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Panel Desplegable para Smartphones y Tablets */}
        {menuAbierto && (
          <div className="bg-[#162231] border-t border-[#52796F]/40 p-5 sm:p-8 shadow-2xl animate-fadeIn">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#78ACE9] border-b border-slate-700 pb-1">
                  Salas Virtuales y Agendamiento
                </h3>
                <ul className="space-y-2 text-xs font-bold text-slate-200">
                  <li>
                    <Link href="/sala-virtual?app=ASL%20Ideas%20SpA" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Oficina 01: Casa Matriz ASL Ideas SpA
                    </Link>
                  </li>
                  <li>
                    <Link href="/sala-virtual?app=LAWENMOLL" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Oficina 02: LAWENMOLL Salud Integrativa
                    </Link>
                  </li>
                  <li>
                    <Link href="/sala-virtual?app=Wellness%20Web%20App" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Oficina 03: Wellness Web App
                    </Link>
                  </li>
                  <li>
                    <Link href="/sala-virtual?app=Bienestar" onClick={() => setMenuAbierto(false)} className="hover:text-[#90B2D9] transition block py-1.5 px-2 rounded-lg hover:bg-slate-800/50">
                      Oficina 04: Bienestar y Shopping PYME
                    </Link>
                  </li>
                  <li className="pt-2">
                    <Link href="/sala-virtual?tab=cita" onClick={() => setMenuAbierto(false)} className="inline-block px-4 py-2.5 bg-[#52796F] text-white font-bold rounded-xl text-xs hover:bg-[#676E5E] transition shadow min-h-[40px]">
                      📅 Agendar Cita B2B
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#78ACE9] border-b border-slate-700 pb-1">
                  Redes Oficiales
                </h3>
                <div className="flex flex-col space-y-2 text-xs font-semibold text-slate-200">
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#90B2D9] transition py-1">LinkedIn: ASL Ideas SpA</a>
                  <a href="[suspicious link removed]" target="_blank" rel="noopener noreferrer" className="hover:text-[#90B2D9] transition py-1">Instagram: @aslideas.cl</a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#90B2D9] transition py-1">YouTube: Canal ASL Ideas</a>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#78ACE9] border-b border-slate-700 pb-1">
                  Contacto Directo
                </h3>
                <div className="text-xs space-y-2 text-slate-300">
                  <p><strong>Teléfono:</strong> +56 9 8330 2145</p>
                  <p><strong>Correo:</strong> contacto@aslideas.cl</p>
                  <p><strong>Atención:</strong> Lunes a Viernes 09:00 a 18:00 hrs</p>
                </div>
              </div>

            </div>
          </div>
        )}
      </header>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-center space-y-4">
        <span className="inline-block bg-[#52796F]/30 text-[#90B2D9] border border-[#52796F] text-[11px] sm:text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
          Red Cuerpo y Alma B2B — Tecnología Accesible
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white max-w-4xl mx-auto leading-tight">
          Desarrollo y soluciones accesibles para potenciar, empoderar y dar visibilidad a tu PYME
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Diseñado con empatía por y para neurodivergencias (TEA / TDAH) y condiciones crónicas. Creamos herramientas digitales amables con baja carga sensorial bajo la Ley N° 21.545 y estándares de Ciberseguridad Ley N° 21.663.
        </p>
      </section>

      {/* 🎬 SECCIÓN DEL VIDEO DE HEYGEN (VOCERA VALERIA - RESPONSIVO 16:9) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#1C2A3A] p-4 sm:p-6 rounded-3xl border-2 border-[#52796F]/60 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-3">
            <div>
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Presentación Interactiva
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
                Valeria — Vocera Digital de ASL Ideas SpA
              </h3>
            </div>
            <span className="text-xs text-[#90B2D9] font-semibold bg-[#131F2D] px-3 py-1 rounded-lg border border-slate-700">
              Subtítulos Adaptados (Ley TEA N° 21.545)
            </span>
          </div>

          {/* Contenedor Adaptativo 16:9 para Android, iOS y Tablets */}
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-[#84A59D]/40 shadow-inner">
            <iframe
              src="https://app.heygen.com/embeds/427c9262e8ad413290c15df9fc52dac0"
              title="ASL Ideas: Tecnología Accesible para PYMEs"
              className="absolute top-0 left-0 w-full h-full border-0"
              allow="encrypted-media; fullscreen"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-300">
            <p className="text-center sm:text-left">
              💡 Descubre cómo apoyamos a emprendimientos, profesionales de la salud y comercios asociados.
            </p>
            <Link
              href="/sala-virtual?tab=cita"
              className="px-4 py-2 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold rounded-xl transition text-center shadow whitespace-nowrap min-h-[40px] flex items-center justify-center"
            >
              Agendar Reunión B2B
            </Link>
          </div>
        </div>
      </section>

      {/* Las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* OFICINA 01 */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Oficina 01
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">Casa Matriz & Alianzas B2B</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                ASL Ideas SpA — Quiénes Somos & Red B2B
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Quiénes Somos:</strong> Fundados por una Diseñadora Gráfica con neurodivergencia (TEA 1 / TDAH) y condiciones crónicas, transformamos la vivencia del autocuidado eliminando la sobrecarga sensorial.
            </p>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Beneficios de Suscribirse y Ser Colaborador B2B:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li><strong>Red B2B:</strong> Favorecido para multiplicar alcance y potenciar tu visibilidad.</li>
                <li><strong>Cumplimiento Normativo:</strong> Asesoría en Ley N° 21.545 (TEA) y Ciberseguridad Ley N° 21.663.</li>
                <li><strong>Vitrinas Accesibles:</strong> Software amable con baja carga sensorial.</li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA"
            className="w-full py-3.5 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block min-h-[44px] flex items-center justify-center"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02 */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Oficina 02
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">Diagnóstico & Telemedicina</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                LAWENMOLL — Salud Integrativa & Fichas Cifradas
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Misión & Visión:</strong> Plataforma de evaluación metabólica y seguimiento clínico integrativo. Da a conocer y potencia a profesionales, terapeutas y centros de salud.
            </p>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Características Principales:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li>Test Metabólico y Composición Corporal Inteligente.</li>
                <li>Fichas Clínicas SOAP encriptadas bajo norma Ley N° 21.663.</li>
                <li>Telemedicina integrativa con acompañamiento continuo.</li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-3.5 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block min-h-[44px] flex items-center justify-center"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03 */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Oficina 03
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">Mente, Cuerpo & Gastronomía</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness Web App" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                Wellness Web App — Movimiento Adaptado & Gastronomía
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Misión & Visión:</strong> Dar visibilidad a instructores y profesionales de la salud física, acercando rutinas adaptadas sin salto para reducir el cortisol urbano sin dietas punitivas.
            </p>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Experiencia Interactiva & Conexión:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li><strong>Conexión con Profesores:</strong> Salas virtuales en vivo y perfiles de instructores.</li>
                <li><strong>Gastronomía Nutritiva:</strong> Cocina demostrativa e ideas de alimentación.</li>
                <li><strong>Pausas Activas:</strong> Módulos anti-estrés para entorno laboral y personal.</li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=Wellness%20Web%20App"
            className="w-full py-3.5 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block min-h-[44px] flex items-center justify-center"
          >
            Ingresar a Wellness Web App
          </Link>
        </div>

        {/* OFICINA 04 */}
        <div className="bg-[#1C2A3A] p-6 sm:p-8 rounded-3xl border-2 border-[#52796F]/50 shadow-2xl flex flex-col justify-between space-y-6 hover:border-[#52796F] transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Oficina 04
              </span>
              <span className="text-xs text-[#90B2D9] font-bold">Mensajería, Salud & Shopping PYME</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-[#84A59D] flex items-center justify-center shadow-md shrink-0">
                <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-xl font-extrabold text-white">
                Bienestar — Mensajería & Shopping PYME
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Misión & Visión:</strong> Fomentar una comunicación fluida y amena. Cuidar la salud emocional diaria, el descanso reparador (Módulo Morfeo) y dar visibilidad a productos de PYMEs locales.
            </p>

            <div className="bg-[#131F2D] p-4 sm:p-5 rounded-2xl border border-slate-700 text-xs space-y-3">
              <h4 className="font-bold text-[#90B2D9]">Módulos de Bienestar & Marketplace:</h4>
              <ul className="space-y-1.5 text-slate-300 list-disc list-inside">
                <li><strong>Salud & Hábitos:</strong> Horas médicas, hidratación, ánimo y descanso REM.</li>
                <li><strong>Módulo Morfeo:</strong> Seguimiento para un sueño profundo y reparador.</li>
                <li><strong>Chat, Agenda & Shopping:</strong> Espacio para empoderar y visibilizar PYMEs.</li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=Bienestar"
            className="w-full py-3.5 bg-[#52796F] hover:bg-[#676E5E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block min-h-[44px] flex items-center justify-center"
          >
            Ingresar a Bienestar
          </Link>
        </div>

      </section>

      {/* Pie de Página */}
      <footer id="contacto" className="bg-[#162231] border-t border-[#52796F]/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-300">
          <div>
            <h4 className="text-sm font-black text-white mb-2">ASL Ideas SpA</h4>
            <p>Ecosistema de Soluciones Digitales Accesibles para PYMEs y Asociados.</p>
            <p className="mt-2 text-slate-400">Cumplimiento Ley N° 21.545 (TEA) y Ley N° 21.663 (Ciberseguridad).</p>
          </div>
          <div>
            <h4 className="text-sm font-black text-white mb-2">Canales Oficiales</h4>
            <p><strong>Teléfono:</strong> +56 9 8330 2145</p>
            <p><strong>Correo Electrónico:</strong> contacto@aslideas.cl</p>
            <p><strong>Atención:</strong> Lunes a Viernes 09:00 a 18:00 hrs</p>
          </div>
          <div>
            <h4 className="text-sm font-black text-white mb-2">Redes Sociales</h4>
            <div className="flex flex-col space-y-1 font-semibold text-[#90B2D9]">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn ASL Ideas SpA</a>
              <a href="[suspicious link removed]" target="_blank" rel="noopener noreferrer">Instagram @aslideas.cl</a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">YouTube Canal Oficial</a>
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