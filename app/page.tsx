'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <main
      className={`min-h-screen transition-colors duration-300 font-sans ${
        modoCalma
          ? 'bg-[#101D2B] text-[#E2E8F0]'
          : 'bg-[#FAF8F5] text-[#1B4D3E]'
      }`}
    >
      {/* Header Principal Lotus / Pastel */}
      <header
        className={`sticky top-0 z-50 transition-colors shadow-md ${
          modoCalma
            ? 'bg-[#1E293B] border-b border-slate-700 text-white'
            : 'bg-[#1B4D3E] text-white rounded-b-2xl'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          {/* Logo Marca & Subtitulo */}
          <div className="flex items-center gap-3">
            <div className="w-13 h-13 md:w-[52px] md:h-[52px] bg-white rounded-2xl p-1 shadow-md border-2 border-[#A8B58A]/60 flex items-center justify-center shrink-0">
              <img
                src="/logo-asl.png.png"
                alt="Logo ASL Ideas SpA"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-white">
                ASL Ideas SpA
              </h1>
              <p className="text-xs text-[#E8A5A5] font-semibold">
                Ecosistema de Soluciones Digitales y Diseños para PYMEs y Asociados
              </p>
            </div>
          </div>

          {/* Acciones Header */}
          <div className="flex items-center gap-3">
            {/* Boton Modo Calma */}
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`hidden sm:inline-flex px-4 py-2 text-xs font-bold rounded-xl transition border shadow-sm ${
                modoCalma
                  ? 'bg-[#78ACE9] text-[#101D2B] border-[#90B2D9] hover:bg-[#90B2D9]'
                  : 'bg-[#A8B58A] text-[#1B4D3E] border-[#52796F] hover:bg-[#52796F] hover:text-white'
              }`}
            >
              {modoCalma ? 'Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
            </button>

            {/* Link Sala Virtual B2B */}
            <Link
              href="/sala-virtual"
              className="px-4 py-2 text-xs font-bold rounded-xl bg-[#E8A5A5] text-[#1B4D3E] hover:bg-[#d88f8f] transition shadow-md font-black"
            >
              Sala Virtual B2B
            </Link>

            {/* Boton Menú Desplegable 3 Lineas */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuAbierto(!menuAbierto)}
                aria-label="Abrir Menú Principal"
                className="w-10 h-10 rounded-xl bg-[#52796F] text-white flex flex-col items-center justify-center gap-1 hover:bg-[#1B4D3E] transition border border-[#A8B58A]/50 shadow-md cursor-pointer"
              >
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
                <span className="w-5 h-0.5 bg-white rounded-full"></span>
              </button>

              {/* Menú Desplegable Flotante */}
              {menuAbierto && (
                <div className="absolute right-0 mt-3 w-80 bg-white text-[#1B4D3E] rounded-2xl shadow-2xl border-2 border-[#52796F]/30 p-5 z-50 space-y-4">
                  <div>
                    <h4 className="text-xs font-black uppercase text-[#52796F] tracking-wider mb-2 border-b border-slate-200 pb-1">
                      Salas Virtuales & Agenda
                    </h4>
                    <div className="space-y-1.5 text-xs font-bold">
                      <Link
                        href="/sala-virtual?app=ASL%20Ideas%20SpA"
                        className="block px-3 py-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#1B4D3E] transition"
                        onClick={() => setMenuAbierto(false)}
                      >
                        Oficina 01: Casa Matriz ASL Ideas SpA
                      </Link>
                      <Link
                        href="/sala-virtual?app=LAWENMOLL"
                        className="block px-3 py-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#1B4D3E] transition"
                        onClick={() => setMenuAbierto(false)}
                      >
                        Oficina 02: LAWENMOLL Salud Integrativa
                      </Link>
                      <Link
                        href="/sala-virtual?app=Wellness%20Web%20App"
                        className="block px-3 py-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#1B4D3E] transition"
                        onClick={() => setMenuAbierto(false)}
                      >
                        Oficina 03: Wellness Web App
                      </Link>
                      <Link
                        href="/sala-virtual?app=Bienestar"
                        className="block px-3 py-1.5 rounded-lg hover:bg-[#FAF8F5] text-[#1B4D3E] transition"
                        onClick={() => setMenuAbierto(false)}
                      >
                        Oficina 04: Bienestar & Shopping PYME
                      </Link>
                      <Link
                        href="/sala-virtual?tab=cita"
                        className="block px-3 py-2 rounded-xl bg-[#52796F] text-white text-center font-bold hover:bg-[#1B4D3E] transition mt-2 shadow-sm"
                        onClick={() => setMenuAbierto(false)}
                      >
                        Agendar Cita B2B
                      </Link>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase text-[#52796F] tracking-wider mb-2 border-b border-slate-200 pb-1">
                      Nuestras Redes Sociales
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs font-bold text-[#52796F]">
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        LinkedIn
                      </a>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Instagram
                      </a>
                      <a
                        href="https://tiktok.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        TikTok
                      </a>
                      <a
                        href="https://youtube.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        YouTube
                      </a>
                      <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        Facebook
                      </a>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black uppercase text-[#52796F] tracking-wider mb-2 border-b border-slate-200 pb-1">
                      Contacto Directo
                    </h4>
                    <div className="text-xs space-y-1 text-slate-700 font-medium">
                      <p>
                        <strong>Fono WhatsApp:</strong> +56 9 8330 2145
                      </p>
                      <p>
                        <strong>Email:</strong> contacto@aslideas.cl
                      </p>
                      <a
                        href="#contacto"
                        className="text-[#52796F] font-bold underline block pt-1"
                        onClick={() => setMenuAbierto(false)}
                      >
                        Ir a Formulario de Contacto
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Banner Principal Propuesta de Valor */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span
          className={`inline-block border text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm ${
            modoCalma
              ? 'bg-[#78ACE9]/20 text-[#78ACE9] border-[#90B2D9]/40'
              : 'bg-[#E8A5A5]/30 text-[#1B4D3E] border-[#E8A5A5]'
          }`}
        >
          Red Cuerpo y Alma B2B — Alianzas e Inclusión (Ley TEA N° 21.545)
        </span>
        <h2
          className={`text-2xl md:text-4xl font-black max-w-4xl mx-auto leading-tight ${
            modoCalma ? 'text-[#90B2D9]' : 'text-[#1B4D3E]'
          }`}
        >
          Desarrollo y soluciones accesibles para PYME y comercio asociado
        </h2>
        <p
          className={`text-sm md:text-base max-w-3xl mx-auto leading-relaxed ${
            modoCalma ? 'text-slate-300' : 'text-[#52796F]'
          }`}
        >
          Diseñado por y para neurodivergencias (TEA/TDAH) y condiciones crónicas.
          Al sumarte a nuestra red como empresa, profesional o colaborador B2B,
          te favoreces al multiplicar tu alcance y cambiar la calidad de vida de
          miles de personas.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* OFICINA 01: ASL IDEAS SPA */}
        <div
          className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all ${
            modoCalma
              ? 'bg-[#1E293B] border-[#78ACE9]/30 text-white'
              : 'bg-white border-[#52796F]/30 text-[#1B4D3E]'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina Virtual 01
              </span>
              <span className="text-xs bg-[#E6E7D5] text-[#1B4D3E] font-extrabold px-3 py-1 rounded-full border border-[#97A884]">
                Oficina Oficial Activa
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-[#52796F]/40 p-1 flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/logo-asl.png.png"
                  alt="Logo ASL Ideas SpA"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">ASL Ideas SpA</h3>
                <p className="text-xs text-[#52796F] font-bold">
                  Casa Matriz — Desarrollo B2B & Licencias Inclusivas
                </p>
              </div>
            </div>

            <p
              className={`text-xs md:text-sm leading-relaxed ${
                modoCalma ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              <strong>Quiénes Somos:</strong> Especialistas en desarrollo de
              software accesible a medida para municipalidades, empresas e
              instituciones de salud. Creamos vitrinas virtuales y entornos
              digitales amables con baja carga sensorial.
            </p>

            <div
              className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma
                  ? 'bg-[#0B132B] border-slate-700 text-slate-200'
                  : 'bg-[#FAF8F5] border-[#A8B58A]/50 text-slate-700'
              }`}
            >
              <h4 className="font-bold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Beneficios de Suscribirse & Colaborador B2B:
              </h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <strong>Beneficio de Red:</strong> Formarás parte de la red
                  Cuerpo y Alma B2B para potenciar tu alcance.
                </li>
                <li>
                  <strong>Cumplimiento Normativo:</strong> Consultoría en Ley
                  TEA N° 21.545 y Ley de Ciberseguridad N° 21.663.
                </li>
                <li>
                  <strong>Vitrinas Accesibles:</strong> Software e
                  infraestructura amable adaptada para PYMEs.
                </li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA"
            className="w-full py-3 bg-[#52796F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-md block uppercase tracking-wider"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL */}
        <div
          className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all ${
            modoCalma
              ? 'bg-[#1E293B] border-[#78ACE9]/30 text-white'
              : 'bg-white border-[#52796F]/30 text-[#1B4D3E]'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina Virtual 02
              </span>
              <span className="text-xs bg-[#E6E7D5] text-[#1B4D3E] font-extrabold px-3 py-1 rounded-full border border-[#97A884]">
                Oficina Oficial Activa
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-[#52796F]/40 p-1 flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/logo-lawenmoll.jpg.png"
                  alt="Logo LAWENMOLL"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">LAWENMOLL</h3>
                <p className="text-xs text-[#52796F] font-bold">
                  Salud Integrativa & Fichas Clínicas Protegidas
                </p>
              </div>
            </div>

            <p
              className={`text-xs md:text-sm leading-relaxed ${
                modoCalma ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Plataforma inteligente de evaluación metabólica y seguimiento
              clínico integrativo, diseñada para conectar pacientes con
              terapeutas y médicos de forma segura.
            </p>

            <div
              className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma
                  ? 'bg-[#0B132B] border-slate-700 text-slate-200'
                  : 'bg-[#FAF8F5] border-[#A8B58A]/50 text-slate-700'
              }`}
            >
              <h4 className="font-bold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Características Principales:
              </h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>Test Metabólico y Composición Corporal Inteligente.</li>
                <li>
                  Fichas Clínicas SOAP encriptadas bajo estándar Ley N°
                  21.663.
                </li>
                <li>Telemedicina integrativa con seguimiento continuo.</li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-3 bg-[#52796F] hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-md block uppercase tracking-wider"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP */}
        <div
          className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all ${
            modoCalma
              ? 'bg-[#1E293B] border-[#78ACE9]/30 text-white'
              : 'bg-white border-[#52796F]/30 text-[#1B4D3E]'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#676E5E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina Virtual 03
              </span>
              <span className="text-xs bg-[#FFE29A] text-[#8A5A00] font-extrabold px-3 py-1 rounded-full border border-[#E6C693]">
                En Construcción
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-[#52796F]/40 p-1 flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/logo-wellness.jpg.jpg"
                  alt="Logo Wellness"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">Wellness Web App</h3>
                <p className="text-xs text-[#52796F] font-bold">
                  Movimiento Adaptado & Gastronomía Consciente
                </p>
              </div>
            </div>

            <p
              className={`text-xs md:text-sm leading-relaxed ${
                modoCalma ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Espacio visual e interactivo para conectar mente y cuerpo. Rutinas
              de ejercicio sin salto para proteger articulaciones y reducir el
              cortisol urbano, junto a recetas saludables sin dietas punitivas.
            </p>

            <div
              className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma
                  ? 'bg-[#0B132B] border-slate-700 text-slate-200'
                  : 'bg-[#FAF8F5] border-[#A8B58A]/50 text-slate-700'
              }`}
            >
              <h4 className="font-bold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Experiencia Interactiva & Conexión:
              </h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <strong>Conexión con Profesores:</strong> Clases en vivo en
                  salas temáticas y visita a perfiles de instructores.
                </li>
                <li>
                  <strong>Gastronomía Saludable:</strong> Cocina demostrativa e
                  ideas de alimentación nutritiva.
                </li>
                <li>
                  <strong>Pausas Activas:</strong> Módulos anti-estrés diseñados
                  para entorno laboral.
                </li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=Wellness%20Web%20App"
            className="w-full py-3 bg-[#52796F]/80 hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-md block uppercase tracking-wider"
          >
            Ingresar a Wellness Web App
          </Link>
        </div>

        {/* OFICINA 04: SABIDURÍA ANCESTRAL / BIENESTAR */}
        <div
          className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-5 transition-all ${
            modoCalma
              ? 'bg-[#1E293B] border-[#78ACE9]/30 text-white'
              : 'bg-white border-[#52796F]/30 text-[#1B4D3E]'
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#2D3A47] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina Virtual 04
              </span>
              <span className="text-xs bg-[#FFE29A] text-[#8A5A00] font-extrabold px-3 py-1 rounded-full border border-[#E6C693]">
                En Construcción
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border-2 border-[#52796F]/40 p-1 flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/logo-bienestar.png.png"
                  alt="Logo Bienestar"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-extrabold">
                  Sabiduría Ancestral / Bienestar
                </h3>
                <p className="text-xs text-[#52796F] font-bold">
                  Comunidad Inclusiva & Fitoterapia Nativa
                </p>
              </div>
            </div>

            <p
              className={`text-xs md:text-sm leading-relaxed ${
                modoCalma ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Comunidad para la divulgación de medicina herbolaria nativa y
              secretos familiares. Preserva y difunde conocimientos tradicionales
              de fitoterapia chilena con recetarios en PDF.
            </p>

            <div
              className={`p-4 rounded-2xl border text-xs space-y-2 ${
                modoCalma
                  ? 'bg-[#0B132B] border-slate-700 text-slate-200'
                  : 'bg-[#FAF8F5] border-[#A8B58A]/50 text-slate-700'
              }`}
            >
              <h4 className="font-bold text-[#1B4D3E] uppercase tracking-wider text-[11px]">
                Servicios & Módulos Clave:
              </h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <strong>Diario Mural Secretos de la Abuela:</strong> Módulo
                  colaborativo de la comunidad.
                </li>
                <li>
                  <strong>Recetario Herbolario PDF:</strong> Descarga directa
                  de guías nativas ilustradas.
                </li>
                <li>
                  <strong>Asistente Empático Virtual:</strong> Orientación en
                  hábitos saludables cotidianos.
                </li>
              </ul>
            </div>
          </div>

          <Link
            href="/sala-virtual?app=Bienestar"
            className="w-full py-3 bg-[#52796F]/80 hover:bg-[#1B4D3E] text-white font-bold text-xs rounded-xl transition text-center shadow-md block uppercase tracking-wider"
          >
            Ingresar a Sabiduría Ancestral / Bienestar
          </Link>
        </div>
      </section>

      {/* Seccion de Aplicaciones PYME Asociadas en Desarrollo */}
      <section className="max-w-7xl mx-auto px-4 pb-16 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-[#52796F] bg-[#E6E7D5] px-4 py-1 rounded-full border border-[#97A884]">
            Próximas Vitrinas & Alianzas PYME
          </span>
          <h3 className="text-xl md:text-2xl font-black text-[#1B4D3E]">
            Ecosistema de Aplicaciones en Desarrollo
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* App 1: P@pitos luchones */}
          <div className="bg-white p-5 rounded-2xl border-2 border-[#52796F]/20 shadow-md space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold bg-[#FFE29A] text-[#8A5A00] px-2.5 py-0.5 rounded-full border border-[#E6C693]">
                En Desarrollo
              </span>
              <h4 className="text-lg font-black text-[#1B4D3E]">P@pitos Luchones</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Vitrina y red de apoyo comercial para emprendedores y pymes familiares independientes.
              </p>
            </div>
            <button
              disabled
              className="w-full py-2 bg-slate-200 text-slate-500 font-bold text-xs rounded-xl cursor-not-allowed text-center"
            >
              Próximamente
            </button>
          </div>

          {/* App 2: Nvikingos */}
          <div className="bg-white p-5 rounded-2xl border-2 border-[#52796F]/20 shadow-md space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold bg-[#FFE29A] text-[#8A5A00] px-2.5 py-0.5 rounded-full border border-[#E6C693]">
                En Desarrollo
              </span>
              <h4 className="text-lg font-black text-[#1B4D3E]">Nvikingos</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Catálogo comercial interactivo y temática artesanal para marcas de diseño y confección.
              </p>
            </div>
            <button
              disabled
              className="w-full py-2 bg-slate-200 text-slate-500 font-bold text-xs rounded-xl cursor-not-allowed text-center"
            >
              Próximamente
            </button>
          </div>

          {/* App 3: Solos trueques */}
          <div className="bg-white p-5 rounded-2xl border-2 border-[#52796F]/20 shadow-md space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold bg-[#FFE29A] text-[#8A5A00] px-2.5 py-0.5 rounded-full border border-[#E6C693]">
                En Desarrollo
              </span>
              <h4 className="text-lg font-black text-[#1B4D3E]">Solos Trueques</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Plataforma colaborativa de intercambio justo de bienes y servicios entre emprendimientos B2B.
              </p>
            </div>
            <button
              disabled
              className="w-full py-2 bg-slate-200 text-slate-500 font-bold text-xs rounded-xl cursor-not-allowed text-center"
            >
              Próximamente
            </button>
          </div>

          {/* App 4: Todo aventura */}
          <div className="bg-white p-5 rounded-2xl border-2 border-[#52796F]/20 shadow-md space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold bg-[#FFE29A] text-[#8A5A00] px-2.5 py-0.5 rounded-full border border-[#E6C693]">
                En Desarrollo
              </span>
              <h4 className="text-lg font-black text-[#1B4D3E]">Todo Aventura</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Portal digital para la visibilización de pymes de turismo, recreación al aire libre y bienestar.
              </p>
            </div>
            <button
              disabled
              className="w-full py-2 bg-slate-200 text-slate-500 font-bold text-xs rounded-xl cursor-not-allowed text-center"
            >
              Próximamente
            </button>
          </div>
        </div>
      </section>

      {/* Pie de Pagina & Contacto */}
      <footer
        id="contacto"
        className="bg-[#1B4D3E] text-white py-12 px-4 border-t-4 border-[#A8B58A]"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-black mb-2">ASL Ideas SpA</h3>
            <p className="text-xs text-[#E8A5A5] leading-relaxed">
              Ecosistema de Soluciones Digitales y Diseños para PYMEs y Asociados.
              Inclusión y tecnología amable adaptada para Ley TEA N° 21.545.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-2">Contacto Directo</h4>
            <p className="text-xs text-slate-200">Fono WhatsApp: +56 9 8330 2145</p>
            <p className="text-xs text-slate-200">Email: contacto@aslideas.cl</p>
            <p className="text-xs text-slate-200">Santiago de Chile</p>
          </div>
          <div>
            <h4 className="text-sm font-bold mb-2">Redes Oficiales & Normativa</h4>
            <div className="flex flex-wrap gap-3 text-xs text-slate-200 mb-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                TikTok
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                YouTube
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Facebook
              </a>
            </div>
            <p className="text-[11px] text-slate-300">
              Cumplimiento Ley N° 21.545 (Derechos TEA) y Ley N° 21.663
              (Ciberseguridad).
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-4 border-t border-slate-700 text-center text-slate-300 text-[11px]">
          © 2026 ASL Ideas SpA. Todos los derechos reservados.
        </div>
      </footer>
    </main>
  );
}
