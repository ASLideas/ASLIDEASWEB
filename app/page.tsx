'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-500 ${
      modoCalma ? 'bg-[#F0F7FF] text-[#0C4A6E]' : 'bg-[#FAF8F5] text-[#1B4D3E]'
    }`}>
      
      {/* Header Principal - Modo Calma Azul Océano (TEA) */}
      <header className={`transition-colors duration-500 text-white shadow-md sticky top-0 z-50 ${
        modoCalma ? 'bg-[#0369A1]' : 'bg-[#1B4D3E]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          
          {/* Logo Principal ASL Ideas SpA */}
          <div className="flex items-center gap-4">
            <img 
              src="/logo-asl.png.png" 
              alt="Logo ASL Ideas SpA" 
              className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-2xl bg-white p-1.5 border-2 border-white/60 shadow-md"
              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
            />
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-white">
                ASL Ideas SpA
              </h1>
              <p className="text-xs text-[#BAE6FD] font-semibold">
                Estrategia de Salud Digital Inclusiva
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition shadow-md cursor-pointer border ${
                modoCalma 
                  ? 'bg-[#0284C7] text-white border-white hover:bg-[#0369A1]' 
                  : 'bg-[#2D6A4F] text-white border-[#B08D4B]/40 hover:bg-[#1B4D3E]'
              }`}
            >
              {modoCalma ? 'Modo Azul Océano Activo (TEA)' : 'Activar Modo Calma (TEA)'}
            </button>

            <Link
              href="/sala-virtual"
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#B08D4B] text-white hover:bg-[#8e7039] transition shadow-md"
            >
              Sala Virtual B2B
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuAbierto(!menuAbierto)}
                aria-label="Abrir Menú"
                className={`w-10 h-10 rounded-xl text-white flex flex-col items-center justify-center gap-1 transition shadow-md cursor-pointer ${
                  modoCalma ? 'bg-[#0284C7] hover:bg-[#0369A1]' : 'bg-[#2D6A4F] hover:bg-[#1B4D3E]'
                }`}
              >
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
              </button>

              {menuAbierto && (
                <div className="absolute right-0 mt-3 w-72 bg-white text-[#1B4D3E] rounded-2xl shadow-2xl border-2 border-[#0369A1]/20 p-4 z-50 space-y-4">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider mb-2 border-b border-slate-200 pb-1 text-[#0C4A6E]">
                      Oficinas Virtuales
                    </h4>
                    <div className="space-y-1.5 text-xs font-bold">
                      <Link href="/sala-virtual?app=ASL%20Ideas%20SpA" className="block px-3 py-1.5 rounded-lg hover:bg-[#F0F7FF]">
                        Oficina 01: Casa Matriz B2B
                      </Link>
                      <Link href="/sala-virtual?app=LAWENMOLL" className="block px-3 py-1.5 rounded-lg hover:bg-[#F0F7FF]">
                        Oficina 02: LAWENMOLL Salud
                      </Link>
                      <Link href="/sala-virtual?app=Wellness%20Web%20App" className="block px-3 py-1.5 rounded-lg hover:bg-[#F0F7FF]">
                        Oficina 03: Wellness Web App
                      </Link>
                      <Link href="/sala-virtual?app=Bienestar" className="block px-3 py-1.5 rounded-lg hover:bg-[#F0F7FF]">
                        Oficina 04: Sabiduría Ancestral
                      </Link>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider mb-2 border-b border-slate-200 pb-1 text-[#0C4A6E]">
                      Contacto Directo
                    </h4>
                    <p className="text-xs"><strong>WhatsApp:</strong> +56 9 8330 2145</p>
                    <p className="text-xs"><strong>Email:</strong> contacto@aslideas.cl</p>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className={`inline-block border text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider transition-colors duration-500 ${
          modoCalma 
            ? 'bg-[#0284C7]/15 text-[#0C4A6E] border-[#0284C7]' 
            : 'bg-[#E8A5A5]/30 text-[#1B4D3E] border-[#E8A5A5]'
        }`}>
          Red Cuerpo y Alma B2B — Inclusión & Ley TEA N° 21.545
        </span>
        <h2 className={`text-2xl md:text-4xl font-black max-w-4xl mx-auto leading-tight transition-colors duration-500 ${
          modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'
        }`}>
          Desarrollo y soluciones accesibles para PYME y comercio asociado
        </h2>
        <p className={`text-sm md:text-base max-w-3xl mx-auto leading-relaxed font-medium transition-colors duration-500 ${
          modoCalma ? 'text-[#0369A1]' : 'text-[#2D6A4F]'
        }`}>
          Diseñado por y para neurodivergencias (TEA/TDAH) y condiciones crónicas de salud. Al sumarte a nuestra red B2B, te favoreces al multiplicar tu alcance y cambiar la calidad de vida de miles de personas.
        </p>
      </section>

      {/* Grid de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* OFICINA 01 */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all duration-500 ${
          modoCalma 
            ? 'bg-white border-[#0284C7]/40 shadow-blue-100' 
            : 'bg-white border-[#1B4D3E]/30'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-white text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                modoCalma ? 'bg-[#0369A1]' : 'bg-[#1B4D3E]'
              }`}>
                Oficina 01
              </span>
              <span className={`text-xs font-extrabold ${modoCalma ? 'text-[#0369A1]' : 'text-[#1B4D3E]'}`}>
                Casa Matriz & Alianzas B2B
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white p-2 border-2 border-[#0284C7]/20 shadow-md flex items-center justify-center shrink-0">
                <img src="/logo-asl.png.png" alt="Logo ASL Ideas" className="w-full h-full object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <div>
                <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>ASL Ideas SpA</h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed mt-1">
                  Diseño y desarrollo de software B2B, vitrinas virtuales y consultoría UI/UX adaptada a Ley TEA N° 21.545 y ciberseguridad Ley N° 21.663.
                </p>
              </div>
            </div>
          </div>
          <Link href="/sala-virtual?app=ASL%20Ideas%20SpA" className={`w-full py-3 text-white font-bold text-xs rounded-xl transition text-center shadow-md block ${
            modoCalma ? 'bg-[#0369A1] hover:bg-[#0284C7]' : 'bg-[#1B4D3E] hover:bg-[#2D6A4F]'
          }`}>
            Ingresar a Casa Matriz B2B
          </Link>
        </div>

        {/* OFICINA 02 */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all duration-500 ${
          modoCalma 
            ? 'bg-white border-[#0284C7]/40 shadow-blue-100' 
            : 'bg-white border-[#2D6A4F]/30'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-white text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                modoCalma ? 'bg-[#0369A1]' : 'bg-[#2D6A4F]'
              }`}>
                Oficina 02
              </span>
              <span className={`text-xs font-extrabold ${modoCalma ? 'text-[#0369A1]' : 'text-[#2D6A4F]'}`}>
                Salud Integrativa & Fichas Cifradas
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white p-2 border-2 border-[#0284C7]/20 shadow-md flex items-center justify-center shrink-0">
                <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-full h-full object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <div>
                <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>LAWENMOLL</h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed mt-1">
                  Evaluación metabólica inteligente, fichas clínicas SOAP encriptadas (Ley N° 21.663) y plataforma de telemedicina integrativa.
                </p>
              </div>
            </div>
          </div>
          <Link href="/sala-virtual?app=LAWENMOLL" className={`w-full py-3 text-white font-bold text-xs rounded-xl transition text-center shadow-md block ${
            modoCalma ? 'bg-[#0369A1] hover:bg-[#0284C7]' : 'bg-[#2D6A4F] hover:bg-[#1B4D3E]'
          }`}>
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03 */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all duration-500 ${
          modoCalma 
            ? 'bg-white border-[#0284C7]/40 shadow-blue-100' 
            : 'bg-white border-[#B08D4B]/30'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-white text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                modoCalma ? 'bg-[#0284C7]' : 'bg-[#B08D4B]'
              }`}>
                Oficina 03
              </span>
              <span className={`text-xs font-extrabold ${modoCalma ? 'text-[#0369A1]' : 'text-[#B08D4B]'}`}>
                Movimiento Adaptado & Pausas Activas
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white p-2 border-2 border-[#0284C7]/20 shadow-md flex items-center justify-center shrink-0">
                <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness" className="w-full h-full object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <div>
                <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>Wellness Web App</h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed mt-1">
                  Salas virtuales en vivo (Lotus, Cielo, Bosque, Raíz), ejercicios sin impacto para reducir el cortisol y cocina demostrativa.
                </p>
              </div>
            </div>
          </div>
          <Link href="/sala-virtual?app=Wellness%20Web%20App" className={`w-full py-3 text-white font-bold text-xs rounded-xl transition text-center shadow-md block ${
            modoCalma ? 'bg-[#0284C7] hover:bg-[#0369A1]' : 'bg-[#B08D4B] hover:bg-[#8e7039]'
          }`}>
            Ingresar a Wellness Web App
          </Link>
        </div>

        {/* OFICINA 04 */}
        <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all duration-500 ${
          modoCalma 
            ? 'bg-white border-[#0284C7]/40 shadow-blue-100' 
            : 'bg-white border-[#1B4D3E]/30'
        }`}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-white text-[10px] font-black px-3 py-1 rounded-full uppercase ${
                modoCalma ? 'bg-[#0369A1]' : 'bg-[#1B4D3E]'
              }`}>
                Oficina 04
              </span>
              <span className={`text-xs font-extrabold ${modoCalma ? 'text-[#0369A1]' : 'text-[#1B4D3E]'}`}>
                Comunidad & Herbolaria Nativa
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white p-2 border-2 border-[#0284C7]/20 shadow-md flex items-center justify-center shrink-0">
                <img src="/logo-bienestar.png.png" alt="Logo Sabiduría Ancestral" className="w-full h-full object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <div>
                <h3 className={`text-xl font-extrabold ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>Sabiduría Ancestral / Bienestar</h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed mt-1">
                  Diario mural interactivo "Secretos de la Abuela", recetario herbolario nativo descargable en PDF y mensajería de bienestar.
                </p>
              </div>
            </div>
          </div>
          <Link href="/sala-virtual?app=Bienestar" className={`w-full py-3 text-white font-bold text-xs rounded-xl transition text-center shadow-md block ${
            modoCalma ? 'bg-[#0369A1] hover:bg-[#0284C7]' : 'bg-[#1B4D3E] hover:bg-[#2D6A4F]'
          }`}>
            Ingresar a Sabiduría Ancestral
          </Link>
        </div>

      </section>

      {/* Pie de Página Oficial */}
      <footer className={`text-white py-10 px-4 border-t-4 transition-colors duration-500 ${
        modoCalma 
          ? 'bg-[#0C4A6E] border-[#38BDF8]' 
          : 'bg-[#1B4D3E] border-[#B08D4B]'
      }`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div>
            <h3 className="text-base font-black mb-2">ASL Ideas SpA</h3>
            <p className="text-slate-100 leading-relaxed">
              Ecosistema de Soluciones Digitales y Diseños para PYMEs y Asociados.
              Inclusión y tecnología amable adaptada a la Ley TEA N° 21.545 y ciberseguridad Ley N° 21.663.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-2">Contacto Directo</h4>
            <p><strong>WhatsApp:</strong> +56 9 8330 2145</p>
            <p><strong>Email:</strong> contacto@aslideas.cl</p>
            <p>Santiago de Chile</p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-2">Cumplimiento Normativo</h4>
            <p className="text-slate-100 leading-relaxed">
              Plataforma desarrollada bajo estándares de accesibilidad cognitiva y protección de datos.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-4 border-t border-white/20 text-center text-slate-200 text-[11px]">
          © 2026 ASL Ideas SpA. Todos los derechos reservados.
        </div>
      </footer>

    </main>
  );
}
