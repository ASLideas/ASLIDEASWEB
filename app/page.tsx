'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  // Modo Calma (TEA) activado por defecto
  const [modoCalma, setModoCalma] = useState<boolean>(true);
  const [menuAbierto, setMenuAbierto] = useState<boolean>(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 font-sans ${modoCalma ? 'bg-[#101D2B] text-[#E0E6ED]' : 'bg-[#FAF8F5] text-[#2C3E35]'}`}>
      
      {/* HEADER PRINCIPAL CON BOTÓN DE MENÚ A LA DERECHA DEL TODO */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${modoCalma ? 'bg-[#182635]/95 border-[#78ACE9]/30 text-white' : 'bg-[#1B4D3E]/95 border-[#52796F]/30 text-white'} px-4 py-3.5 shadow-md`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Marca & Subtítulo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white p-1 border border-white/40 shadow-sm flex items-center justify-center overflow-hidden">
              <img 
                src="/logo-asl.png.png" 
                alt="Logo ASL Ideas SpA" 
                className="w-full h-full object-contain"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  (e.currentTarget as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white leading-none">
                ASL Ideas SpA
              </h1>
              <p className="text-[10px] sm:text-xs text-[#A8B58A] font-bold uppercase tracking-wider mt-1">
                Salud Digital Inclusiva & Red Cuerpo y Alma
              </p>
            </div>
          </div>

          {/* Grupo de Botones: Modo Calma -> Agenda -> Menú 3 Líneas */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* 1. Botón Modo Calma / TEA */}
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-3 py-2 text-xs font-bold rounded-xl transition border ${
                modoCalma 
                  ? 'bg-[#78ACE9] text-[#101D2B] border-white hover:bg-[#90B2D9]' 
                  : 'bg-[#52796F] text-white border-[#A8B58A] hover:bg-[#676E5E]'
              }`}
            >
              {modoCalma ? 'Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
            </button>

            {/* 2. Botón Agenda */}
            <Link
              href="/sala-virtual?tab=cita"
              className="px-4 py-2 text-xs font-extrabold rounded-xl bg-[#B08D4B] hover:bg-[#96773D] text-white transition shadow-md"
            >
              Agenda
            </Link>

            {/* 3. Cuadrado con 3 líneas (Menú Desplegable) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuAbierto(!menuAbierto)}
                className="w-10 h-10 rounded-xl bg-[#52796F] hover:bg-[#676E5E] text-white flex flex-col items-center justify-center gap-1 transition shadow-md border border-[#A8B58A]/40 cursor-pointer"
                aria-label="Abrir Menú"
                title="Menú de Opciones y Redes"
              >
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
              </button>

              {/* Menú Flotante Desplegable */}
              {menuAbierto && (
                <div className="absolute right-0 mt-2 w-72 bg-white text-slate-800 rounded-2xl shadow-2xl border-2 border-[#52796F]/40 p-4 z-50 space-y-3">
                  <div className="border-b border-slate-200 pb-2">
                    <p className="text-xs font-bold text-[#1B4D3E] uppercase tracking-wider">Plataformas & Agenda</p>
                    <ul className="mt-1 space-y-1 text-xs">
                      <li>
                        <Link href="/sala-virtual?app=ASL%20Ideas%20SpA" onClick={() => setMenuAbierto(false)} className="flex items-center gap-2 py-1 px-2 rounded hover:bg-[#FAF8F5] text-slate-700 hover:text-[#1B4D3E]">
                          <span className="w-2 h-2 rounded-full bg-[#1B4D3E]"></span>
                          ASL Ideas SpA
                        </Link>
                      </li>
                      <li>
                        <Link href="/sala-virtual?app=LAWENMOLL" onClick={() => setMenuAbierto(false)} className="flex items-center gap-2 py-1 px-2 rounded hover:bg-[#FAF8F5] text-slate-700 hover:text-[#1B4D3E]">
                          <span className="w-2 h-2 rounded-full bg-[#52796F]"></span>
                          LAWENMOLL Telemedicina
                        </Link>
                      </li>
                      <li>
                        <Link href="/sala-virtual?app=Wellness%20Web%20App" onClick={() => setMenuAbierto(false)} className="flex items-center gap-2 py-1 px-2 rounded hover:bg-[#FAF8F5] text-slate-700 hover:text-[#1B4D3E]">
                          <span className="w-2 h-2 rounded-full bg-[#B08D4B]"></span>
                          Wellness Web App
                        </Link>
                      </li>
                      <li>
                        <Link href="/sala-virtual?app=Bienestar" onClick={() => setMenuAbierto(false)} className="flex items-center gap-2 py-1 px-2 rounded hover:bg-[#FAF8F5] text-slate-700 hover:text-[#1B4D3E]">
                          <span className="w-2 h-2 rounded-full bg-[#101D2B]"></span>
                          Bienestar & Shopping PYME
                        </Link>
                      </li>
                      <li>
                        <Link href="/sala-virtual?tab=cita" onClick={() => setMenuAbierto(false)} className="block py-1.5 px-2 rounded bg-[#52796F] text-white font-bold text-center mt-2 hover:bg-[#1B4D3E]">
                          Agendar Cita B2B
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="border-b border-slate-200 pb-2">
                    <p className="text-xs font-bold text-[#1B4D3E] uppercase tracking-wider">Redes Sociales Oficiales</p>
                    <div className="grid grid-cols-2 gap-1 mt-1 text-xs text-slate-600">
                      <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#1B4D3E] underline">LinkedIn</a>
                      <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#1B4D3E] underline">Instagram</a>
                      <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-[#1B4D3E] underline">TikTok</a>
                      <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#1B4D3E] underline">YouTube</a>
                      <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#1B4D3E] underline">Facebook</a>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#1B4D3E] uppercase tracking-wider">Contacto & Normativa</p>
                    <p className="text-[11px] text-slate-600 mt-1">Fono: +56 9 8330 2145</p>
                    <p className="text-[11px] text-slate-600">Correo: contacto@aslideas.cl</p>
                    <p className="text-[10px] text-slate-500 mt-1">Cumplimiento Ley TEA N° 21.545 & Ley N° 21.663</p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* BANNER PRINCIPAL */}
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12 text-center space-y-4">
        <span className={`inline-block border text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider ${
          modoCalma ? 'bg-[#78ACE9]/20 text-[#78ACE9] border-[#78ACE9]/40' : 'bg-[#52796F]/20 text-[#1B4D3E] border-[#52796F]/40'
        }`}>
          Red Cuerpo y Alma | Salud Digital Inclusiva Ley TEA N° 21.545
        </span>
        <h2 className={`text-2xl sm:text-4xl md:text-5xl font-black max-w-4xl mx-auto leading-tight ${
          modoCalma ? 'text-white' : 'text-[#1B4D3E]'
        }`}>
          Transformamos la Salud Digital con Tecnología Amable, Accesible e Inclusiva
        </h2>
        <p className={`text-sm md:text-base max-w-3xl mx-auto leading-relaxed ${
          modoCalma ? 'text-slate-300' : 'text-slate-700'
        }`}>
          Diseñado por y para neurodivergencias (TEA/TDAH) y condiciones crónicas. Al sumarte a nuestra red como empresa, profesional o colaborador B2B, te favoreces al multiplicar tu alcance y cambiar la calidad de vida de miles de personas.
        </p>
      </section>

      {/* SECCIÓN DE MISIÓN Y VISIÓN */}
      <section className="max-w-6xl mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* TARJETA MISIÓN */}
          <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-lg space-y-4 transition ${
            modoCalma ? 'bg-[#182635] border-[#78ACE9]/30 text-white' : 'bg-white border-[#52796F]/30 text-[#1B4D3E]'
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-lg shadow-xs">
                M
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest block text-[#78ACE9]">Propósito Fundamental</span>
                <h3 className="text-xl font-black">Nuestra Misión</h3>
              </div>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed font-medium ${modoCalma ? 'text-slate-300' : 'text-slate-700'}`}>
              Diseñar aplicaciones web y móviles amables con baja carga sensorial, adaptadas tanto a personas neurodivergentes como neurotípicas. Buscamos otorgar a distintas áreas comerciales mayor visibilidad mediante herramientas digitales amables e integrar de forma efectiva a personas con discapacidad y neurodivergencias al mundo laboral.
            </p>
          </div>

          {/* TARJETA VISIÓN */}
          <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-lg space-y-4 transition ${
            modoCalma ? 'bg-[#182635] border-[#B08D4B]/40 text-white' : 'bg-white border-[#B08D4B]/40 text-[#1B4D3E]'
          }`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black text-lg shadow-xs">
                V
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest block text-amber-400">Futuro e Inclusión</span>
                <h3 className="text-xl font-black">Nuestra Visión</h3>
              </div>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed font-medium ${modoCalma ? 'text-slate-300' : 'text-slate-700'}`}>
              Ser la empresa referente en Latinoamérica en soluciones tecnológicas accesibles para personas neurodivergentes y con condiciones crónicas. Buscamos generar oportunidades de empleo, conectar emprendedores y resolver problemáticas sociales a través del diseño amigable y altos estándares de ciberseguridad según la Ley N° 21.663.
            </p>
          </div>

        </div>
      </section>

      {/* SECCIÓN DEL VIDEO INSTITUCIONAL HEYGEN */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border-4 border-[#52796F] shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white p-1 border-2 border-emerald-400 overflow-hidden">
                <img src="/logo-asl.png.png" alt="Avatar ASL" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase border border-emerald-500/40">
                  Video Presentación Oficial
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white mt-0.5">
                  Conoce ASL Ideas SpA & Salud Digital Inclusiva
                </h3>
              </div>
            </div>
          </div>

          {/* Reproductor de Video Incrustado 01 de HeyGen */}
          <div className="relative w-full rounded-2xl overflow-hidden border-2 border-slate-700 shadow-xl bg-slate-950 min-h-[250px] sm:min-h-[380px]">
            <iframe
              src="[suspicious link removed]"
              title="ASL Ideas: Tecnología Accesible para PYMEs"
              style={{ width: '100%', height: '100%', minHeight: '350px', border: 'none' }}
              allow="autoplay; encrypted-media; fullscreen;"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* TARJETAS DE LAS 3 PLATAFORMAS (LAWENMOLL, Wellness Web App, Bienestar) */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* APP 01: LAWENMOLL */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 ${
          modoCalma ? 'bg-[#182635] border-[#78ACE9]/30 text-white' : 'bg-white border-[#52796F]/40 text-[#1B4D3E]'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 border border-[#52796F]/30 shadow-sm overflow-hidden">
                  <img src="/logo-lawenmoll.jpg.png" alt="LAWENMOLL Logo" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-extrabold">
                  LAWENMOLL
                </h3>
              </div>
              <span className="text-xs font-bold text-[#78ACE9]">Diagnóstico & Telemedicina</span>
            </div>

            {/* Video HeyGen Incrustado 02 */}
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#52796F]/30 shadow-md bg-slate-900 min-h-[200px] sm:min-h-[240px]">
              <iframe
                src="[suspicious link removed]"
                title="Conoce LAWENMOLL: Salud Integrativa y Bienestar"
                style={{ width: '100%', height: '100%', minHeight: '240px', border: 'none' }}
                allow="autoplay; encrypted-media; fullscreen;"
                allowFullScreen
              ></iframe>
            </div>

            <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-slate-300' : 'text-slate-700'}`}>
              Plataforma inteligente de evaluación metabólica y seguimiento clínico integrativo, diseñada para conectar pacientes con terapeutas y médicos de forma segura.
            </p>

            <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
              modoCalma ? 'bg-[#101D2B] border-[#78ACE9]/30' : 'bg-[#FAF8F5] border-[#52796F]/20'
            }`}>
              <h4 className="font-bold uppercase tracking-wider">Características Principales:</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>Test Metabólico y Composición Corporal Inteligente.</li>
                <li>Fichas Clínicas SOAP encriptadas bajo estándar Ley N° 21.663.</li>
                <li>Telemedicina integrativa con seguimiento continuo.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-3 bg-[#52796F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* APP 02: Wellness Web App */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 ${
          modoCalma ? 'bg-[#182635] border-[#78ACE9]/30 text-white' : 'bg-white border-[#52796F]/40 text-[#1B4D3E]'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 border border-[#52796F]/30 shadow-sm overflow-hidden">
                  <img src="/logo-wellness.jpg.jpg" alt="Wellness Web App Logo" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-extrabold">
                  Wellness Web App
                </h3>
              </div>
              <span className="text-xs font-bold text-[#78ACE9]">Mente, Cuerpo & Gastronomía</span>
            </div>

            {/* Video HeyGen Incrustado 03 */}
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#52796F]/30 shadow-md bg-slate-900 min-h-[200px] sm:min-h-[240px]">
              <iframe
                src="[suspicious link removed]"
                title="Conoce Wellness Web App de ASL Ideas"
                style={{ width: '100%', height: '100%', minHeight: '240px', border: 'none' }}
                allow="autoplay; encrypted-media; fullscreen;"
                allowFullScreen
              ></iframe>
            </div>

            <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-slate-300' : 'text-slate-700'}`}>
              Espacio visual e interactivo para conectar mente y cuerpo. Rutinas de ejercicio sin salto para proteger tus articulaciones y reducir el cortisol urbano, junto a recetas saludables sin dietas punitivas.
            </p>

            <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
              modoCalma ? 'bg-[#101D2B] border-[#78ACE9]/30' : 'bg-[#FAF8F5] border-[#52796F]/20'
            }`}>
              <h4 className="font-bold uppercase tracking-wider">Experiencia Interactiva & Conexión:</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li><strong>Conexión con Profesores:</strong> Clases en vivo en salas virtuales o visita perfiles de instructores.</li>
                <li><strong>Gastronomía Saludable:</strong> Cocina demostrativa e ideas de alimentación nutritiva.</li>
                <li><strong>Pausas Activas:</strong> Módulos anti-estrés diseñados para el entorno laboral.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=Wellness%20Web%20App"
            className="w-full py-3 bg-[#52796F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block"
          >
            Ingresar a Wellness Web App
          </Link>
        </div>

        {/* APP 03: Bienestar */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 ${
          modoCalma ? 'bg-[#182635] border-[#78ACE9]/30 text-white' : 'bg-white border-[#52796F]/40 text-[#1B4D3E]'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 border border-[#52796F]/30 shadow-sm overflow-hidden">
                  <img src="/logo-bienestar.png.png" alt="Bienestar Logo" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-extrabold">
                  Bienestar
                </h3>
              </div>
              <span className="text-xs font-bold text-[#78ACE9]">Mensajería, Salud & Shopping PYME</span>
            </div>

            {/* Video HeyGen Incrustado 04 */}
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#52796F]/30 shadow-md bg-slate-900 min-h-[200px] sm:min-h-[240px]">
              <iframe
                src="[suspicious link removed]"
                title="Conoce Bienestar: Mensajería y Salud Digital"
                style={{ width: '100%', height: '100%', minHeight: '240px', border: 'none' }}
                allow="autoplay; encrypted-media; fullscreen;"
                allowFullScreen
              ></iframe>
            </div>

            <p className={`text-xs md:text-sm leading-relaxed ${modoCalma ? 'text-slate-300' : 'text-slate-700'}`}>
              App interactiva de comunicación y retroalimentación en salud. Permite gestionar tu vida diaria, cuidar tu salud emocional y conectar con las mejores PYMEs y emprendimientos.
            </p>

            <div className={`p-4 rounded-2xl border text-xs space-y-2 ${
              modoCalma ? 'bg-[#101D2B] border-[#78ACE9]/30' : 'bg-[#FAF8F5] border-[#52796F]/20'
            }`}>
              <h4 className="font-bold uppercase tracking-wider">Módulos de Bienestar & Marketplace:</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li><strong>Salud & Hábitos:</strong> Horas médicas, hidratación, ánimo y actividad física.</li>
                <li><strong>Módulo Morfeo:</strong> Seguimiento y recomendación para un descanso reparador.</li>
                <li><strong>Chat, Agenda & Shopping:</strong> Conecta a personas naturales con PYMEs recomendadas.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=Bienestar"
            className="w-full py-3 bg-[#52796F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block"
          >
            Ingresar a Bienestar
          </Link>
        </div>

      </section>
    </main>
  );
}