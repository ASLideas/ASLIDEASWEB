'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface LineaChat {
  id: string;
  autor: string;
  hora: string;
  texto: string;
}

interface Participante {
  id: string;
  nombre: string;
  rol: string;
  iniciales: string;
  micActivo: boolean;
  camActiva: boolean;
  esHablando?: boolean;
  esManoLevantada?: boolean;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as any) || 'vivo';
  const appParam = searchParams.get('app') || searchParams.get('portal') || 'Casa Matriz ASL Ideas SpA';

  const [tabActiva, setTabActiva] = useState<'vivo' | 'cita'>(initialTab);
  const [modoCalma, setModoCalma] = useState(false);

  const [micActivo, setMicActivo] = useState(false);
  const [camActiva, setCamActiva] = useState(false);
  const [compartiendoPantalla, setCompartiendoPantalla] = useState(false);
  const [manoLevantada, setManoLevantada] = useState(false);
  const [panelLateral, setPanelLateral] = useState<'ninguno' | 'chat' | 'participantes' | 'notas'>('chat');

  const videoLocalRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    async function toggleHardware() {
      if (!camActiva && !micActivo) {
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
        }
        if (videoLocalRef.current) {
          videoLocalRef.current.srcObject = null;
        }
        return;
      }

      try {
        if (typeof window !== 'undefined' && navigator.mediaDevices) {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: camActiva ? { width: { ideal: 1280 }, height: { ideal: 720 } } : false,
            audio: micActivo
          });
          mediaStreamRef.current = stream;
          if (videoLocalRef.current && camActiva) {
            videoLocalRef.current.srcObject = stream;
          }
        }
      } catch (err) {
        console.warn('Acceso a camara/microfono no disponible o denegado.');
      }
    }
    toggleHardware();

    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [camActiva, micActivo]);

  const [participantes, setParticipantes] = useState<Participante[]>([
    { id: 'p1', nombre: 'Casa Matriz ASL Ideas', rol: 'Anfitrion', iniciales: 'ASL', micActivo: true, camActiva: true, esHablando: true },
    { id: 'p2', nombre: 'Tu Usuario (Local)', rol: 'Participante', iniciales: 'TU', micActivo: micActivo, camActiva: camActiva },
    { id: 'p3', nombre: 'Dr. Alejandro Silva', rol: 'Medico Integrativo', iniciales: 'AS', micActivo: false, camActiva: true },
    { id: 'p4', nombre: 'Contraparte Comercial', rol: 'Invitado', iniciales: 'CC', micActivo: false, camActiva: false }
  ]);

  const [mensajesChat, setMensajesChat] = useState<LineaChat[]>([
    { id: '1', autor: 'Sistema ASL', hora: '10:00 AM', texto: 'Bienvenido a la reunion virtual. Cumplimiento Ley TEA N° 21.545 y Ciberseguridad Ley N° 21.663.' },
    { id: '2', autor: 'Casa Matriz ASL Ideas', hora: '10:01 AM', texto: 'Hola a todos. Iniciamos la sesion de revision de acuerdos.' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');

  const handleEnviarMensaje = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoMensaje.trim()) return;
    setMensajesChat((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        autor: 'Tu Usuario',
        hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        texto: nuevoMensaje.trim()
      }
    ]);
    setNuevoMensaje('');
  };

  const listaRegiones = [
    'Region Metropolitana',
    'Region de Valparaiso',
    'Region del Biobio',
    'Region de Antofagasta',
    'Region de La Araucania',
    'Region de Coquimbo',
    'Region del Libertador General Bernardo O Higgins',
    'Region del Maule',
    'Region de Los Lagos',
    'Region de Tarapaca',
    'Region de Atacama',
    'Region de Los Rios',
    'Region de Arica y Parinacota',
    'Region de Aysen del General Carlos Ibanez del Campo',
    'Region de Magallanes y de la Antartica Chilena',
    'Region de Nuble'
  ];

  const listaComunas = [
    'Providencia',
    'Santiago',
    'Las Condes',
    'Nunoa',
    'Maipu',
    'La Florida',
    'Vitacura',
    'Lo Barnechea',
    'Penalolen',
    'Pudahuel',
    'Quilicura',
    'San Miguel',
    'Vina del Mar',
    'Valparaiso',
    'Concepcion',
    'Antofagasta',
    'Temuco',
    'Puerto Montt',
    'La Serena',
    'Rancagua',
    'Talca',
    'Iquique',
    'Arica',
    'Chillan',
    'Valdivia',
    'Punta Arenas',
    'Otra Comuna'
  ];

  const listaCiudades = [
    'Santiago',
    'Valparaiso',
    'Concepcion',
    'Vina del Mar',
    'Antofagasta',
    'Temuco',
    'Puerto Montt',
    'La Serena',
    'Rancagua',
    'Talca',
    'Iquique',
    'Arica',
    'Chillan',
    'Valdivia',
    'Punta Arenas',
    'Coyhaique',
    'Otra Ciudad'
  ];

  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [rolCi, setRolCi] = useState('');
  const [nombreFantasia, setNombreFantasia] = useState('');
  const [email, setEmail] = useState('');
  const [motivoConsulta, setMotivoConsulta] = useState('Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)');
  const [comuna, setComuna] = useState('Providencia');
  const [region, setRegion] = useState('Region Metropolitana');
  const [ciudad, setCiudad] = useState('Santiago');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('10:00 AM');

  const [cargando, setCargando] = useState(false);
  const [mensajeForm, setMensajeForm] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const handleSubmitCita = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setMensajeForm(null);
    try {
      setMensajeForm({
        tipo: 'exito',
        texto: 'Cita agendada y reservada exitosamente.'
      });
      setNombre('');
      setApellidos('');
      setRolCi('');
      setNombreFantasia('');
      setEmail('');
      setMotivoConsulta('Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)');
      setComuna('Providencia');
      setRegion('Region Metropolitana');
      setCiudad('Santiago');
      setFecha('');
    } catch (err: any) {
      setMensajeForm({ tipo: 'error', texto: 'No se pudo agendar la cita. Por favor intenta nuevamente.' });
    } finally {
      setCargando(false);
    }
  };

  const theme = modoCalma
    ? {
        bg: 'bg-[#F0F7FF]',
        text: 'text-[#0C4A6E]',
        header: 'bg-[#0369A1]',
        teamsBg: 'bg-[#EBF3FA]',
        teamsHeader: 'bg-[#0284C7]',
        teamsCard: 'bg-white border-[#0284C7]/30 text-[#0C4A6E]',
        accent: 'bg-[#0369A1] hover:bg-[#0284C7] text-white'
      }
    : {
        bg: 'bg-[#181818]',
        text: 'text-slate-100',
        header: 'bg-[#202020]',
        teamsBg: 'bg-[#1F1F1F]',
        teamsHeader: 'bg-[#292929]',
        teamsCard: 'bg-[#2D2D2D] border-slate-700 text-slate-100',
        accent: 'bg-[#464EB8] hover:bg-[#3B42A0] text-white'
      };

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${theme.bg} ${theme.text}`}>
      <header className={`px-4 py-2.5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 ${theme.header}`}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#464EB8] flex items-center justify-center font-black text-white text-xs shadow-sm">
            TEAMS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <h1 className="text-sm sm:text-base font-bold text-white tracking-tight">
                {appParam} - Sala de Reunion Microsoft Teams
              </h1>
            </div>
            <p className="text-[11px] text-slate-400">Canal Seguro | Ciberseguridad Ley N° 21.663 & Ley TEA N° 21.545</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-700/60 hover:bg-slate-700 text-slate-200 border border-slate-600 transition"
          >
            {modoCalma ? 'Modo Oceano Activo' : 'Activar Modo Calma'}
          </button>
          <Link
            href="/"
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#B08D4B] hover:bg-[#96773D] text-white transition shadow-sm"
          >
            Inicio
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2 flex items-center gap-2 border-b border-slate-700/50">
        <button
          type="button"
          onClick={() => setTabActiva('vivo')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            tabActiva === 'vivo'
              ? 'bg-[#464EB8] text-white shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          Videollamada en Vivo
        </button>
        <button
          type="button"
          onClick={() => setTabActiva('cita')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            tabActiva === 'cita'
              ? 'bg-[#464EB8] text-white shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
          }`}
        >
          Agenda
        </button>
      </div>

      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-4 space-y-4">
          <div className="bg-[#242424] p-3 rounded-2xl border border-slate-700/80 shadow-lg flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-300 px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">
                00:24:15
              </span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-1 rounded-lg">
                Conexion Encriptada
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setMicActivo(!micActivo)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
                  micActivo ? 'bg-slate-700 text-white border border-slate-500' : 'bg-red-600/90 hover:bg-red-700 text-white'
                }`}
              >
                {micActivo ? 'Microfono Encendido' : 'Microfono Silenciado'}
              </button>

              <button
                type="button"
                onClick={() => setCamActiva(!camActiva)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
                  camActiva ? 'bg-slate-700 text-white border border-slate-500' : 'bg-red-600/90 hover:bg-red-700 text-white'
                }`}
              >
                {camActiva ? 'Camara Encendida' : 'Camara Apagada'}
              </button>

              <button
                type="button"
                onClick={() => setCompartiendoPantalla(!compartiendoPantalla)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  compartiendoPantalla ? 'bg-[#464EB8] text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
                }`}
              >
                {compartiendoPantalla ? 'Compartiendo Pantalla' : 'Compartir Pantalla'}
              </button>

              <button
                type="button"
                onClick={() => setManoLevantada(!manoLevantada)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  manoLevantada ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
                }`}
              >
                {manoLevantada ? 'Mano Levantada' : 'Levantar Mano'}
              </button>

              <div className="h-6 w-px bg-slate-700 mx-1 hidden sm:block"></div>

              <button
                type="button"
                onClick={() => setPanelLateral(panelLateral === 'chat' ? 'ninguno' : 'chat')}
                className={`px-3 py-2 text-xs font-bold rounded-xl transition ${
                  panelLateral === 'chat' ? 'bg-[#464EB8] text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Chat
              </button>

              <button
                type="button"
                onClick={() => setPanelLateral(panelLateral === 'participantes' ? 'ninguno' : 'participantes')}
                className={`px-3 py-2 text-xs font-bold rounded-xl transition ${
                  panelLateral === 'participantes' ? 'bg-[#464EB8] text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Participantes ({participantes.length})
              </button>

              <button
                type="button"
                onClick={() => alert('Sesion finalizada.')}
                className="px-4 py-2 text-xs font-black rounded-xl bg-red-600 hover:bg-red-700 text-white transition shadow-md"
              >
                Salir
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className={`${panelLateral !== 'ninguno' ? 'lg:col-span-3' : 'lg:col-span-4'} grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all`}>
              {compartiendoPantalla && (
                <div className="sm:col-span-2 aspect-video bg-slate-950 rounded-2xl border-2 border-[#464EB8] overflow-hidden relative shadow-2xl flex flex-col justify-between p-4">
                  <div className="flex justify-between items-center bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700">
                    <span className="text-xs font-bold text-emerald-400">Presentacion en Vivo - Pantalla Compartida</span>
                    <span className="text-[10px] text-slate-400 font-mono">ASL_Ideas_Presentacion_B2B.pdf</span>
                  </div>
                  <div className="text-center space-y-2 my-auto">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-[#464EB8]/20 border border-[#464EB8] flex items-center justify-center text-white font-bold text-xl">
                      PPT
                    </div>
                    <p className="text-sm font-bold text-slate-200">Proyectando Diapositivas de Salud Integrativa y Fichas Protegidas</p>
                  </div>
                </div>
              )}

              <div className="aspect-video bg-[#202020] rounded-2xl border-2 border-[#464EB8] relative overflow-hidden flex items-center justify-center p-4 shadow-lg group">
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#464EB8] border-2 border-white flex items-center justify-center text-white font-black text-2xl shadow-xl ring-4 ring-[#464EB8]/30">
                    ASL
                  </div>
                  <p className="text-xs font-extrabold text-white">Casa Matriz ASL Ideas</p>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Casa Matriz ASL Ideas (Anfitrion)
                </div>
              </div>

              <div className="aspect-video bg-[#202020] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                {camActiva ? (
                  <video ref={videoLocalRef} autoPlay playsInline muted={!micActivo} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 mx-auto rounded-full bg-slate-700 border-2 border-slate-500 flex items-center justify-center text-white font-black text-2xl shadow-xl">
                      TU
                    </div>
                    <p className="text-xs font-bold text-slate-300">Tu Camara esta Apagada</p>
                  </div>
                )}
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${micActivo ? 'bg-emerald-400' : 'bg-red-500'}`}></span>
                  Tu Usuario (Local)
                </div>
              </div>

              <div className="aspect-video bg-[#202020] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-800 border-2 border-emerald-400 flex items-center justify-center text-white font-black text-2xl shadow-xl">
                    AS
                  </div>
                  <p className="text-xs font-bold text-slate-300">Dr. Alejandro Silva</p>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white">
                  Dr. Alejandro Silva (Medico Integrativo)
                </div>
              </div>

              <div className="aspect-video bg-[#202020] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-full bg-amber-800 border-2 border-amber-400 flex items-center justify-center text-white font-black text-2xl shadow-xl">
                    CC
                  </div>
                  <p className="text-xs font-bold text-slate-300">Contraparte Comercial</p>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white">
                  Contraparte Comercial (Invitado)
                </div>
              </div>
            </div>

            {panelLateral !== 'ninguno' && (
              <div className="bg-[#242424] rounded-2xl border border-slate-700 p-4 shadow-xl flex flex-col justify-between space-y-4 min-h-[400px]">
                {panelLateral === 'chat' && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                      <h3 className="text-xs font-extrabold uppercase text-slate-200 tracking-wider">Chat de la Reunion</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">Cerrar</button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[320px] pr-1">
                      {mensajesChat.map((m) => (
                        <div key={m.id} className="p-2.5 bg-[#2D2D2D] rounded-xl border border-slate-700 text-xs space-y-1">
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span className="font-bold text-[#A6ACAF]">{m.autor}</span>
                            <span>{m.hora}</span>
                          </div>
                          <p className="text-slate-200 font-medium leading-snug">{m.texto}</p>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleEnviarMensaje} className="flex gap-2 pt-2 border-t border-slate-700">
                      <input
                        type="text"
                        placeholder="Escribe un mensaje..."
                        value={nuevoMensaje}
                        onChange={(e) => setNuevoMensaje(e.target.value)}
                        className="flex-1 px-3 py-2 bg-[#1A1A1A] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#464EB8]"
                      />
                      <button type="submit" className="px-3 py-2 bg-[#464EB8] hover:bg-[#3B42A0] text-white text-xs font-bold rounded-xl transition">
                        Enviar
                      </button>
                    </form>
                  </div>
                )}

                {panelLateral === 'participantes' && (
                  <div className="flex flex-col h-full space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                      <h3 className="text-xs font-extrabold uppercase text-slate-200 tracking-wider">Participantes en esta Cita</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">Cerrar</button>
                    </div>

                    <div className="space-y-2 overflow-y-auto max-h-[360px]">
                      {participantes.map((p) => (
                        <div key={p.id} className="p-2.5 bg-[#2D2D2D] rounded-xl border border-slate-700 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#464EB8] flex items-center justify-center text-white font-bold text-xs">
                              {p.iniciales}
                            </div>
                            <div>
                              <p className="font-bold text-white">{p.nombre}</p>
                              <p className="text-[10px] text-slate-400">{p.rol}</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-emerald-500/30 font-semibold">
                            Conectado
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {tabActiva === 'cita' && (
        <section className="max-w-2xl mx-auto px-4 py-8">
          <div className={`p-6 md:p-8 rounded-3xl border shadow-xl space-y-5 ${theme.teamsCard}`}>
            <div>
              <h2 className="text-xl font-bold text-slate-100">Agendar Cita / Agenda</h2>
              <p className="text-xs text-slate-400 mt-1">Ingresa tus datos para vincular tu sesion en la Oficina Virtual.</p>
            </div>

            {mensajeForm && (
              <div className={`p-3.5 rounded-2xl text-xs font-bold ${
                mensajeForm.tipo === 'exito' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500' : 'bg-red-950 text-red-300 border border-red-500'
              }`}>
                {mensajeForm.texto}
              </div>
            )}

            <form onSubmit={handleSubmitCita} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Juan"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Apellidos *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Perez Gonzalez"
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Rol o C.I. *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Director TI / 12.345.678-9"
                    value={rolCi}
                    onChange={(e) => setRolCi(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre de Fantasia / Empresa *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Salud & Bienestar SpA"
                    value={nombreFantasia}
                    onChange={(e) => setNombreFantasia(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Correo Electronico (Mail) *</label>
                  <input
                    type="email"
                    required
                    placeholder="ejemplo@empresa.cl"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Area / Motivo de Consulta (Triada de Salud) *</label>
                  <select
                    value={motivoConsulta}
                    onChange={(e) => setMotivoConsulta(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white font-medium focus:outline-none focus:border-[#464EB8]"
                  >
                    <option value="Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)">Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)</option>
                    <option value="Wellness Web App (Video & Salas Virtuales para Clases Interactivas)">Wellness Web App (Video & Salas Virtuales para Clases Interactivas)</option>
                    <option value="Bienestar (Mensajeria, Asistencia Sensorial & Acompanamiento)">Bienestar (Mensajeria, Asistencia Sensorial & Acompanamiento)</option>
                    <option value="Aplicaciones (Desarrollo & Software Accesible TEA)">Aplicaciones (Desarrollo & Software Accesible TEA)</option>
                    <option value="Diseno (Sensorial & Grafico)">Diseno (Sensorial & Grafico)</option>
                    <option value="Proximas Aplicaciones">Proximas Aplicaciones</option>
                    <option value="Consulta General / Otro">Consulta General / Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Comuna *</label>
                  <select
                    value={comuna}
                    onChange={(e) => setComuna(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white font-medium focus:outline-none focus:border-[#464EB8]"
                  >
                    {listaComunas.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Region *</label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white font-medium focus:outline-none focus:border-[#464EB8]"
                  >
                    {listaRegiones.map((r, i) => (
                      <option key={i} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Ciudad *</label>
                  <select
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white font-medium focus:outline-none focus:border-[#464EB8]"
                  >
                    {listaCiudades.map((cd, i) => (
                      <option key={i} value={cd}>{cd}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Fecha de la Cita *</label>
                  <input
                    type="date"
                    required
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Hora de la Cita *</label>
                  <select
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    className="w-full p-2.5 bg-[#1F1F1F] border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#464EB8]"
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

              <button type="submit" disabled={cargando} className={`w-full py-3 rounded-xl font-bold cursor-pointer shadow-md ${theme.accent}`}>
                {cargando ? 'Agendando Cita...' : 'Confirmar y Reservar Cita'}
              </button>
            </form>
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
