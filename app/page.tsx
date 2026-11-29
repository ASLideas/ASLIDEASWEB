'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#0F172A] text-white'}`}>
      {/* Header Principal */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/30">
        <div className="flex items-center gap-3">
          <img
            src="/logo-asl.png.png"
            alt="Logo ASL Ideas SpA"
            className="w-12 h-12 object-contain rounded-2xl bg-white p-1 shadow-lg border border-[#B08D4B]/40"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#2D6A4F] dark:text-[#84A59D]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs text-slate-300">
              Ecosistema de Salud Digital Inclusiva & Red Cuerpo y Alma
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#1B4D3E] text-white border border-[#B08D4B]/40 hover:bg-[#2D6A4F] transition shadow-sm"
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#E8829C] text-white hover:bg-[#d66d87] transition shadow-md block"
          >
            Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor & Red Cuerpo y Alma */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className="bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider inline-block">
          Únete a la Red &quot;Cuerpo y Alma&quot; B2B
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white max-w-4xl mx-auto leading-tight">
          Transformamos la Salud Digital con Tecnología Amable, Accesible e Inclusiva
        </h2>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Diseñado por y para neurodivergencias (TEA/TDAH) y condiciones crónicas. Al sumarte a nuestra red como empresa, profesional o colaborador B2B, te favoreces al multiplicar tu alcance y cambiar la calidad de vida de miles de personas.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/logo-asl.png.png" alt="Logo ASL Ideas" className="w-9 h-9 object-contain rounded-lg bg-white p-0.5 shadow-sm border border-slate-600" />
                <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Oficina 01
                </span>
              </div>
              <span className="text-xs text-[#B08D4B] font-bold">Casa Matriz & Alianzas B2B</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              ASL Ideas SpA — Quiénes Somos & Red &quot;Cuerpo y Alma&quot;
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Quiénes Somos:</strong> Fundados por una Diseñadora Gráfica con neurodivergencia (TEA 1 / TDAH) y condiciones crónicas, transformamos la vivencia del autocuidado eliminando la sobrecarga sensorial y la culpa.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Beneficios de Suscribirse y Ser Colaborador B2B:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li><strong>Beneficio de Red:</strong> Formarás parte de la red &quot;Cuerpo y Alma&quot;, siendo favorecido para llegar a muchas más personas y potenciar tu impacto.</li>
                <li><strong>Cumplimiento Normativo:</strong> Consultoría en Ley TEA N° 21.545 y Ley de Ciberseguridad N° 21.663.</li>
                <li><strong>Vitrinas Accesibles:</strong> Software e infraestructura amable adaptada para PYMEs.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=ASL%20Ideas%20SpA"
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block border border-[#B08D4B]/30"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/logo-lawenmoll.jpg.png" alt="Logo LAWENMOLL" className="w-9 h-9 object-contain rounded-lg bg-white p-0.5 shadow-sm border border-slate-600" />
                <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Oficina 02
                </span>
              </div>
              <span className="text-xs text-[#B08D4B] font-bold">Diagnóstico & Telemedicina</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              LAWENMOLL — Salud Integrativa & Fichas Cifradas
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Plataforma inteligente de evaluación metabólica y seguimiento clínico integrativo, diseñada para conectar pacientes con terapeutas y médicos de forma segura.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Características Principales:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Test Metabólico y Composición Corporal Inteligente.</li>
                <li>Fichas Clínicas SOAP encriptadas bajo estándar Ley N° 21.663.</li>
                <li>Telemedicina integrativa con seguimiento continuo.</li>
              </ul>
            </div>
          </div>
          <Link
            href="/sala-virtual?app=LAWENMOLL"
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block border border-[#B08D4B]/30"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP (En Desarrollo) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#E8829C]/40 shadow-xl flex flex-col justify-between space-y-5 opacity-90">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/logo-wellness.jpg.jpg" alt="Logo Wellness Web App" className="w-9 h-9 object-contain rounded-lg bg-white p-0.5 shadow-sm border border-slate-600" />
                <span className="bg-[#E8829C]/80 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Oficina 03
                </span>
              </div>
              <span className="text-xs text-[#E8829C] font-bold">En Desarrollo</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Wellness Web App — Movimiento Adaptado & Gastronomía Consciente
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Espacio visual e interactivo para conectar mente y cuerpo. Rutinas de ejercicio sin salto para proteger tus articulaciones y reducir el cortisol urbano, junto a recetas saludables sin dietas punitivas.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Experiencia Interactiva & Conexión:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li><strong>Conexión con Profesores:</strong> Asiste a clases en vivo en salas virtuales temáticas o visita la cuenta/perfil del instructor en cualquier momento.</li>
                <li><strong>Gastronomía Saludable:</strong> Cocina demostrativa e ideas de alimentación nutritiva e integrativa.</li>
                <li><strong>Pausas Activas:</strong> Módulos anti-estrés diseñados para el entorno laboral y personal.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center shadow block uppercase tracking-wider"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR (En Desarrollo) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/40 shadow-xl flex flex-col justify-between space-y-5 opacity-90">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/logo-bienestar.png.png" alt="Logo Bienestar" className="w-9 h-9 object-contain rounded-lg bg-white p-0.5 shadow-sm border border-slate-600" />
                <span className="bg-[#1B4D3E]/80 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  Oficina 04
                </span>
              </div>
              <span className="text-xs text-[#B08D4B] font-bold">En Desarrollo</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Bienestar — App de Mensajería, Salud Holística & Conexión Comercial
            </h3>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              App interactiva de comunicación y retroalimentación en salud. Permite gestionar tu vida diaria, cuidar tu salud emocional y conectar con las mejores PYMEs y emprendimientos.
            </p>
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Módulos de Bienestar & Marketplace:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li><strong>Salud & Hábitos:</strong> Recordatorio de horas médicas, hidratación, registro de estado de ánimo y sugerencia de actividad física.</li>
                <li><strong>Módulo Morfeo:</strong> Seguimiento y recomendación para un descanso reparador.</li>
                <li><strong>Chat, Agenda & Shopping:</strong> Conecta a personas naturales con PYMEs recomendadas y visibiliza tus propios emprendimientos.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center shadow block uppercase tracking-wider"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* Más Aplicaciones & Vitrinas Asociadas en Desarrollo */}
      <section className="max-w-7xl mx-auto px-4 pb-16 space-y-6">
        <div className="border-t border-[#2D6A4F]/30 pt-8 text-center space-y-2">
          <h3 className="text-xl md:text-2xl font-black text-white">
            Más Aplicaciones & Vitrinas PYME en Desarrollo
          </h3>
          <p className="text-xs md:text-sm text-slate-300">
            Nuevas herramientas y espacios digitales para emprendedores y proyectos independientes
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 text-center space-y-2">
            <span className="text-xs font-black text-[#E8829C] uppercase tracking-wider block">P@pitos Luchones</span>
            <p className="text-[11px] text-slate-300">Vitrina y comunidad para emprendedores y comercios familiares independientes.</p>
            <span className="inline-block text-[9px] bg-slate-900 text-slate-400 px-2.5 py-1 rounded-full font-bold uppercase">En Desarrollo</span>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 text-center space-y-2">
            <span className="text-xs font-black text-[#84A59D] uppercase tracking-wider block">Nvikingos</span>
            <p className="text-[11px] text-slate-300">Tienda interactiva y catálogo comercial temático para marcas artesanales.</p>
            <span className="inline-block text-[9px] bg-slate-900 text-slate-400 px-2.5 py-1 rounded-full font-bold uppercase">En Desarrollo</span>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 text-center space-y-2">
            <span className="text-xs font-black text-[#B08D4B] uppercase tracking-wider block">Solos Trueques</span>
            <p className="text-[11px] text-slate-300">Plataforma colaborativa de trueque e intercambio comercial B2B entre PYMEs.</p>
            <span className="inline-block text-[9px] bg-slate-900 text-slate-400 px-2.5 py-1 rounded-full font-bold uppercase">En Desarrollo</span>
          </div>

          <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700 text-center space-y-2">
            <span className="text-xs font-black text-[#E8829C] uppercase tracking-wider block">Todo Aventura</span>
            <p className="text-[11px] text-slate-300">Vitrina digital para turismo, recreación y actividades al aire libre.</p>
            <span className="inline-block text-[9px] bg-slate-900 text-slate-400 px-2.5 py-1 rounded-full font-bold uppercase">En Desarrollo</span>
          </div>
        </div>
      </section>
    </main>
  );
}
