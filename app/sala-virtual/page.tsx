'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface LineaChat {
  id: string;
  autor: string;
  hora: string;
  texto: string;
  archivo?: {
    nombre: string;
    tipo: string;
    tamano: string;
  };
}

interface Participante {
  id: string;
  nombre: string;
  rol: string;
  iniciales: string;
  micActivo: boolean;
  camActiva: boolean;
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
  const [panelLateral, setPanelLateral] = useState<'ninguno' | 'chat' | 'participantes' | 'transcripcion'>('chat');
  const [transcribiendo, setTranscribiendo] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoLocalRef = useRef<HTMLVideoElement | null>(null);

  const [participantes] = useState<Participante[]>([
    { id: 'p1', nombre: 'Casa Matriz ASL Ideas', rol: 'Anfitrión', iniciales: 'ASL', micActivo: true, camActiva: true },
    { id: 'p2', nombre: 'Tu Usuario (Local)', rol: 'Participante', iniciales: 'TU', micActivo: micActivo, camActiva: camActiva },
    { id: 'p3', nombre: 'Dr. Alejandro Silva', rol: 'Médico Integrativo', iniciales: 'AS', micActivo: false, camActiva: true },
    { id: 'p4', nombre: 'Contraparte Comercial', rol: 'Invitado', iniciales: 'CC', micActivo: false, camActiva: false }
  ]);

  const [mensajesChat, setMensajesChat] = useState<LineaChat[]>([
    { id: '1', autor: 'Sistema ASL', hora: '10:00 AM', texto: 'Bienvenido a la sesión virtual protegida. Cumplimiento Ley TEA N° 21.545 y Ley N° 21.663.' },
    { id: '2', autor: 'Casa Matriz ASL Ideas', hora: '10:01 AM', texto: 'Iniciamos la transmisión. Transcripción automática disponible.' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');

  const [transcripcionLive, setTranscripcionLive] = useState<string[]>([
    '[10:00:15] Casa Matriz ASL Ideas: Saludos a todos los asistentes a la sala virtual.',
    '[10:01:05] Dr. Alejandro Silva: Buenos días, listos para la revisión de fichas integrativas.'
  ]);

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

  const handleAdjuntarArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const tamanoKb = (file.size / 1024).toFixed(1) + ' KB';
      setMensajesChat((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          autor: 'Tu Usuario',
          hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          texto: `Archivo adjuntado: ${file.name}`,
          archivo: {
            nombre: file.name,
            tipo: file.type || 'Documento/Imagen',
            tamano: tamanoKb
          }
        }
      ]);
    }
  };

  const toggleTranscripcion = () => {
    setTranscribiendo(!transcribiendo);
    if (!transcribiendo) {
      setTranscripcionLive((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Sistema: Transcripción en tiempo real activada (Ley TEA N° 21.545).`
      ]);
    }
  };

  const listaRegiones = [
    'Región Metropolitana', 'Región de Valparaíso', 'Región del Biobío', 'Región de Antofagasta',
    'Región de La Araucanía', 'Región de Coquimbo', 'Región del Libertador Bernardo O Higgins',
    'Región del Maule', 'Región de Los Lagos', 'Región de Tarapacá', 'Región de Atacama',
    'Región de Los Ríos', 'Región de Arica y Parinacota', 'Región de Aysén', 'Región de Magallanes', 'Región de Ñuble'
  ];

  const listaComunas = [
    'Providencia', 'Santiago', 'Las Condes', 'Ñuñoa', 'Maipú', 'La Florida', 'Vitacura',
    'Lo Barnechea', 'Peñalolén', 'Pudahuel', 'Quilicura', 'San Miguel', 'Viña del Mar',
    'Valparaíso', 'Concepción', 'Antofagasta', 'Temuco', 'Puerto Montt', 'Otra Comuna'
  ];

  const listaCiudades = [
    'Santiago', 'Valparaíso', 'Concepción', 'Viña del Mar', 'Antofagasta', 'Temuco',
    'Puerto Montt', 'La Serena', 'Rancagua', 'Talca', 'Iquique', 'Arica', 'Chillán',
    'Valdivia', 'Punta Arenas', 'Coyhaique', 'Otra Ciudad'
  ];

  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [rolCi, setRolCi] = useState('');
  const [nombreFantasia, setNombreFantasia] = useState('');
  const [email, setEmail] = useState('');
  const [motivoConsulta, setMotivoConsulta] = useState('Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)');
  const [comuna, setComuna] = useState('Providencia');
  const [region, setRegion] = useState('Región Metropolitana');
  const [ciudad, setCiudad] = useState('Santiago');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('10:00 AM');
  const [cargando, setCargando] = useState(false);
  const [mensajeForm, setMensajeForm] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const handleSubmitCita = (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setTimeout(() => {
      setMensajeForm({ tipo: 'exito', texto: 'Cita agendada y reservada exitosamente.' });
      setCargando(false);
    }, 400);
  };

  // MODO CALMA OSCURO CON ALTA LEGIBILIDAD
  const theme = modoCalma
    ? {
        bg: 'bg-[#0F172A]',
        text: 'text-[#F1F5F9]',
        header: 'bg-[#1E293B] border-slate-700',
        card: 'bg-[#1E293B] border-cyan-500/40 text-[#F8FAFC]',
        subtext: 'text-cyan-200',
        inputBg: 'bg-[#0F172A] border-slate-600 text-white',
        accent: 'bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold'
      }
    : {
        bg: 'bg-[#122A22]',
        text: 'text-slate-100',
        header: 'bg-[#1B4D3E] border-emerald-700/50',
        card: 'bg-[#1B3A2F] border-emerald-600/50 text-slate-100',
        subtext: 'text-emerald-200',
        inputBg: 'bg-[#122A22] border-emerald-700/60 text-white',
        accent: 'bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white font-bold'
      };

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${theme.bg} ${theme.text}`}>
      <header className={`px-4 py-3 flex flex-wrap items-center justify-between gap-4 border-b ${theme.header}`}>
        <div className="flex items-center gap-3">
          <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-10 h-10 object-contain rounded-full bg-white p-0.5 border border-emerald-400 shadow-sm" />
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${transcribiendo ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400 animate-pulse'}`}></span>
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight leading-none">
                {appParam} - Sala Virtual ASL Ideas SpA
              </h1>
            </div>
            <p className={`text-[11px] font-semibold mt-0.5 ${theme.subtext}`}>
              Canal Seguro | Ciberseguridad Ley N° 21.663 & Ley TEA N° 21.545
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setModoCalma(!modoCalma)}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition border ${
              modoCalma
                ? 'bg-cyan-950 text-cyan-200 border-cyan-400'
                : 'bg-white/20 hover:bg-white/30 text-white border-white/30'
            }`}
          >
            {modoCalma ? 'Modo Calma Oscuro (Activo)' : 'Activar Modo Calma Oscuro'}
          </button>
          <Link href="/" className="px-4 py-1.5 text-xs font-extrabold rounded-xl bg-[#B08D4B] hover:bg-[#96773D] text-white transition shadow-sm">
            Inicio
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2 flex items-center gap-2 border-b border-slate-700/50">
        <button
          type="button"
          onClick={() => setTabActiva('vivo')}
          className={`px-4 py-2 text-xs font-black rounded-xl transition ${
            tabActiva === 'vivo' ? 'bg-[#1B4D3E] text-white shadow-md' : 'bg-slate-800 text-slate-300'
          }`}
        >
          Videollamada en Vivo
        </button>
        <button
          type="button"
          onClick={() => setTabActiva('cita')}
          className={`px-4 py-2 text-xs font-black rounded-xl transition ${
            tabActiva === 'cita' ? 'bg-[#1B4D3E] text-white shadow-md' : 'bg-slate-800 text-slate-300'
          }`}
        >
          Agenda
        </button>
      </div>

      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-4 space-y-4">
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-700 shadow-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white px-2.5 py-1 bg-black/40 rounded-lg border border-slate-700">
                00:24:15
              </span>
              <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-1 rounded-lg">
                Conexión Encriptada ASL
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setMicActivo(!micActivo)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  micActivo ? 'bg-emerald-700 text-white' : 'bg-red-600 text-white'
                }`}
              >
                {micActivo ? 'Micrófono Encendido' : 'Micrófono Silenciado'}
              </button>

              <button
                type="button"
                onClick={() => setCamActiva(!camActiva)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  camActiva ? 'bg-emerald-700 text-white' : 'bg-red-600 text-white'
                }`}
              >
                {camActiva ? 'Cámara Encendida' : 'Cámara Apagada'}
              </button>

              <button
                type="button"
                onClick={() => setCompartiendoPantalla(!compartiendoPantalla)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  compartiendoPantalla ? 'bg-[#B08D4B] text-white' : 'bg-slate-800 text-slate-200'
                }`}
              >
                {compartiendoPantalla ? 'Compartiendo Pantalla' : 'Compartir Pantalla'}
              </button>

              <button
                type="button"
                onClick={() => setManoLevantada(!manoLevantada)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  manoLevantada ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-800 text-slate-200'
                }`}
              >
                {manoLevantada ? 'Mano Levantada' : 'Levantar Mano'}
              </button>

              <button
                type="button"
                onClick={toggleTranscripcion}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition ${
                  transcribiendo ? 'bg-amber-600 text-white animate-pulse' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                {transcribiendo ? 'Transcribiendo Sesión...' : 'Transcribir Reunión'}
              </button>

              <button
                type="button"
                onClick={() => setPanelLateral(panelLateral === 'chat' ? 'ninguno' : 'chat')}
                className={`px-3 py-2 text-xs font-bold rounded-xl transition ${
                  panelLateral === 'chat' ? 'bg-[#1B4D3E] text-white border border-emerald-400' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Chat
              </button>

              <button
                type="button"
                onClick={() => setPanelLateral(panelLateral === 'participantes' ? 'ninguno' : 'participantes')}
                className={`px-3 py-2 text-xs font-bold rounded-xl transition ${
                  panelLateral === 'participantes' ? 'bg-[#1B4D3E] text-white border border-emerald-400' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Participantes ({participantes.length})
              </button>

              <button
                type="button"
                onClick={() => alert('Sesión finalizada.')}
                className="px-4 py-2 text-xs font-black rounded-xl bg-red-600 text-white"
              >
                Salir
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className={`${panelLateral !== 'ninguno' ? 'lg:col-span-3' : 'lg:col-span-4'} grid grid-cols-1 sm:grid-cols-2 gap-4`}>
              {compartiendoPantalla && (
                <div className="sm:col-span-2 aspect-video bg-slate-950 rounded-2xl border-2 border-[#1B4D3E] overflow-hidden relative shadow-2xl flex flex-col justify-between p-4">
                  <div className="flex justify-between items-center bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700">
                    <span className="text-xs font-bold text-emerald-400">Presentación en Vivo - Pantalla Compartida</span>
                    <span className="text-[10px] text-slate-400 font-mono">ASL_Ideas_Presentacion.pdf</span>
                  </div>
                  <div className="text-center space-y-2 my-auto">
                    <img src="/logo-asl.png.png" alt="Logo ASL" className="w-16 h-16 mx-auto object-contain rounded-full bg-white p-1 border-2 border-emerald-400 shadow-xl" />
                    <p className="text-sm font-bold text-slate-200">Proyectando Diapositivas de Salud Integrativa y Soluciones Accesibles</p>
                  </div>
                </div>
              )}

              <div className="aspect-video bg-[#18382B] rounded-2xl border-2 border-emerald-500 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                <div className="text-center space-y-3">
                  <img src="/logo-asl.png.png" alt="Logo ASL" className="w-20 h-20 mx-auto rounded-full bg-white p-1 border-2 border-emerald-400 object-contain shadow-2xl ring-4 ring-emerald-500/30" />
                  <p className="text-xs font-extrabold text-white">Casa Matriz ASL Ideas</p>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  Casa Matriz ASL Ideas (Anfitrión)
                </div>
              </div>

              <div className="aspect-video bg-[#18382B] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                {camActiva ? (
                  <video ref={videoLocalRef} autoPlay playsInline muted={!micActivo} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="text-center space-y-3">
                    <div className="w-20 h-20 mx-auto rounded-full bg-slate-700 border-2 border-slate-500 flex items-center justify-center text-white font-black text-2xl shadow-xl">TU</div>
                    <p className="text-xs font-bold text-slate-300">Tu Cámara está Apagada</p>
                  </div>
                )}
                <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${micActivo ? 'bg-emerald-400' : 'bg-red-500'}`}></span>
                  Tu Usuario (Local)
                </div>
              </div>

              <div className="aspect-video bg-[#18382B] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-800 border-2 border-emerald-400 flex items-center justify-center text-white font-black text-2xl shadow-xl">AS</div>
                  <p className="text-xs font-bold text-slate-300">Dr. Alejandro Silva</p>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white">Dr. Alejandro Silva (Médico Integrativo)</div>
              </div>

              <div className="aspect-video bg-[#18382B] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-4 shadow-lg">
                <div className="text-center space-y-3">
                  <div className="w-20 h-20 mx-auto rounded-full bg-amber-800 border-2 border-amber-400 flex items-center justify-center text-white font-black text-2xl shadow-xl">CC</div>
                  <p className="text-xs font-bold text-slate-300">Contraparte Comercial</p>
                </div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white">Contraparte Comercial (Invitado)</div>
              </div>
            </div>

            {panelLateral !== 'ninguno' && (
              <div className={`rounded-2xl border p-4 shadow-xl flex flex-col justify-between space-y-4 min-h-[420px] ${theme.card}`}>
                {panelLateral === 'chat' && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xs font-black uppercase text-emerald-300 tracking-wider">Chat & Archivos</h3>
                        {transcribiendo && <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded">Transcripción Activa</span>}
                      </div>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">Cerrar</button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[300px] pr-1">
                      {mensajesChat.map((m) => (
                        <div key={m.id} className="p-2.5 bg-[#0F172A]/80 rounded-xl border border-slate-700 text-xs space-y-1">
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span className="font-bold text-cyan-300">{m.autor}</span>
                            <span>{m.hora}</span>
                          </div>
                          <p className="text-slate-200 font-medium leading-snug">{m.texto}</p>
                          {m.archivo && (
                            <div className="mt-1.5 p-2 bg-slate-800/90 rounded-lg border border-cyan-500/30 flex items-center justify-between text-[11px]">
                              <div>
                                <p className="font-bold text-cyan-200">{m.archivo.nombre}</p>
                                <span className="text-[9px] text-slate-400">{m.archivo.tipo} - {m.archivo.tamano}</span>
                              </div>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-900 text-cyan-200 border border-cyan-400/40">Descargar</span>
                            </div>
                          )}
                        </div>
                      ))}

                      {transcribiendo && (
                        <div className="p-2.5 bg-amber-950/40 rounded-xl border border-amber-500/40 text-[11px] space-y-1">
                          <p className="font-bold text-amber-300">Transcripción de Audio en Tiempo Real (Ley TEA):</p>
                          {transcripcionLive.map((t, idx) => (
                            <p key={idx} className="text-amber-100 font-mono text-[10px] leading-tight">{t}</p>
                          ))}
                        </div>
                      )}
                    </div>

                    <form onSubmit={handleEnviarMensaje} className="flex gap-2 pt-2 border-t border-slate-700/60">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleAdjuntarArchivo}
                        className="hidden"
                        accept="image/*,.txt,.doc,.docx,.pdf,.png,.jpg,.jpeg,.gif"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-2.5 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-600 text-xs font-bold rounded-xl transition shrink-0"
                        title="Adjuntar Archivo (Imagen, TXT, Word, PDF, JPG, PNG, GIF)"
                      >
                        [ + Archivo ]
                      </button>

                      <input
                        type="text"
                        placeholder="Escribe un mensaje..."
                        value={nuevoMensaje}
                        onChange={(e) => setNuevoMensaje(e.target.value)}
                        className={`flex-1 px-3 py-2 border rounded-xl text-xs placeholder-slate-400 focus:outline-none ${theme.inputBg}`}
                      />
                      <button type="submit" className={`px-3 py-2 text-xs rounded-xl transition ${theme.accent}`}>
                        Enviar
                      </button>
                    </form>
                  </div>
                )}

                {panelLateral === 'participantes' && (
                  <div className="flex flex-col h-full space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <h3 className="text-xs font-black uppercase text-emerald-200 tracking-wider">Participantes en esta Cita</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">Cerrar</button>
                    </div>
                    <div className="space-y-2 overflow-y-auto max-h-[360px]">
                      {participantes.map((p) => (
                        <div key={p.id} className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#1B4D3E] border border-emerald-400 flex items-center justify-center text-white font-bold text-xs">{p.iniciales}</div>
                            <div>
                              <p className="font-bold text-white">{p.nombre}</p>
                              <p className="text-[10px] text-slate-400">{p.rol}</p>
                            </div>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-semibold">Conectado</span>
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
          <div className={`p-6 md:p-8 rounded-3xl border shadow-xl space-y-5 ${theme.card}`}>
            <div>
              <h2 className="text-xl font-bold text-slate-100">Agendar Cita / Agenda</h2>
              <p className="text-xs text-slate-400 mt-1">Ingresa tus datos para vincular tu sesión en la Oficina Virtual.</p>
            </div>
            {mensajeForm && <div className="p-3.5 rounded-2xl text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500">{mensajeForm.texto}</div>}
            <form onSubmit={handleSubmitCita} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre *</label>
                  <input type="text" required placeholder="Ej: Juan" value={nombre} onChange={(e) => setNombre(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`} />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Apellidos *</label>
                  <input type="text" required placeholder="Ej: Pérez González" value={apellidos} onChange={(e) => setApellidos(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Rol o C.I. *</label>
                  <input type="text" required placeholder="Ej: Director TI / 12.345.678-9" value={rolCi} onChange={(e) => setRolCi(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`} />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre de Fantasía / Empresa *</label>
                  <input type="text" required placeholder="Ej: Salud & Bienestar SpA" value={nombreFantasia} onChange={(e) => setNombreFantasia(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Correo Electrónico (Mail) *</label>
                  <input type="email" required placeholder="ejemplo@empresa.cl" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`} />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Área / Motivo de Consulta (Tríada de Salud) *</label>
                  <select value={motivoConsulta} onChange={(e) => setMotivoConsulta(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white font-medium focus:outline-none ${theme.inputBg}`}>
                    <option value="Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)">Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)</option>
                    <option value="Wellness Web App (Video & Salas Virtuales para Clases Interactivas)">Wellness Web App (Video & Salas Virtuales para Clases Interactivas)</option>
                    <option value="Bienestar (Mensajería, Asistencia Sensorial & Acompañamiento)">Bienestar (Mensajería, Asistencia Sensorial & Acompañamiento)</option>
                    <option value="Aplicaciones (Desarrollo & Software Accesible TEA)">Aplicaciones (Desarrollo & Software Accesible TEA)</option>
                    <option value="Diseño (Sensorial & Gráfico)">Diseño (Sensorial & Gráfico)</option>
                    <option value="Próximas Aplicaciones">Próximas Aplicaciones</option>
                    <option value="Consulta General / Otro">Consulta General / Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Comuna *</label>
                  <select value={comuna} onChange={(e) => setComuna(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white font-medium focus:outline-none ${theme.inputBg}`}>
                    {listaComunas.map((c, i) => <option key={i} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Región *</label>
                  <select value={region} onChange={(e) => setRegion(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white font-medium focus:outline-none ${theme.inputBg}`}>
                    {listaRegiones.map((r, i) => <option key={i} value={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Ciudad *</label>
                  <select value={ciudad} onChange={(e) => setCiudad(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white font-medium focus:outline-none ${theme.inputBg}`}>
                    {listaCiudades.map((cd, i) => <option key={i} value={cd}>{cd}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Fecha de la Cita *</label>
                  <input type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`} />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Hora de la Cita *</label>
                  <select value={hora} onChange={(e) => setHora(e.target.value)} className={`w-full p-2.5 border rounded-xl text-white focus:outline-none ${theme.inputBg}`}>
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
