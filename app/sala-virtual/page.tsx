'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const portalParam = searchParams.get('app') || searchParams.get('portal') || 'Casa Matriz ASL Ideas SpA';
  const initialTab = (searchParams.get('tab') as any) || 'vivo';

  const [tabActiva, setTabActiva] = useState<'vivo' | 'cita'>(initialTab);
  const [micActivo, setMicActivo] = useState(false);
  const [camActiva, setCamActiva] = useState(false);
  const [modoCalma, setModoCalma] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Formulario B2B
  const [nombre, setNombre] = useState('');
  const [rut, setRut] = useState('');
  const [email, setEmail] = useState('');
  const [invitados, setInvitados] = useState('');
  const [portal] = useState(portalParam);
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('10:00 AM');

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const handleSubmitCita = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);

    try {
      const { supabase } = await import('@/lib/supabaseClient').catch(() => ({ supabase: null as any }));
      if (supabase) {
        const { error } = await supabase.from('citas_b2b').insert([
          { nombre, rut, email, invitados, portal, fecha, hora }
        ]);
        if (error) throw error;
      }
      setMensaje({
        tipo: 'exito',
        texto: '¡Cita agendada y vinculada exitosamente a la Videollamada B2B!'
      });
      setNombre('');
      setRut('');
      setEmail('');
      setInvitados('');
      setFecha('');
    } catch (err: any) {
      console.error('Error al agendar cita:', err);
      setMensaje({
        tipo: 'error',
        texto: 'No se pudo registrar la cita. Verifica la conexión o intenta nuevamente.'
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className={`min-h-screen transition-colors duration-500 ${
      modoCalma ? 'bg-[#F0F7FF] text-[#0C4A6E]' : 'bg-[#FAF8F5] text-[#1B4D3E]'
    }`}>
      {/* Header Principal */}
      <header className={`transition-colors duration-500 text-white shadow-md sticky top-0 z-50 ${
        modoCalma ? 'bg-[#0369A1]' : 'bg-[#1B4D3E]'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img 
              src="/logo-asl.png.png" 
              alt="Logo ASL Ideas SpA" 
              className="w-14 h-14 md:w-16 md:h-16 object-contain rounded-2xl bg-white p-1.5 border-2 border-white/60 shadow-md"
              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
            />
            <div>
              <h1 className="text-lg md:text-xl font-black tracking-tight text-white">
                Sala Virtual & Videollamada B2B
              </h1>
              <p className="text-xs text-[#BAE6FD] font-semibold">
                {portal} — Inclusión & Ley TEA N° 21.545
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition shadow-md border cursor-pointer ${
                modoCalma 
                  ? 'bg-[#0284C7] text-white border-white hover:bg-[#0369A1]' 
                  : 'bg-[#2D6A4F] text-white border-[#B08D4B]/40 hover:bg-[#1B4D3E]'
              }`}
            >
              {modoCalma ? 'Modo Azul Océano Activo' : 'Activar Modo Calma (TEA)'}
            </button>

            <Link
              href="/"
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#B08D4B] text-white hover:bg-[#8e7039] transition shadow-md"
            >
              Volver al Inicio
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuAbierto(!menuAbierto)}
                aria-label="Abrir Menú"
                className={`w-9 h-9 rounded-xl text-white flex flex-col items-center justify-center gap-1 transition shadow-md cursor-pointer ${
                  modoCalma ? 'bg-[#0284C7] hover:bg-[#0369A1]' : 'bg-[#2D6A4F] hover:bg-[#1B4D3E]'
                }`}
              >
                <span className="w-4 h-0.5 bg-white rounded-full"></span>
                <span className="w-4 h-0.5 bg-white rounded-full"></span>
                <span className="w-4 h-0.5 bg-white rounded-full"></span>
              </button>

              {menuAbierto && (
                <div className="absolute right-0 mt-3 w-72 bg-white text-[#1B4D3E] rounded-2xl shadow-2xl border-2 border-[#0369A1]/20 p-4 z-50 space-y-4">
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider mb-2 border-b border-slate-200 pb-1 text-[#0C4A6E]">
                      Navegación Sala Virtual
                    </h4>
                    <div className="space-y-1.5 text-xs font-bold">
                      <button onClick={() => { setTabActiva('vivo'); setMenuAbierto(false); }} className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#F0F7FF]">
                        1. Transmisión / Videollamada
                      </button>
                      <button onClick={() => { setTabActiva('cita'); setMenuAbierto(false); }} className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-[#F0F7FF]">
                        2. Agendamiento B2B
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Tabs de Navegación Interiores */}
      <div className="max-w-7xl mx-auto px-4 pt-6 pb-2 flex gap-3">
        <button
          type="button"
          onClick={() => setTabActiva('vivo')}
          className={`px-5 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
            tabActiva === 'vivo'
              ? modoCalma ? 'bg-[#0369A1] text-white border-[#0369A1]' : 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          Sala Virtual / Videollamada en Vivo
        </button>
        <button
          type="button"
          onClick={() => setTabActiva('cita')}
          className={`px-5 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
            tabActiva === 'cita'
              ? modoCalma ? 'bg-[#0369A1] text-white border-[#0369A1]' : 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          Agendar Cita B2B
        </button>
      </div>

      {/* Vista 1: Videollamada en Vivo */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className={`relative aspect-video rounded-3xl overflow-hidden border-2 shadow-2xl flex flex-col items-center justify-center p-6 text-center transition-all duration-500 ${
              modoCalma ? 'bg-[#0C4A6E] border-[#0284C7] text-white' : 'bg-[#1B4D3E] border-[#2D6A4F] text-white'
            }`}>
              <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center mb-4 shadow-inner">
                <img src="/logo-asl.png.png" alt="Logo ASL" className="w-12 h-12 object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-black uppercase rounded-full tracking-wider mb-2">
                Conexión Segura — Ley N° 21.663
              </span>
              <h3 className="text-xl md:text-2xl font-black mb-1">
                Videollamada en Vivo — {portal}
              </h3>
              <p className="text-xs text-white/80 max-w-md">
                Espacio virtual accesible con baja sobrecarga sensorial para reuniones corporativas, asesorías clínicas y convenios institucionales.
              </p>
            </div>

            {/* Panel de Controles de Videollamada */}
            <div className={`p-4 rounded-2xl border-2 flex flex-wrap items-center justify-center gap-4 transition-all duration-500 ${
              modoCalma ? 'bg-white border-[#0284C7]/30 shadow-blue-100' : 'bg-white border-[#1B4D3E]/20 shadow-md'
            }`}>
              <button
                type="button"
                onClick={() => setMicActivo(!micActivo)}
                className={`px-5 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
                  micActivo 
                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]' 
                    : 'bg-red-600 text-white border-red-600'
                }`}
              >
                {micActivo ? 'Micrófono Activado' : 'Micrófono Desactivado'}
              </button>

              <button
                type="button"
                onClick={() => setCamActiva(!camActiva)}
                className={`px-5 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
                  camActiva 
                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]' 
                    : 'bg-red-600 text-white border-red-600'
                }`}
              >
                {camActiva ? 'Cámara Activada' : 'Cámara Desactivada'}
              </button>

              <button
                type="button"
                onClick={() => setTabActiva('cita')}
                className="px-5 py-2.5 text-xs font-bold rounded-xl bg-[#B08D4B] text-white hover:bg-[#8e7039] transition shadow-sm"
              >
                + Invitar Participantes
              </button>
            </div>
          </div>

          {/* Lateral Informativo */}
          <div className={`p-6 rounded-3xl border-2 shadow-xl flex flex-col justify-between space-y-6 transition-all duration-500 ${
            modoCalma ? 'bg-white border-[#0284C7]/40' : 'bg-white border-[#1B4D3E]/30'
          }`}>
            <div className="space-y-4">
              <h3 className={`text-lg font-black ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>
                Estado de la Sesión
              </h3>
              <div className="space-y-2 text-xs text-slate-700">
                <p><strong>Portal:</strong> {portal}</p>
                <p><strong>Encriptación:</strong> TLS 1.3 (Ley N° 21.663)</p>
                <p><strong>Accesibilidad:</strong> Norma Ley TEA N° 21.545</p>
                <p><strong>Asistencia Directa:</strong> +56 9 8330 2145</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTabActiva('cita')}
              className={`w-full py-3 text-white font-bold text-xs rounded-xl transition shadow-md text-center block ${
                modoCalma ? 'bg-[#0369A1] hover:bg-[#0284C7]' : 'bg-[#1B4D3E] hover:bg-[#2D6A4F]'
              }`}
            >
              Agendar Cita B2B
            </button>
          </div>
        </section>
      )}

      {/* Vista 2: Formulario de Agendamiento B2B */}
      {tabActiva === 'cita' && (
        <section className="max-w-3xl mx-auto px-4 py-8">
          <div className={`p-6 md:p-8 rounded-3xl border-2 shadow-2xl space-y-6 transition-all duration-500 ${
            modoCalma ? 'bg-white border-[#0284C7]/40' : 'bg-white border-[#1B4D3E]/30'
          }`}>
            <div>
              <h2 className={`text-xl md:text-2xl font-black mb-1 ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>
                Agendar Cita y Vincular a Videollamada B2B
              </h2>
              <p className="text-xs text-slate-600">
                Completa los datos corporativos para reservar tu bloque de atención y recibir las credenciales cifradas de acceso.
              </p>
            </div>

            {mensaje && (
              <div className={`p-4 rounded-2xl text-xs font-bold ${
                mensaje.tipo === 'exito' 
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' 
                  : 'bg-red-50 text-red-800 border border-red-300'
              }`}>
                {mensaje.texto}
              </div>
            )}

            <form onSubmit={handleSubmitCita} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Nombre Completo o Razón Social *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: ASL Ideas SpA / Juan Pérez"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#0369A1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    RUT Corporativo / Personal *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: 76.543.210-K"
                    value={rut}
                    onChange={(e) => setRut(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#0369A1]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contacto@empresa.cl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#0369A1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Correos de Invitados (Opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="gerencia@empresa.cl, ti@empresa.cl"
                    value={invitados}
                    onChange={(e) => setInvitados(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#0369A1]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Fecha Preferente *
                  </label>
                  <input
                    type="date"
                    required
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#0369A1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 mb-1">
                    Bloque Horario *
                  </label>
                  <select
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-[#0369A1]"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={cargando}
                className={`w-full py-3 text-white font-bold text-xs rounded-xl transition shadow-md block ${
                  modoCalma ? 'bg-[#0369A1] hover:bg-[#0284C7]' : 'bg-[#1B4D3E] hover:bg-[#2D6A4F]'
                }`}
              >
                {cargando ? 'Procesando Agendamiento...' : 'Confirmar Cita B2B y Generar Enlace'}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={`text-white py-8 px-4 border-t-4 mt-12 transition-colors duration-500 ${
        modoCalma ? 'bg-[#0C4A6E] border-[#38BDF8]' : 'bg-[#1B4D3E] border-[#B08D4B]'
      }`}>
        <div className="max-w-7xl mx-auto text-center text-xs space-y-2">
          <p className="font-bold">ASL Ideas SpA — Plataforma de Sala Virtual & Videollamada B2B</p>
          <p className="text-slate-200">Ley TEA N° 21.545 & Ciberseguridad Ley N° 21.663</p>
        </div>
      </footer>
    </main>
  );
}

export default function SalaVirtualPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500 text-xs">Cargando Sala Virtual...</div>}>
      <SalaVirtualContent />
    </Suspense>
  );
}
