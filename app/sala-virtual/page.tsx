'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface Participante {
  id: string;
  nombre: string;
  rol: string;
  iniciales: string;
  mic: boolean;
  cam: boolean;
  colorBg: string;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const initialApp = searchParams.get('app') || 'ASL Ideas SpA';

  // 1. La Agenda va primero por defecto
  const [tabActiva, setTabActiva] = useState<'cita' | 'vivo'>('cita');
  
  // 2. Las 4 cámaras funcionando simultáneamente (Cuadrícula 2x2 por defecto)
  const [participantes, setParticipantes] = useState<Participante[]>([
    { id: 'p1', nombre: 'Casa Matriz ASL Ideas', rol: 'Anfitrión Principal', iniciales: 'ASL', mic: true, cam: true, colorBg: 'bg-cyan-900' },
    { id: 'p2', nombre: 'Tu Usuario (Local)', rol: 'Invitado #1', iniciales: 'TU', mic: false, cam: true, colorBg: 'bg-slate-800' },
    { id: 'p3', nombre: 'Dr. Alejandro Silva', rol: 'Médico Integrativo (Invitado #2)', iniciales: 'AS', mic: true, cam: true, colorBg: 'bg-emerald-900' },
    { id: 'p4', nombre: 'Contraparte Comercial', rol: 'Invitado #3 B2B', iniciales: 'CC', mic: false, cam: true, colorBg: 'bg-amber-950' }
  ]);

  // Transcripción en Vivo
  const [transcribiendo, setTranscribiendo] = useState(true);
  const [transcripcionTextos, setTranscripcionTextos] = useState<string[]>([
    '[10:00 AM] Sistema ASL: Sala Virtual iniciada. Ley TEA N° 21.545 & Ley N° 21.663.',
    '[10:01 AM] Casa Matriz ASL Ideas: Bienvenidos a la sesión de salud integrativa.'
  ]);

  // Formulario de Agenda
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('10:00 AM');
  const [reservaConfirmada, setReservaConfirmada] = useState(false);

  // Cámara Web Principal
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (tabActiva === 'vivo') {
      const pLocal = participantes.find(p => p.id === 'p2');
      if (pLocal && pLocal.cam) {
        navigator.mediaDevices?.getUserMedia({ video: true, audio: pLocal.mic })
          .then((stream) => {
            streamRef.current = stream;
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
            }
          })
          .catch((err) => {
            console.warn('Cámara Web simulada activa para casillas:', err);
          });
      } else {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(t => t.stop());
          streamRef.current = null;
        }
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
      }
    }
  }, [tabActiva, participantes]);

  // Transcripción continua por voz
  useEffect(() => {
    let interval: any;
    if (transcribiendo && tabActiva === 'vivo') {
      const frases = [
        'Dr. Alejandro Silva: Revisando parámetros de baja sobrecarga sensorial.',
        'Contraparte Comercial: Confirmamos disponibilidad para la vitrina virtual.',
        'Tu Usuario: Excelente, mantenemos la encriptación de datos según Ley N° 21.663.',
        'Casa Matriz ASL Ideas: Ficha SOAP actualizada en la sesión.'
      ];
      let idx = 0;
      interval = setInterval(() => {
        const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setTranscripcionTextos(prev => [...prev, `[${h}] ${frases[idx % frases.length]}`]);
        idx++;
      }, 4500);
    }
    return () => clearInterval(interval);
  }, [transcribiendo, tabActiva]);

  // 3. Funciones e iconos para agregar y quitar invitados/cámaras
  const agregarInvitado = () => {
    const num = participantes.length + 1;
    const nuevo: Participante = {
      id: `p${Date.now()}`,
      nombre: `Invitado #${num}`,
      rol: 'Participante Adicional',
      iniciales: `I${num}`,
      mic: true,
      cam: true,
      colorBg: 'bg-slate-800'
    };
    setParticipantes(prev => [...prev, nuevo]);
  };

  const quitarInvitado = (id: string) => {
    if (participantes.length <= 1) {
      alert('Debe haber al menos 1 cámara / participante activo en la sala.');
      return;
    }
    setParticipantes(prev => prev.filter(p => p.id !== id));
  };

  // 4. Alternar micrófono y cámara independientemente por participante
  const toggleCamara = (id: string) => {
    setParticipantes(prev => prev.map(p => p.id === id ? { ...p, cam: !p.cam } : p));
  };

  const toggleMic = (id: string) => {
    setParticipantes(prev => prev.map(p => p.id === id ? { ...p, mic: !p.mic } : p));
  };

  const handleSubmiteAgenda = (e: React.FormEvent) => {
    e.preventDefault();
    setReservaConfirmada(true);
  };

  return (
    <main className="min-h-screen bg-[#0F172A] text-white p-4 md:p-6 font-sans transition-colors duration-300">
      {/* Encabezado */}
      <header className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <img src="/logo-asl.png.png" alt="Logo ASL" className="w-10 h-10 object-contain rounded-full bg-white p-1 border border-cyan-400 shadow-sm" />
          <div>
            <h1 className="text-base md:text-lg font-black text-white tracking-tight">{initialApp} - Sala Virtual B2B</h1>
            <p className="text-xs text-cyan-300">Diseño Accesible (Ley TEA N° 21.545) & Ciberseguridad Ley N° 21.663</p>
          </div>
        </div>

        {/* Pestañas: Agenda va Primero */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-700">
          <button 
            type="button"
            onClick={() => setTabActiva('cita')} 
            className={`px-4 py-2 text-xs font-black rounded-xl transition flex items-center gap-2 ${tabActiva === 'cita' ? 'bg-[#0284C7] text-white shadow-md ring-2 ring-cyan-400/50' : 'text-slate-300 hover:text-white'}`}
          >
            <span>📅</span> 1. Agenda / Cita Previa
          </button>
          <button 
            type="button"
            onClick={() => setTabActiva('vivo')} 
            className={`px-4 py-2 text-xs font-black rounded-xl transition flex items-center gap-2 ${tabActiva === 'vivo' ? 'bg-[#0284C7] text-white shadow-md ring-2 ring-cyan-400/50' : 'text-slate-300 hover:text-white'}`}
          >
            <span>📹</span> 2. Videollamada en Vivo ({participantes.length})
          </button>
          <Link href="/" className="px-3 py-2 text-xs font-bold rounded-xl bg-[#B08D4B] hover:bg-[#96773D] text-white transition ml-1">
            Inicio
          </Link>
        </div>
      </header>

      {/* PESTAÑA 1: AGENDA (PRIMERO) */}
      {tabActiva === 'cita' && (
        <section className="max-w-2xl mx-auto py-6">
          <div className="bg-[#1E293B] p-6 md:p-8 rounded-3xl border border-cyan-500/30 shadow-2xl space-y-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 px-2.5 py-1 bg-cyan-950 rounded-md border border-cyan-800">
                Paso 1: Reserva de Atención
              </span>
              <h2 className="text-xl font-black text-white mt-2">Agendar Cita B2B en Sala Virtual</h2>
              <p className="text-xs text-slate-300 mt-1">
                Completa tus datos para agendar la atención. Al confirmar, podrás acceder directamente a la videollamada en vivo con las 4 cámaras.
              </p>
            </div>

            {reservaConfirmada && (
              <div className="p-4 rounded-2xl bg-emerald-950 border border-emerald-500 text-emerald-200 text-xs font-bold space-y-2">
                <p>✅ ¡Cita Agendada y Reservada con Éxito!</p>
                <p className="text-[11px] text-emerald-300 font-normal">Fecha: {fecha || 'Hoy'} a las {hora}. Todo listo para ingresar.</p>
                <button 
                  onClick={() => setTabActiva('vivo')}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl shadow transition mt-2"
                >
                  Ingresar a la Videollamada en Vivo Ahora ➔
                </button>
              </div>
            )}

            <form onSubmit={handleSubmiteAgenda} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre Completo *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Ej: María González" 
                    value={nombre} 
                    onChange={e => setNombre(e.target.value)}
                    className="w-full p-3 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:border-cyan-400 focus:outline-none" 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Correo Electrónico *</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="ejemplo@empresa.cl" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)}
                    className="w-full p-3 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:border-cyan-400 focus:outline-none" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Fecha de la Cita *</label>
                  <input 
                    type="date" 
                    required 
                    value={fecha} 
                    onChange={e => setFecha(e.target.value)}
                    className="w-full p-3 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:border-cyan-400 focus:outline-none" 
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Bloque de Hora *</label>
                  <select 
                    value={hora} 
                    onChange={e => setHora(e.target.value)}
                    className="w-full p-3 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-black text-sm rounded-xl shadow-lg transition cursor-pointer"
              >
                Confirmar Reserva B2B
              </button>
            </form>
          </div>
        </section>
      )}

      {/* PESTAÑA 2: VIDEOLLAMADA EN VIVO (LAS 4 CÁMARAS SIMULTÁNEAS) */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto space-y-4">
          {/* Barra de Controles para Agregar/Quitar Invitados */}
          <div className="bg-[#1E293B] p-3.5 rounded-2xl border border-slate-700/80 shadow-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-extrabold text-white">
                Grilla de Cámaras ({participantes.length} Participantes Activos)
              </span>
              <span className="text-[10px] text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/40 font-mono hidden sm:inline-block">
                Ley TEA & Encriptado Ley N° 21.663
              </span>
            </div>

            {/* Botones de Agregar y Quitar Cámaras */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={agregarInvitado}
                className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-md flex items-center gap-1.5 border border-emerald-400/40"
                title="Agregar una nueva cámara o invitado a la sala"
              >
                <span className="text-sm font-black">+</span> Agregar Cámara / Invitado
              </button>

              <button
                type="button"
                onClick={() => quitarInvitado(participantes[participantes.length - 1]?.id)}
                className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-600 transition flex items-center gap-1.5"
                title="Quitar la última cámara agregada"
              >
                <span className="text-sm font-black">-</span> Quitar Cámara
              </button>

              <button
                type="button"
                onClick={() => setTranscribiendo(!transcribiendo)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition ${transcribiendo ? 'bg-amber-500 text-slate-950 border-amber-300 animate-pulse' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
              >
                {transcribiendo ? 'Transcripción ON' : 'Transcribir Voz'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Grilla de Cámaras 2x2 (o adaptable según cantidad) */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {participantes.map((p) => (
                <div 
                  key={p.id} 
                  className="aspect-video bg-[#1E293B] rounded-2xl border-2 border-cyan-500/40 relative overflow-hidden flex items-center justify-center p-2 shadow-xl group transition-all duration-200 hover:border-cyan-400"
                >
                  {/* Botón de Ícono ✕ para quitar esta cámara de forma independiente */}
                  <button
                    type="button"
                    onClick={() => quitarInvitado(p.id)}
                    className="absolute top-3 left-3 w-7 h-7 rounded-full bg-red-600/90 hover:bg-red-700 text-white font-black text-xs flex items-center justify-center shadow-lg border border-white/20 transition z-20 group-hover:scale-110"
                    title={`Sacar cámara de ${p.nombre}`}
                  >
                    ✕
                  </button>

                  {/* Botones de Control de Cámara y Micrófono Independientes por Casilla */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-700 shadow-md z-20">
                    <button 
                      type="button"
                      onClick={() => toggleCamara(p.id)} 
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${p.cam ? 'bg-cyan-600 text-white border border-cyan-400' : 'bg-red-600 text-white'}`}
                      title={p.cam ? 'Apagar Cámara de esta casilla' : 'Encender Cámara de esta casilla'}
                    >
                      {p.cam ? 'Cam ON' : 'Cam OFF'}
                    </button>

                    <button 
                      type="button"
                      onClick={() => toggleMic(p.id)} 
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${p.mic ? 'bg-emerald-600 text-white border border-emerald-400' : 'bg-slate-700 text-slate-300'}`}
                      title={p.mic ? 'Silenciar Micrófono de esta casilla' : 'Activar Micrófono de esta casilla'}
                    >
                      {p.mic ? 'Mic ON' : 'Mic OFF'}
                    </button>
                  </div>

                  {/* Stream o Avatar de Cámara */}
                  {p.cam ? (
                    p.id === 'p2' ? (
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <div className={`w-full h-full rounded-xl ${p.colorBg} flex flex-col items-center justify-center p-4 border border-cyan-400/30 relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 to-slate-900/80"></div>
                        <div className="w-16 h-16 rounded-full bg-cyan-700 border-2 border-cyan-300 flex items-center justify-center text-white font-black text-xl shadow-xl z-10 animate-pulse">
                          {p.iniciales}
                        </div>
                        <p className="text-xs font-extrabold text-cyan-200 mt-2 z-10">Transmisión HD Activa</p>
                        <span className="text-[9px] text-emerald-400 font-mono mt-0.5 z-10">● Video en Vivo</span>
                      </div>
                    )
                  ) : (
                    <div className="text-center space-y-2 z-10">
                      <div className="w-16 h-16 mx-auto rounded-full bg-slate-800 border-2 border-slate-600 flex items-center justify-center text-slate-400 font-black text-xl shadow-lg">
                        {p.iniciales}
                      </div>
                      <p className="text-xs font-bold text-slate-400">Cámara Apagada</p>
                    </div>
                  )}

                  {/* Nombre y Estado del Participante */}
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2 z-20">
                    <span className={`w-2 h-2 rounded-full ${p.cam ? 'bg-cyan-400 animate-ping' : 'bg-slate-500'}`}></span>
                    {p.nombre} ({p.rol})
                    {p.mic && <span className="text-[9px] text-emerald-400 font-mono">🔊 Mic ON</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Panel Flotante de Transcripción por Voz */}
            <div className="bg-[#1E293B] p-4 rounded-2xl border border-cyan-500/30 shadow-xl flex flex-col justify-between space-y-3 min-h-[380px]">
              <div>
                <div className="flex items-center justify-between border-b border-slate-700/80 pb-2 mb-3">
                  <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">
                    Transcripción por Voz
                  </h3>
                  {transcribiendo && (
                    <span className="text-[9px] bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded animate-pulse">
                      Escuchando...
                    </span>
                  )}
                </div>

                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1 text-xs">
                  {transcripcionTextos.map((t, idx) => (
                    <div key={idx} className="p-2 bg-[#0F172A]/80 rounded-xl border border-slate-700 text-slate-200 text-[11px] leading-snug font-mono">
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[10px] text-slate-400 text-center border-t border-slate-700/60 pt-2">
                Cumplimiento de Inclusión Sensorial Ley TEA N° 21.545
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default function SalaVirtualPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 text-xs">Cargando Sala Virtual...</div>}>
      <SalaVirtualContent />
    </Suspense>
  );
}