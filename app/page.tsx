'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [modoCalma, setModoCalma] = useState(false);

  return (
    <main className={`min-h-screen transition-colors duration-300 ${modoCalma ? 'bg-[#FAF8F5] text-[#2C3E35]' : 'bg-[#0F172A] text-white'}`}>
      {/* Header Principal */}
      <header className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#2D6A4F]/40">
        <div className="flex items-center gap-3">
          <img
            src="/logo-asl.png.png"
            alt="Logo ASL Ideas SpA"
            className="w-11 h-11 object-contain rounded-xl bg-white p-1 shadow-md border border-[#B08D4B]/40"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#2D6A4F] dark:text-[#84A59D]">
              ASL Ideas SpA
            </h1>
            <p className="text-xs text-slate-300 font-medium">
              Ecosistema de Soluciones Digitales y Diseños para PYMEs y Asociados
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#1B4D3E] text-white border border-[#B08D4B]/40 hover:bg-[#2D6A4F] transition shadow-sm"
          >
            {modoCalma ? '🌿 Modo Calma Activo (TEA)' : 'Modo Calma Activo (TEA)'}
          </button>
          <Link
            href="/sala-virtual"
            className="px-4 py-2 text-xs font-bold rounded-xl bg-[#E8829C] text-white hover:bg-[#d66d87] transition shadow-md block"
          >
            Sala Virtual B2B
          </Link>
        </div>
      </header>

      {/* Banner Propuesta de Valor */}
      <section className="max-w-7xl mx-auto px-4 py-10 text-center space-y-4">
        <span className="bg-[#1B4D3E] text-white border border-[#B08D4B]/40 text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-sm">
          RED CUERPO Y ALMA B2B — ALIANZAS E INCLUSIÓN
        </span>
        <h2 className="text-2xl md:text-4xl font-black text-white max-w-4xl mx-auto leading-tight">
          Desarrollo y soluciones accesibles para PYME y comercio asociado
        </h2>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Diseñado por y para neurodivergencias (TEA/TDAH) y condiciones crónicas. Al sumarte a nuestra red como empresa, profesional o colaborador B2B, te favoreces al multiplicar tu alcance y cambiar la calidad de vida de miles de personas.
        </p>
      </section>

      {/* Secciones de las 4 Oficinas Virtuales */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* OFICINA 01: ASL IDEAS SPA */}
        <div className="bg-slate-800/90 p-6 rounded-3xl border-2 border-[#1B4D3E] shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 01
              </span>
              <span className="text-xs text-[#B08D4B] font-bold">Casa Matriz & Alianzas B2B</span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/logo-asl.png.png"
                alt="Logo ASL Ideas"
                className="w-10 h-10 object-contain rounded-xl bg-white p-1 border border-slate-600 shadow-sm flex-shrink-0"
              />
              <h3 className="text-lg md:text-xl font-extrabold text-white leading-snug">
                ASL Ideas SpA — Quienes Somos & Red Cuerpo y Alma
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              <strong>Quiénes Somos:</strong> Fundados por una Diseñadora Gráfica con neurodivergencia (TEA 1 / TDAH) y condiciones crónicas, transformamos la vivencia del autocuidado eliminando la sobrecarga sensorial y la culpa.
            </p>

            <div className="bg-slate-900/95 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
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
        <div className="bg-slate-800/90 p-6 rounded-3xl border-2 border-[#1B4D3E] shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 02
              </span>
              <span className="text-xs text-[#B08D4B] font-bold">Diagnóstico & Telemedicina</span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/logo-lawenmoll.jpg.png"
                alt="Logo LAWENMOLL"
                className="w-10 h-10 object-contain rounded-xl bg-white p-1 border border-slate-600 shadow-sm flex-shrink-0"
              />
              <h3 className="text-lg md:text-xl font-extrabold text-white leading-snug">
                LAWENMOLL — Salud Integrativa & Fichas Cifradas
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Plataforma inteligente de evaluación metabólica y seguimiento clínico integrativo, diseñada para conectar pacientes con terapeutas y médicos de forma segura.
            </p>

            <div className="bg-slate-900/95 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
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
        <div className="bg-slate-800/90 p-6 rounded-3xl border-2 border-[#E8829C]/50 shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#E8829C] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 03
              </span>
              <span className="text-xs text-[#E8829C] font-bold">En Desarrollo — Próximamente</span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/logo-wellness.jpg.jpg"
                alt="Logo Wellness Web App"
                className="w-10 h-10 object-contain rounded-xl bg-white p-1 border border-slate-600 shadow-sm flex-shrink-0"
              />
              <h3 className="text-lg md:text-xl font-extrabold text-white leading-snug">
                Wellness Web App — Movimiento Adaptado & Gastronomía
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Espacio visual e interactivo para conectar mente y cuerpo. Rutinas de ejercicio sin salto para reducir el cortisol urbano, junto a recetas saludables sin dietas punitivas.
            </p>

            <div className="bg-slate-900/95 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Experiencia Interactiva & Conexión:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Conexión con Profesores en vivo o visita su perfil público.</li>
                <li>Gastronomía Saludable y cocina demostrativa integrativa.</li>
                <li>Pausas Activas diseñadas para reducir el estrés.</li>
              </ul>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center border border-slate-600"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

        {/* OFICINA 04: BIENESTAR (En Desarrollo) */}
        <div className="bg-slate-800/90 p-6 rounded-3xl border-2 border-[#1B4D3E] shadow-xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="bg-[#1B4D3E] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase">
                Oficina 04
              </span>
              <span className="text-xs text-[#B08D4B] font-bold">En Desarrollo — Próximamente</span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/logo-bienestar.png.png"
                alt="Logo Bienestar"
                className="w-10 h-10 object-contain rounded-xl bg-white p-1 border border-slate-600 shadow-sm flex-shrink-0"
              />
              <h3 className="text-lg md:text-xl font-extrabold text-white leading-snug">
                Bienestar — Mensajería, Salud Holística & Shopping PYME
              </h3>
            </div>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              App interactiva de comunicación y retroalimentación en salud. Permite gestionar tu vida diaria, cuidar tu salud emocional y conectar con las mejores PYMEs y emprendimientos.
            </p>

            <div className="bg-slate-900/95 p-4 rounded-2xl border border-slate-700 text-xs space-y-2">
              <h4 className="font-bold text-[#E8829C]">Módulos de Bienestar & Marketplace:</h4>
              <ul className="space-y-1 text-slate-300 list-disc list-inside">
                <li>Registro de salud, horas médicas, agua, ánimo y descanso Morfeo.</li>
                <li>Chat, Agenda & Shopping para conectar personas y PYMEs.</li>
                <li>Espacio para visibilizar y potenciar tus emprendimientos.</li>
              </ul>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="w-full py-3 bg-slate-700 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed text-center border border-slate-600"
          >
            En Desarrollo — Próximamente
          </button>
        </div>

      </section>

      {/* SECCIÓN MÁS APLICACIONES EN DESARROLLO */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="border-t border-slate-700/60 pt-10 space-y-6">
          <div className="text-center space-y-2">
            <span className="bg-[#E8829C]/20 text-[#E8829C] border border-[#E8829C]/40 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              Nuevos Emprendimientos & Vitrinas Asociadas
            </span>
            <h3 className="text-xl md:text-2xl font-black text-white">
              Más Aplicaciones en Desarrollo
            </h3>
            <p className="text-xs md:text-sm text-slate-400 max-w-2xl mx-auto">
              Plataformas y módulos especializados que formarán parte del ecosistema ASL Ideas SpA para potenciar a PYMEs y emprendimientos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* App 1: P@pitos luchones */}
            <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#E8829C]/20 text-[#E8829C] flex items-center justify-center font-bold text-xs mx-auto">
                👨‍👧‍👦
              </div>
              <h4 className="font-bold text-sm text-white">P@pitos Luchones</h4>
              <p className="text-[11px] text-slate-400">
                Vitrina y red de apoyo para comercios independientes y familias emprendedoras.
              </p>
              <span className="inline-block text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full font-semibold">
                En Desarrollo
              </span>
            </div>

            {/* App 2: Nvikingos */}
            <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#1B4D3E]/40 text-[#84A59D] flex items-center justify-center font-bold text-xs mx-auto">
                ⚔️
              </div>
              <h4 className="font-bold text-sm text-white">Nvikingos</h4>
              <p className="text-[11px] text-slate-400">
                Plataforma interactiva y espacio comercial temático para marcas de autor.
              </p>
              <span className="inline-block text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full font-semibold">
                En Desarrollo
              </span>
            </div>

            {/* App 3: Solos trueques */}
            <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#B08D4B]/20 text-[#B08D4B] flex items-center justify-center font-bold text-xs mx-auto">
                🔄
              </div>
              <h4 className="font-bold text-sm text-white">Solos Trueques</h4>
              <p className="text-[11px] text-slate-400">
                Sistema colaborativo de intercambio de productos y servicios entre PYMEs.
              </p>
              <span className="inline-block text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full font-semibold">
                En Desarrollo
              </span>
            </div>

            {/* App 4: Todo aventura */}
            <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-center">
              <div className="w-8 h-8 rounded-full bg-[#2D6A4F]/30 text-[#2D6A4F] flex items-center justify-center font-bold text-xs mx-auto">
                🏔️
              </div>
              <h4 className="font-bold text-sm text-white">Todo Aventura</h4>
              <p className="text-[11px] text-slate-400">
                Vitrina digital para turismo, servicios al aire libre y actividades de bienestar.
              </p>
              <span className="inline-block text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full font-semibold">
                En Desarrollo
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
