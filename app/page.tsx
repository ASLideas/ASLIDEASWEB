'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#0F172A] text-white'}`}>
      {/* Header Principal */}
      <header className="max-w-7xl mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/30">
        <div className="flex items-center gap-4">
          <img
            src="/logo-asl.png.png"
            alt="Logo ASL Ideas SpA"
            className="w-16 h-16 object-contain rounded-2xl bg-white p-1.5 shadow-lg border-2 border-[#B08D4B]/60 flex-shrink-0"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#2D6A4F] dark:text-[#84A59D]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs md:text-sm text-slate-300">
              Ecosistema de Salud Digital Inclusiva & Red Cuerpo y Alma
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-4 py-2.5 text-xs font-bold rounded-xl bg-[#1B4D3E] text-white border border-[#B08D4B]/40 hover:bg-[#2D6A4F] transition shadow-sm"
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Activar Modo Calma (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className="px-5 py-2.5 text-xs font-bold rounded-xl bg-[#E8829C] text-white hover:bg-[#d66d87] transition shadow-md block"
          >
            Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor & Red Cuerpo y Alma */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className="bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block">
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
      <section className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA (Quiénes Somos & Red B2B) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 01
              </span>
              <span className="text-xs text-[#B08D4B] font-bold">Casa Matriz & Alianzas B2B</span>
            </div>

            <div className="flex items-center gap-4">
              <img 
                src="/logo-asl.png.png" 
                alt="Logo ASL Ideas" 
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 border-2 border-[#B08D4B]/40 shadow-md flex-shrink-0" 
              />
              <h3 className="text-xl font-extrabold text-white leading-snug">
                ASL Ideas SpA — Quiénes Somos & Red &quot;Cuerpo y Alma&quot;
              </h3>
            </div>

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
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block border border-[#B08D4B]/30 uppercase tracking-wider"
          >
            Ingresar a Casa Matriz & Red B2B
          </Link>
        </div>

        {/* OFICINA 02: LAWENMOLL (Salud Integrativa) */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 02
              </span>
              <span className="text-xs text-[#B08D4B] font-bold">Diagnóstico & Telemedicina</span>
            </div>

            <div className="flex items-center gap-4">
              <img 
                src="/logo-lawenmoll.jpg.png" 
                alt="Logo LAWENMOLL" 
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 border-2 border-[#1B4D3E] shadow-md flex-shrink-0" 
              />
              <h3 className="text-xl font-extrabold text-white leading-snug">
                LAWENMOLL — Salud Integrativa & Fichas Cifradas
              </h3>
            </div>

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
            className="w-full py-3 bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold text-xs rounded-xl transition text-center shadow-lg block border border-[#B08D4B]/30 uppercase tracking-wider"
          >
            Ingresar a LAWENMOLL
          </Link>
        </div>

        {/* OFICINA 03: WELLNESS WEB APP */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#E8829C]/50 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#E8829C] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 03
              </span>
              <span className="text-xs text-[#E8829C] font-bold">En Desarrollo — Próximamente</span>
            </div>

            <div className="flex items-center gap-4">
              <img 
                src="/logo-wellness.jpg.jpg" 
                alt="Logo Wellness Web App" 
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 border-2 border-[#E8829C]/40 shadow-md flex-shrink-0" 
              />
              <h3 className="text-xl font-extrabold text-white leading-snug">
                Wellness Web App — Movimiento Adaptado & Gastronomía
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Espacio visual e interactivo para conectar mente y cuerpo. Rutinas de ejercicio sin salto para proteger tus articulaciones y reducir el cortisol urbano, junto a recetas saludables sin dietas punitivas.
            </p>

            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Experiencia Interactiva & Conexión:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li><strong>Conexión con Profesores:</strong> Clases en vivo en salas virtuales o visita perfiles de instructores.</li>
                <li><strong>Gastronomía Saludable:</strong> Cocina demostrativa e ideas de alimentación nutritiva.</li>
                <li><strong>Pausas Activas:</strong> Módulos anti-estrés diseñados para el entorno laboral y personal.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center uppercase tracking-wider"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR */}
        <div className="bg-slate-800/80 p-6 rounded-3xl border-2 border-[#1B4D3E]/60 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 04
              </span>
              <span className="text-xs text-[#B08D4B] font-bold">En Desarrollo — Próximamente</span>
            </div>

            <div className="flex items-center gap-4">
              <img 
                src="/logo-bienestar.png.png" 
                alt="Logo Bienestar" 
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 border-2 border-[#1B4D3E] shadow-md flex-shrink-0" 
              />
              <h3 className="text-xl font-extrabold text-white leading-snug">
                Bienestar — App de Mensajería, Salud Holística & Shopping PYME
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              App interactiva de comunicación y retroalimentación en salud. Permite gestionar tu vida diaria, cuidar tu salud emocional y conectar con las mejores PYMEs y emprendimientos.
            </p>

            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Módulos de Bienestar & Marketplace:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li><strong>Salud & Hábitos:</strong> Registro de horas médicas, agua, ánimo y sugerencia física.</li>
                <li><strong>Módulo Morfeo:</strong> Seguimiento y recomendación para un descanso reparador.</li>
                <li><strong>Chat, Agenda & Shopping:</strong> Conecta usuarios con PYMEs recomendadas.</li>
              </ul>
            </div>
          </div>
          <button
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center uppercase tracking-wider"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* Sección Adicional: Más Aplicaciones PYME en Desarrollo */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="border-t border-slate-700/60 pt-10 text-center mb-8">
          <h3 className="text-xl md:text-2xl font-black text-white">
            Más Aplicaciones & Vitrinas ASL Ideas SpA (En Desarrollo)
          </h3>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Próximos lanzamientos e iniciativas de comercio asociado para la comunidad PYME
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 space-y-2">
            <span className="text-[10px] font-extrabold bg-[#E8829C]/20 text-[#E8829C] px-2.5 py-0.5 rounded-full uppercase">Próximamente</span>
            <h4 className="font-bold text-white text-base">P@pitos Luchones</h4>
            <p className="text-xs text-slate-300">Vitrina y comunidad para emprendedores y comercios familiares independientes.</p>
          </div>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 space-y-2">
            <span className="text-[10px] font-extrabold bg-[#E8829C]/20 text-[#E8829C] px-2.5 py-0.5 rounded-full uppercase">Próximamente</span>
            <h4 className="font-bold text-white text-base">Nvikingos</h4>
            <p className="text-xs text-slate-300">Tienda interactiva y catálogo comercial temático/artesanal.</p>
          </div>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 space-y-2">
            <span className="text-[10px] font-extrabold bg-[#E8829C]/20 text-[#E8829C] px-2.5 py-0.5 rounded-full uppercase">Próximamente</span>
            <h4 className="font-bold text-white text-base">Solos Trueques</h4>
            <p className="text-xs text-slate-300">Plataforma colaborativa de trueque y cooperación B2B entre PYMEs.</p>
          </div>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700 space-y-2">
            <span className="text-[10px] font-extrabold bg-[#E8829C]/20 text-[#E8829C] px-2.5 py-0.5 rounded-full uppercase">Próximamente</span>
            <h4 className="font-bold text-white text-base">Todo Aventura</h4>
            <p className="text-xs text-slate-300">Vitrina digital para turismo, recreación y actividades al aire libre.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
