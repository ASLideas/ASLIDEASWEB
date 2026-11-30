'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(true);
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#121E19] text-white'}`}>
      
      {/* BARRA SUPERIOR DE NAVEGACIÓN Y HEADER RESPONSIVO */}
      <header className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#2D6A4F]/20">
        
        {/* IDENTIDAD ASL IDEAS SPA */}
        <div className="flex items-center gap-3.5">
          <img 
            src="/logo-asl.png.png" 
            alt="Logo ASL Ideas SpA" 
            className="w-12 h-12 md:w-[52px] md:h-[52px] object-contain rounded-2xl bg-white p-1 shadow-md border border-[#E8A5A5]/40" 
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#1B4D3E]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs font-bold text-[#52796F]">
              Visualización, Diseño & Desarrollo de Aplicaciones a Medida
            </p>
          </div>
        </div>

        {/* CONTROLES Y MENÚ */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
          
          {/* BOTÓN MODO CALMA TEA */}
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-3.5 py-2 text-xs font-bold rounded-xl bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884]/50 hover:bg-[#D4D6BF] transition shadow-sm"
          >
            {modoCalma ? '🌿 Modo Calma (Ley TEA)' : 'Activar Modo Calma'}
          </button>

          {/* BOTÓN SALA VIRTUAL B2B */}
          <Link
            href="/sala-virtual"
            className="px-4 py-2 text-xs font-black rounded-xl bg-[#1B4D3E] text-white hover:bg-[#2D6A4F] transition shadow-md flex items-center gap-2"
          >
            Ingresar a Sala Virtual B2B
          </Link>

          {/* BOTÓN MENÚ DESPLEGABLE (3 LÍNEAS / HAMBURGUESA) */}
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="p-2.5 rounded-xl bg-[#FAF8F5] text-[#1B4D3E] border border-[#2D6A4F]/30 hover:bg-[#E6E7D5] transition flex items-center justify-center"
            aria-label="Abrir Menú"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* MENÚ DESPLEGABLE DE NAVEGACIÓN COMPLETO */}
      {menuAbierto && (
        <div className="max-w-7xl mx-auto px-4 py-6 bg-[#FAF8F5] border-b-2 border-[#97A884]/40 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#2C3E35]">
            
            {/* COLUMNA 1: SALAS VIRTUALES */}
            <div className="space-y-2 bg-white/70 p-4 rounded-2xl border border-[#97A884]/30">
              <h4 className="font-extrabold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Oficinas Virtuales
              </h4>
              <ul className="space-y-1.5 font-medium">
                <li><Link href="/sala-virtual?app=ASL" className="hover:text-[#1B4D3E] hover:underline">• Oficina 01: ASL Ideas SpA (Casa Matriz)</Link></li>
                <li><Link href="/sala-virtual?app=LAWENMOLL" className="hover:text-[#1B4D3E] hover:underline">• Oficina 02: LAWENMOLL (Salud Integrativa)</Link></li>
                <li><span className="text-slate-400">• Oficina 03: Wellness Web App (Próximamente)</span></li>
                <li><span className="text-slate-400">• Oficina 04: Sabiduría Ancestral (Próximamente)</span></li>
              </ul>
            </div>

            {/* COLUMNA 2: SERVICIOS Y LEYES */}
            <div className="space-y-2 bg-white/70 p-4 rounded-2xl border border-[#97A884]/30">
              <h4 className="font-extrabold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Normativas & Inclusión
              </h4>
              <ul className="space-y-1.5 font-medium">
                <li>• Ley TEA N° 21.545: Baja Carga Sensorial</li>
                <li>• Ley N° 21.663: Proteccion Fichas Cifradas</li>
                <li>• Desarrollo de Software a Medida PYME</li>
                <li>• Inclusión Laboral Neurodivergente</li>
              </ul>
            </div>

            {/* COLUMNA 3: CONTACTO DIRECTO */}
            <div className="space-y-2 bg-white/70 p-4 rounded-2xl border border-[#97A884]/30">
              <h4 className="font-extrabold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Contacto & Redes Oficiales
              </h4>
              <p className="text-slate-600">WhatsApp Oficial: <strong>+56 9 8330 2145</strong></p>
              <p className="text-slate-600">Correo: <strong>aslideas1979@gmail.com</strong></p>
              <p className="text-slate-600">Ubicación: <strong>Región de Los Lagos, Chile</strong></p>
            </div>
          </div>
        </div>
      )}

      {/* BANNER PRINCIPAL DE PROPUESTA DE VALOR LOTUS */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className="bg-[#E6E7D5] text-[#1B4D3E] border border-[#97A884]/60 text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
          TECNOLOGÍA CON ALMA & EMPATÍA | BAJA CARGA SENSORIAL (LEY TEA N° 21.545)
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-[#1B4D3E] max-w-4xl mx-auto leading-tight">
          Diseñamos y desarrollamos soluciones tecnológicas amables y herramientas digitales a medida para emprendedores, PYMEs y comercios asociados.
        </h2>
        <p className="text-sm md:text-base text-[#2C3E35] max-w-3xl mx-auto leading-relaxed font-medium">
          ASL Ideas SpA Casa Matriz combina diseño gráfico de alta sensibilidad visual con ingeniería de software accesible. Aunque nacimos impulsando el ecosistema de la salud y el bienestar integrativo, creamos plataformas e interfaces visuales adaptadas para potenciar negocios en cualquier área del mercado.
        </p>
      </section>

      {/* SECCIÓN DE LAS 4 OFICINAS VIRTUALES */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA */}
        <div className="bg-white p-6 rounded-3xl border-2 border-[#97A884]/40 shadow-lg flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 01
              </span>
              <img src="/logo-asl.png.png" alt="Logo ASL" className="w-10 h-10 object-contain rounded-lg bg-white p-0.5 border border-slate-200" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1B4D3E]">
              ASL Ideas SpA
            </h3>
            <p className="text-xs md:text-sm text-[#2C3E35] leading-relaxed">
              <strong>Casa Matriz & Desarrollo de Apps:</strong> Empresa dedicada a la visualización, diseño gráfico y desarrollo de software a medida para PYMEs y comercios asociados en distintas industrias.
            </p>
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#97A884]/30 text-xs space-y-2">
              <h4 className="font-bold text-[#1B4D3E]">Misión & Inclusión Laboral:</h4>
              <p className="text-[#2C3E35]">
                Diseñar aplicaciones web y móviles amables con baja carga sensorial, adaptadas a personas neurodivergentes y neurotípicas, otorgando mayor visibilidad e integrando a personas con discapacidad al mundo laboral bajo ciberseguridad Ley N° 21.663.
              </p>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA&logo=/logo-asl.png.png"
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-extrabold text-xs rounded-xl transition text-center shadow-md block"
          >
            Ingresar a Casa Matriz ASL Ideas SpA
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL */}
        <div className="bg-white p-6 rounded-3xl border-2 border-[#97A884]/40 shadow-lg flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#52796F] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 02
              </span>
              <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-10 h-10 object-contain rounded-lg bg-white p-0.5 border border-slate-200" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1B4D3E]">
              LAWENMOLL — Vitrina Virtual Integrativa
            </h3>
            <p className="text-xs md:text-sm text-[#2C3E35] leading-relaxed">
              Plataforma pionera de vitrina virtual integrativa para diagnóstico preventivo y acompañamiento en enfermedades. Permite realizar tests de composición metabólica y conectar de forma segura a usuarios y servicios.
            </p>
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#97A884]/30 text-xs space-y-2">
              <h4 className="font-bold text-[#1B4D3E]">Herramientas Visuales & Conexión:</h4>
              <ul className="space-y-1 text-[#2C3E35] list-disc list-inside font-medium">
                <li>Tests visuales de composición metabólica y hábitos.</li>
                <li>Reportes inteligentes y fichas de apoyo visual.</li>
                <li>Conexión segura entre usuarios y servicios integrativos.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=LAWENMOLL&logo=/logo-lawenmoll.jpg.png"
            className="w-full py-3 bg-[#52796F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-md block"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP */}
        <div className="bg-white p-6 rounded-3xl border-2 border-[#E8A5A5]/60 shadow-lg flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#FFE29A] text-[#8A5A00] border border-[#E6C693] text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 03 — En Construcción
              </span>
              <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness" className="w-10 h-10 object-contain rounded-lg bg-white p-0.5 border border-slate-200" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1B4D3E]">
              Wellness Web App — Movimiento Adaptado
            </h3>
            <p className="text-xs md:text-sm text-[#2C3E35] leading-relaxed">
              Herramienta visual e interactiva para conectar cuerpo y mente. Clases de movimiento adaptado sin impacto articular y espacio de gastronomía consciente.
            </p>
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#97A884]/30 text-xs space-y-2">
              <h4 className="font-bold text-[#1B4D3E]">Salas Temáticas & Próximamente:</h4>
              <ul className="space-y-1 text-[#2C3E35] list-disc list-inside font-medium">
                <li>Salas virtuales: Lotus, Cielo, Bosque, Raíz.</li>
                <li>Videoteca de pausas activas sin impacto.</li>
                <li>Cocina demostrativa sin dietas restrictivas.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-200 text-slate-500 font-extrabold text-xs rounded-xl cursor-not-allowed text-center shadow-inner block"
          >
            Próximamente Disponible
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR / SABIDURÍA ANCESTRAL */}
        <div className="bg-white p-6 rounded-3xl border-2 border-[#E8A5A5]/60 shadow-lg flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="bg-[#FFE29A] text-[#8A5A00] border border-[#E6C693] text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 04 — En Construcción
              </span>
              <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-10 h-10 object-contain rounded-lg bg-white p-0.5 border border-slate-200" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1B4D3E]">
              Sabiduría Ancestral — Bienestar Integrativo
            </h3>
            <p className="text-xs md:text-sm text-[#2C3E35] leading-relaxed">
              Comunidad inclusiva enfocada en fitoterapia nativa, técnicas de descanso y espacio de visibilización para pequeños productores y artesanos.
            </p>
            <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-[#97A884]/30 text-xs space-y-2">
              <h4 className="font-bold text-[#1B4D3E]">Módulos de Bienestar:</h4>
              <ul className="space-y-1 text-[#2C3E35] list-disc list-inside font-medium">
                <li>Módulo Morfeo: gestión de descanso consciente.</li>
                <li>Fitoterapia nativa y conocimientos ancestrales.</li>
                <li>Comercio justo y vitrina artesanal asociativa.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-200 text-slate-500 font-extrabold text-xs rounded-xl cursor-not-allowed text-center shadow-inner block"
          >
            Próximamente Disponible
          </button>
        </div>

      </section>

      {/* SECCIÓN INFERIOR DE PRÓXIMAS ALIANZAS PYME */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-white/80 p-6 md:p-8 rounded-3xl border border-[#97A884]/40 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-lg md:text-xl font-black text-[#1B4D3E]">
              Ecosistema PYME & Alianzas en Desarrollo
            </h3>
            <p className="text-xs md:text-sm text-slate-600">
              Plataformas e iniciativas comerciales creadas con la ingeniería accesible de ASL Ideas SpA.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#97A884]/30 space-y-1">
              <h4 className="font-extrabold text-xs text-[#1B4D3E]">P@pitos Luchones</h4>
              <p className="text-[11px] text-slate-500">Red de apoyo y comercio</p>
            </div>
            <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#97A884]/30 space-y-1">
              <h4 className="font-extrabold text-xs text-[#1B4D3E]">Nvikingos</h4>
              <p className="text-[11px] text-slate-500">Tienda & vestuario temático</p>
            </div>
            <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#97A884]/30 space-y-1">
              <h4 className="font-extrabold text-xs text-[#1B4D3E]">Solos Trueques</h4>
              <p className="text-[11px] text-slate-500">Plataforma de intercambio</p>
            </div>
            <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#97A884]/30 space-y-1">
              <h4 className="font-extrabold text-xs text-[#1B4D3E]">Todo Aventura</h4>
              <p className="text-[11px] text-slate-500">Turismo & actividades locales</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
