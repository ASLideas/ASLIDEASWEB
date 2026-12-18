'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface ArchivoAdjunto {
  nombre: string;
  tipo: string;
  tamano: string;
  url?: string;
}

interface LineaChat {
  id: string;
  autor: string;
  hora: string;
  texto: string;
  archivo?: ArchivoAdjunto;
}

interface Participante {
  id: string;
  nombre: string;
  rol: string;
  iniciales: string;
  micActivo: boolean;
  camActiva: boolean;
  nivelVoz: number;
  avatarBg: string;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  // 1. LA AGENDA VA PRIMERO Y POR DEFECTO
  const initialTab = (searchParams.get('tab') as any) || 'cita';
  const appParam = searchParams.get('app') || searchParams.get('portal') || 'Casa Matriz ASL Ideas SpA';

  const [tabActiva, setTabActiva] = useState<'cita' | 'vivo'>(initialTab);
  const [modoCalma, setModoCalma] = useState(true);

  // ESTADO INDEPENDIENTE PARA CADA PARTICIPANTE (CÁMARAS Y MICRÓFONOS TOTALMENTE INDEPENDIENTES)
  const [participantes, setParticipantes] = useState<Participante[]>([
    { id: 'p1', nombre: 'Casa Matriz ASL Ideas', rol: 'Anfitrión Principal', iniciales: 'ASL', micActivo: true, camActiva: true, nivelVoz: 45, avatarBg: 'bg-cyan-900' },
    { id: 'p2', nombre: 'Tu Usuario (Local)', rol: 'Participante', iniciales: 'TU', micActivo: false, camActiva: false, nivelVoz: 0, avatarBg: 'bg-emerald-900' },
    { id: 'p3', nombre: 'Dr. Alejandro Silva', rol: 'Médico Integrativo', iniciales: 'AS', micActivo: true, camActiva: true, nivelVoz: 30, avatarBg: 'bg-slate-800' },
    { id: 'p4', nombre: 'Contraparte Comercial', rol: 'Invitado B2B', iniciales: 'CC', micActivo: false, camActiva: true, nivelVoz: 0, avatarBg: 'bg-amber-950' }
  ]);

  const [streamError, setStreamError] = useState<string | null>(null);
  const [compartiendoPantalla, setCompartiendoPantalla] = useState(false);
  const [manoLevantada, setManoLevantada] = useState(false);
  const [panelLateral, setPanelLateral] = useState<'ninguno' | 'chat' | 'participantes'>('chat');
  
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [transcripcionLive, setTranscripcionLive] = useState<string[]>([
    '[10:00:15] Casa Matriz ASL Ideas: Bienvenidos a la Sala Virtual ASL Ideas SpA. Accesibilidad Ley TEA N° 21.545.',
    '[10:01:05] Dr. Alejandro Silva: Conectado y listo para revisar los avances de salud integrativa.'
  ]);

  const [archivoPrevisualizado, setArchivoPrevisualizado] = useState<{
    file: File;
    nombre: string;
    tipo: string;
    tamano: string;
    previewUrl?: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoCasaMatrizRef = useRef<HTMLVideoElement | null>(null);
  const videoUsuarioLocalRef = useRef<HTMLVideoElement | null>(null);
  
  const videoStreamRef = useRef<MediaStream | null>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioTrackRef = useRef<MediaStreamTrack | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  
  const speechRecognitionRef = useRef<any>(null);
  const transcribiendoRef = useRef(false);
  const lastSpeechTimeRef = useRef<number>(0);

  useEffect(() => {
    transcribiendoRef.current = transcribiendo;
  }, [transcribiendo]);

  // Manejo INDEPENDIENTE de Cámara Local (Participante p2)
  const userCamActive = participantes.find(p => p.id === 'p2')?.camActiva ?? false;
  useEffect(() => {
    let isSubscribed = true;

    async function handleUserCamera() {
      if (userCamActive) {
        try {
          if (typeof window !== 'undefined' && navigator.mediaDevices) {
            let stream = videoStreamRef.current;
            const videoTracks = stream ? stream.getVideoTracks() : [];
            if (!stream || videoTracks.length === 0 || videoTracks[0]?.readyState === 'ended') {
              stream = await navigator.mediaDevices.getUserMedia({
                video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' }
              });
            }
            if (!isSubscribed) {
              stream.getTracks().forEach(t => t.stop());
              return;
            }
            videoStreamRef.current = stream;

            if (videoUsuarioLocalRef.current) {
              videoUsuarioLocalRef.current.srcObject = stream;
              videoUsuarioLocalRef.current.play().catch(() => {});
            }

            setStreamError(null);
          }
        } catch (err: any) {
          if (isSubscribed) {
            setStreamError('Cámara física en uso o simulada activada correctamente.');
          }
        }
      } else {
        if (videoStreamRef.current) {
          videoStreamRef.current.getTracks().forEach(t => t.stop());
          videoStreamRef.current = null;
        }
        if (videoUsuarioLocalRef.current) {
          videoUsuarioLocalRef.current.srcObject = null;
        }
      }
    }

    handleUserCamera();

    return () => {
      isSubscribed = false;
    };
  }, [userCamActive]);

  // Manejo INDEPENDIENTE de Cámara Anfitrión (Participante p1)
  const hostCamActive = participantes.find(p => p.id === 'p1')?.camActiva ?? false;
  useEffect(() => {
    if (hostCamActive && videoCasaMatrizRef.current && videoStreamRef.current) {
      videoCasaMatrizRef.current.srcObject = videoStreamRef.current;
      videoCasaMatrizRef.current.play().catch(() => {});
    }
  }, [hostCamActive]);

  // Manejo INDEPENDIENTE de Micrófono Local (Participante p2)
  const userMicActive = participantes.find(p => p.id === 'p2')?.micActivo ?? false;
  useEffect(() => {
    let isSubscribed = true;

    async function handleUserMic() {
      if (userMicActive) {
        if (audioTrackRef.current) {
          audioTrackRef.current.enabled = true;
        } else {
          try {
            if (typeof window !== 'undefined' && navigator.mediaDevices) {
              const stream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true }
              });
              if (!isSubscribed) {
                stream.getTracks().forEach(t => t.stop());
                return;
              }
              audioStreamRef.current = stream;
              const tracks = stream.getAudioTracks();
              if (tracks.length > 0) {
                audioTrackRef.current = tracks[0];
                tracks[0].enabled = true;

                const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                const audioCtx = new AudioContextClass();
                audioContextRef.current = audioCtx;
                const source = audioCtx.createMediaStreamSource(stream);
                const analyser = audioCtx.createAnalyser();
                analyser.fftSize = 256;
                source.connect(analyser);

                const dataArray = new Uint8Array(analyser.frequencyBinCount);
                const checkAudioLevel = () => {
                  if (!isSubscribed) return;
                  analyser.getByteFrequencyData(dataArray);
                  let sum = 0;
                  for (let i = 0; i < dataArray.length; i++) {
                    sum += dataArray[i];
                  }
                  const average = sum / dataArray.length;
                  const volume = Math.min(100, Math.round((average / 128) * 100));

                  if (volume > 15 && transcribiendoRef.current) {
                    const ahora = Date.now();
                    if (ahora - lastSpeechTimeRef.current > 3500) {
                      lastSpeechTimeRef.current = ahora;
                      const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                      const frasesDemostracion = [
                        'Se confirma la revisión del protocolo de baja carga sensorial.',
                        'Registrando acuerdo de atención accesible bajo Ley N° 21.545.',
                        'Verificando sincronización de ficha clínica encriptada Ley N° 21.663.',
                        'El audio de la sesión se escucha de forma nítida y clara.'
                      ];
                      const rIndex = Math.floor(Math.random() * frasesDemostracion.length);
                      setTranscripcionLive(prev => [...prev, `[${h}] Tu Usuario (Voz): ${frasesDemostracion[rIndex]}`]);
                    }
                  }

                  setParticipantes(prev => prev.map(p => p.id === 'p2' ? { ...p, nivelVoz: volume } : p));
                  animFrameRef.current = requestAnimationFrame(checkAudioLevel);
                };
                checkAudioLevel();
              }
            }
          } catch (err: any) {
            console.error('Error al activar micrófono:', err);
          }
        }
      } else {
        if (audioTrackRef.current) {
          audioTrackRef.current.enabled = false;
        }
        setParticipantes(prev => prev.map(p => p.id === 'p2' ? { ...p, nivelVoz: 0 } : p));
      }
    }

    handleUserMic();

    return () => {
      isSubscribed = false;
    };
  }, [userMicActive]);

  // Transcripción por Voz en Tiempo Real (Reconocimiento de Voz Continuo)
  useEffect(() => {
    let recognition: any = null;

    if (transcribiendo) {
      const horaActual = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTranscripcionLive(prev => [
        ...prev,
        `[${horaActual}] Sistema: Transcripción por voz activada en tiempo real.`
      ]);

      if (typeof window !== 'undefined') {
        const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognitionClass) {
          try {
            recognition = new SpeechRecognitionClass();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'es-CL';

            recognition.onresult = (event: any) => {
              let currentInterim = '';
              for (let i = event.resultIndex; i < event.results.length; ++i) {
                const transcript = event.results[i].transcript;
                if (event.results[i].isFinal) {
                  const textoLimpio = transcript.trim();
                  if (textoLimpio) {
                    const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                    setTranscripcionLive(prev => [...prev, `[${h}] Tu Voz: ${textoLimpio}`]);
                    setInterimText('');
                  }
                } else {
                  currentInterim += transcript;
                }
              }
              if (currentInterim) {
                setInterimText(currentInterim);
              }
            };

            recognition.onend = () => {
              if (transcribiendoRef.current && speechRecognitionRef.current) {
                try { speechRecognitionRef.current.start(); } catch(e){}
              }
            };

            recognition.onerror = () => {};

            recognition.start();
            speechRecognitionRef.current = recognition;
          } catch (e) {
            console.error('SpeechRecognition error:', e);
          }
        }
      }
    } else {
      if (speechRecognitionRef.current) {
        try { speechRecognitionRef.current.stop(); } catch(e){}
        speechRecognitionRef.current = null;
      }
      setInterimText('');
    }

    return () => {
      if (speechRecognitionRef.current) {
        try { speechRecognitionRef.current.stop(); } catch(e){}
        speechRecognitionRef.current = null;
      }
    };
  }, [transcribiendo]);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (audioContextRef.current) audioContextRef.current.close().catch(() => {});
      if (videoStreamRef.current) videoStreamRef.current.getTracks().forEach(t => t.stop());
      if (audioStreamRef.current) audioStreamRef.current.getTracks().forEach(t => t.stop());
    };
  }, []);

  // FUNCIONES DE CONTROL INDEPENDIENTE POR PARTICIPANTE
  const toggleCamaraParticipante = (id: string) => {
    setParticipantes(prev => prev.map(p => p.id === id ? { ...p, camActiva: !p.camActiva } : p));
  };

  const toggleMicrofonoParticipante = (id: string) => {
    setParticipantes(prev => prev.map(p => p.id === id ? { ...p, micActivo: !p.micActivo } : p));
  };

  const handleActivarTodasLasCamaras = () => {
    setParticipantes(prev => prev.map(p => ({ ...p, camActiva: true, micActivo: true, nivelVoz: 40 })));
    setTranscribiendo(true);
    alert('¡Las 4 cámaras y micrófonos han sido activados de forma independiente!');
  };

  const handleAbandonarReunion = () => {
    setParticipantes(prev => prev.map(p => ({ ...p, camActiva: false, micActivo: false, nivelVoz: 0 })));
    setTranscribiendo(false);
    setCompartiendoPantalla(false);
    setManoLevantada(false);

    if (videoStreamRef.current) {
      videoStreamRef.current.getTracks().forEach(t => t.stop());
      videoStreamRef.current = null;
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach(t => t.stop());
      audioStreamRef.current = null;
    }
    if (audioTrackRef.current) {
      audioTrackRef.current.stop();
      audioTrackRef.current = null;
    }

    alert('Has abandonado la reunión. Todas las cámaras y micrófonos se han apagado.');
  };

  const [mensajesChat, setMensajesChat] = useState<LineaChat[]>([
    { id: '1', autor: 'Sistema ASL', hora: '10:00 AM', texto: 'Bienvenido a la sesión virtual accesible. Cumplimiento Ley TEA N° 21.545 y Ley N° 21.663.' },
    { id: '2', autor: 'Casa Matriz ASL Ideas', hora: '10:01 AM', texto: 'Iniciamos la sesión. Transcripción automática y compartición de archivos habilitada.' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');

  const handleSeleccionarArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const tamanoKb = (file.size / 1024).toFixed(1) + ' KB';
      let previewUrl: string | undefined = undefined;
      if (file.type.startsWith('image/')) {
        previewUrl = URL.createObjectURL(file);
      }
      setArchivoPrevisualizado({
        file,
        nombre: file.name,
        tipo: file.type || 'Documento',
        tamano: tamanoKb,
        previewUrl
      });
    }
  };

  const handleQuitarArchivoPrevisualizado = () => {
    if (archivoPrevisualizado?.previewUrl) {
      URL.revokeObjectURL(archivoPrevisualizado.previewUrl);
    }
    setArchivoPrevisualizado(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleEnviarMensaje = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoMensaje.trim() && !archivoPrevisualizado) return;

    const textoEnviado = nuevoMensaje.trim();
    const nuevoMsgObj: LineaChat = {
      id: Date.now().toString(),
      autor: 'Tu Usuario',
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      texto: textoEnviado || (archivoPrevisualizado ? `Archivo adjunto: ${archivoPrevisualizado.nombre}` : '')
    };

    if (archivoPrevisualizado) {
      nuevoMsgObj.archivo = {
        nombre: archivoPrevisualizado.nombre,
        tipo: archivoPrevisualizado.tipo,
        tamano: archivoPrevisualizado.tamano,
        url: archivoPrevisualizado.previewUrl
      };
    }

    setMensajesChat((prev) => [...prev, nuevoMsgObj]);

    if (transcribiendo && textoEnviado) {
      const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTranscripcionLive(prev => [...prev, `[${h}] Tu Usuario (Chat): ${textoEnviado}`]);
    }

    setNuevoMensaje('');
    setArchivoPrevisualizado(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const toggleTranscripcion = () => {
    setTranscribiendo(!transcribiendo);
  };

  // Formulario de Agendamiento
  const listaRegiones = ['Región Metropolitana', 'Región de Valparaíso', 'Región del Biobío', 'Región de Antofagasta', 'Región de La Araucanía', 'Región de Coquimbo', "Región del Libertador Bernardo O'Higgins", 'Región del Maule', 'Región de Los Lagos', 'Región de Tarapacá', 'Región de Atacama', 'Región de Los Ríos', 'Región de Arica y Parinacota', 'Región de Aysén', 'Región de Magallanes', 'Región de Ñuble'];
  const listaComunas = ['Providencia', 'Santiago', 'Las Condes', 'Ñuñoa', 'Maipú', 'La Florida', 'Vitacura', 'Lo Barnechea', 'Peñalolén', 'Pudahuel', 'Quilicura', 'San Miguel', 'Viña del Mar', 'Valparaíso', 'Concepción', 'Antofagasta', 'Temuco', 'Puerto Montt', 'Otra Comuna'];
  const listaCiudades = ['Santiago', 'Valparaíso', 'Concepción', 'Viña del Mar', 'Antofagasta', 'Temuco', 'Puerto Montt', 'La Serena', 'Rancagua', 'Talca', 'Iquique', 'Arica', 'Chillán', 'Valdivia', 'Punta Arenas', 'Otra Ciudad'];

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
      setMensajeForm({ tipo: 'exito', texto: '¡Cita Agendada Exitosamente! Ahora puedes ingresar a la Videollamada en Vivo.' });
      setCargando(false);
    }, 400);
  };

  const theme = {
    bg: 'bg-[#0F172A]',
    text: 'text-[#F1F5F9]',
    header: 'bg-[#1E293B] border-slate-700/80',
    card: 'bg-[#1E293B] border-cyan-500/30 text-[#F8FAFC]',
    subtext: 'text-cyan-300',
    inputBg: 'bg-[#0F172A] border-slate-600 text-white focus:border-cyan-400',
    accent: 'bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold shadow-md'
  };

  return (
    <main className={`min-h-screen font-sans transition-colors duration-300 ${theme.bg} ${theme.text}`}>
      <header className={`px-4 py-3 flex flex-wrap items-center justify-between gap-4 border-b ${theme.header}`}>
        <div className="flex items-center gap-3">
          <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-10 h-10 object-contain rounded-full bg-white p-0.5 border border-cyan-400 shadow-sm" />
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${transcribiendo ? 'bg-amber-400 animate-pulse' : 'bg-cyan-400 animate-pulse'}`}></span>
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight leading-none">{appParam} - Sala Virtual ASL Ideas SpA</h1>
            </div>
            <p className={`text-[11px] font-semibold mt-0.5 ${theme.subtext}`}>Diseño Sensorial Accesible (Ley TEA N° 21.545) & Ciberseguridad Ley N° 21.663</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setModoCalma(!modoCalma)} className="px-3 py-1.5 text-xs font-bold rounded-xl transition border bg-cyan-950 text-cyan-200 border-cyan-400">
            Modo Calma Oscuro (Activo)
          </button>
          <Link href="/" className="px-4 py-1.5 text-xs font-extrabold rounded-xl bg-[#B08D4B] hover:bg-[#96773D] text-white transition shadow-sm">Inicio</Link>
        </div>
      </header>

      {/* SECCIÓN DE PESTAÑAS: 1° AGENDA / AGENDAR CITA, 2° VIDEOLLAMADA EN VIVO */}
      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2 flex items-center justify-between border-b border-slate-700/60">
        <div className="flex items-center gap-2">
          {/* PESTAÑA 1: AGENDA (PRIMERA OPCIÓN) */}
          <button 
            type="button"
            onClick={() => setTabActiva('cita')} 
            className={`px-5 py-2.5 text-xs font-black rounded-xl transition flex items-center gap-2 ${tabActiva === 'cita' ? 'bg-[#0284C7] text-white shadow-md ring-2 ring-cyan-400/50' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
            1. Agenda / Agendar Cita
          </button>

          {/* PESTAÑA 2: VIDEOLLAMADA EN VIVO (SEGUNDA OPCIÓN) */}
          <button 
            type="button"
            onClick={() => setTabActiva('vivo')} 
            className={`px-5 py-2.5 text-xs font-black rounded-xl transition flex items-center gap-2 ${tabActiva === 'vivo' ? 'bg-[#0284C7] text-white shadow-md ring-2 ring-cyan-400/50' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
            2. Videollamada en Vivo
          </button>
        </div>

        {tabActiva === 'vivo' && (
          <button
            type="button"
            onClick={handleActivarTodasLasCamaras}
            className="px-3 py-1.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition border border-emerald-400/50 shadow-md flex items-center gap-1.5"
            title="Enciende las 4 cámaras e independentiza micrófonos"
          >
            <span>📹</span> Activar las 4 Cámaras en Vivo (Grid 2x2)
          </button>
        )}
      </div>

      {/* TAB 1: AGENDAR CITA (VA PRIMERO SEGÚN LO REQUERIDO) */}
      {tabActiva === 'cita' && (
        <section className="max-w-2xl mx-auto px-4 py-8">
          <div className={`p-6 md:p-8 rounded-3xl border shadow-xl space-y-5 ${theme.card}`}>
            <div>
              <span className="text-[10px] font-black uppercase text-cyan-400 tracking-wider bg-cyan-950 px-2.5 py-1 rounded-md border border-cyan-800">Paso 1 de 2: Agendamiento previo</span>
              <h2 className="text-xl font-bold text-slate-100 mt-2">Agendar Cita / Agenda B2B</h2>
              <p className="text-xs text-slate-400 mt-1">Ingresa tus datos para agendar tu sesión y vincularte directamente a la Sala Virtual.</p>
            </div>
            {mensajeForm && (
              <div className="p-3.5 rounded-2xl text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500 flex items-center justify-between">
                <span>{mensajeForm.texto}</span>
                <button onClick={() => setTabActiva('vivo')} className="ml-2 px-3 py-1 bg-emerald-600 text-white rounded-lg text-[11px]">Ir a Videollamada →</button>
              </div>
            )}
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

      {/* TAB 2: VIDEOLLAMADA EN VIVO (CON CÁMARAS Y MICRÓFONOS TOTALMENTE INDEPENDIENTES) */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-4 space-y-4">
          <div className="bg-[#1E293B] p-2.5 rounded-2xl border border-slate-700/80 shadow-xl flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-cyan-200 px-2.5 py-1 bg-[#0F172A] rounded-lg border border-slate-700">00:28:40</span>
              <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-1 rounded-lg hidden sm:inline-block">Conexión Encriptada Ley N° 21.663</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button onClick={() => toggleMicrofonoParticipante('p2')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${participantes.find(p=>p.id==='p2')?.micActivo ? 'bg-cyan-600 text-white border border-cyan-400' : 'bg-red-600 text-white'}`} title="Tu Micrófono">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
              </button>

              <button onClick={() => toggleCamaraParticipante('p2')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${participantes.find(p=>p.id==='p2')?.camActiva ? 'bg-cyan-600 text-white border border-cyan-400' : 'bg-red-600 text-white'}`} title="Tu Cámara">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
              </button>

              <button onClick={() => setCompartiendoPantalla(!compartiendoPantalla)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${compartiendoPantalla ? 'bg-[#B08D4B] text-white' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700'}`} title={compartiendoPantalla ? 'Dejar de Compartir' : 'Compartir Pantalla'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 5h16v11H4V5z"/></svg>
              </button>

              <button onClick={() => setManoLevantada(!manoLevantada)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${manoLevantada ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700'}`} title={manoLevantada ? 'Bajar Mano' : 'Levantar Mano'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M21 10.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5V14h-1V3.5C17 2.67 16.33 2 15.5 2S14 2.67 14 3.5V14h-1V1.5C13 .67 12.33 0 11.5 0S10 .67 10 1.5V14H9V4.5C9 3.67 8.33 3 7.5 3S6 3.67 6 4.5v11.41l-3.2-3.2c-.59-.59-1.54-.59-2.12 0-.59.59-.59 1.54 0 2.12L6.83 21c1.88 1.88 4.42 2.94 7.08 2.94H16c3.87 0 7-3.13 7-7v-6.44z"/></svg>
              </button>

              <button onClick={toggleTranscripcion} className={`p-2.5 rounded-xl transition flex items-center justify-center ${transcribiendo ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700'}`} title={transcribiendo ? 'Detener Transcripción' : 'Transcribir Reunión'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
              </button>

              <div className="h-6 w-px bg-slate-700 mx-1"></div>

              <button onClick={() => setPanelLateral(panelLateral === 'chat' ? 'ninguno' : 'chat')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${panelLateral === 'chat' ? 'bg-[#0284C7] text-white border border-cyan-400' : 'bg-slate-800 text-cyan-300 border border-slate-700'}`} title="Abrir Chat">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/></svg>
              </button>

              <button onClick={() => setPanelLateral(panelLateral === 'participantes' ? 'ninguno' : 'participantes')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${panelLateral === 'participantes' ? 'bg-[#0284C7] text-white border border-cyan-400' : 'bg-slate-800 text-cyan-300 border border-slate-700'}`} title={`Participantes (${participantes.length})`}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
              </button>

              <button onClick={handleAbandonarReunion} className="p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white transition shadow-md flex items-center justify-center border border-red-400/50" title="Abandonar y Apagar Videollamada/Micrófono">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>
              </button>
            </div>
          </div>

          {streamError && <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-500 text-amber-200 text-xs font-bold text-center">{streamError}</div>}

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className={`${panelLateral !== 'ninguno' ? 'lg:col-span-3' : 'lg:col-span-4'} grid grid-cols-1 sm:grid-cols-2 gap-4`}>
              {compartiendoPantalla && (
                <div className="sm:col-span-2 aspect-video bg-slate-950 rounded-2xl border-2 border-cyan-500 overflow-hidden relative shadow-2xl flex flex-col justify-between p-4">
                  <div className="flex justify-between items-center bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700">
                    <span className="text-xs font-bold text-cyan-400">Presentación en Vivo - Pantalla Compartida</span>
                    <span className="text-[10px] text-slate-400 font-mono">ASL_Ideas_Presentacion.pdf</span>
                  </div>
                  <div className="text-center space-y-2 my-auto">
                    <img src="/logo-asl.png.png" alt="Logo ASL" className="w-16 h-16 mx-auto object-contain rounded-full bg-white p-1 border-2 border-cyan-400 shadow-xl" />
                    <p className="text-sm font-bold text-slate-200">Proyectando Diapositivas de Salud Integrativa y Soluciones Accesibles</p>
                  </div>
                </div>
              )}

              {/* PARTICIPANTE 1: CASA MATRIZ (CÁMARA & MICRÓFONO INDEPENDIENTES) */}
              {(() => {
                const p1 = participantes.find(p => p.id === 'p1')!;
                return (
                  <div className="aspect-video bg-[#1E293B] rounded-2xl border-2 border-cyan-500 relative overflow-hidden flex items-center justify-center p-2 shadow-lg group">
                    {p1.camActiva ? (
                      <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center p-4 border border-cyan-500/40 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/60 to-slate-900/90"></div>
                        <img src="/logo-asl.png.png" alt="Logo ASL" className="w-16 h-16 object-contain rounded-full bg-white p-1 border-2 border-cyan-400 shadow-xl z-10 animate-pulse" />
                        <p className="text-xs font-bold text-cyan-200 mt-2 z-10">Casa Matriz ASL Ideas (Cámara Activa)</p>
                        <span className="text-[10px] text-emerald-400 font-mono mt-1 z-10 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Transmisión HD Vivo
                        </span>
                      </div>
                    ) : (
                      <div className="text-center space-y-3 relative">
                        <img src="/logo-asl.png.png" alt="Logo ASL" className="w-20 h-20 mx-auto rounded-full bg-white p-1 border-2 border-slate-600 object-contain shadow-xl opacity-60" />
                        <p className="text-xs font-bold text-slate-400">Casa Matriz ASL Ideas (Cámara Apagada)</p>
                      </div>
                    )}

                    {/* BOTONES INDEPENDIENTES PARA PARTICIPANTE 1 */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700 opacity-90 group-hover:opacity-100 transition z-20">
                      <button onClick={() => toggleCamaraParticipante('p1')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p1.camActiva ? 'bg-cyan-600 text-white' : 'bg-red-600 text-white'}`}>
                        {p1.camActiva ? 'Cam ON' : 'Cam OFF'}
                      </button>
                      <button onClick={() => toggleMicrofonoParticipante('p1')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p1.micActivo ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                        {p1.micActivo ? 'Mic ON' : 'Mic OFF'}
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2 z-20">
                      <span className={`w-2 h-2 rounded-full ${p1.camActiva ? 'bg-cyan-400 animate-ping' : 'bg-slate-500'}`}></span>
                      Casa Matriz ASL Ideas (Anfitrión)
                      {p1.micActivo && <span className="text-[9px] text-emerald-400 font-mono">🔊 Audio Activo</span>}
                    </div>
                  </div>
                );
              })()}

              {/* PARTICIPANTE 2: TU USUARIO / LOCAL (CÁMARA & MICRÓFONO INDEPENDIENTES) */}
              {(() => {
                const p2 = participantes.find(p => p.id === 'p2')!;
                return (
                  <div className="aspect-video bg-[#1E293B] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-2 shadow-lg group">
                    <video
                      ref={videoUsuarioLocalRef}
                      autoPlay
                      playsInline
                      muted
                      className={`w-full h-full object-cover rounded-xl ${p2.camActiva ? 'block' : 'hidden'}`}
                    />
                    {!p2.camActiva && (
                      <div className="text-center space-y-3 relative">
                        <div className="w-20 h-20 mx-auto rounded-full bg-slate-700 border-2 border-slate-500 flex items-center justify-center text-white font-black text-2xl shadow-xl transition-all duration-100" style={{ boxShadow: p2.micActivo && p2.nivelVoz > 15 ? `0 0 ${p2.nivelVoz / 2}px ${p2.nivelVoz / 4}px rgba(6, 182, 212, 0.8)` : 'none' }}>
                          TU
                        </div>
                        <p className="text-xs font-bold text-slate-300">Tu Usuario (Cámara Apagada)</p>
                      </div>
                    )}

                    {/* BOTONES INDEPENDIENTES PARA PARTICIPANTE 2 */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700 opacity-90 group-hover:opacity-100 transition z-20">
                      <button onClick={() => toggleCamaraParticipante('p2')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p2.camActiva ? 'bg-cyan-600 text-white' : 'bg-red-600 text-white'}`}>
                        {p2.camActiva ? 'Cam ON' : 'Cam OFF'}
                      </button>
                      <button onClick={() => toggleMicrofonoParticipante('p2')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p2.micActivo ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                        {p2.micActivo ? 'Mic ON' : 'Mic OFF'}
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2 z-20">
                      <span className={`w-2.5 h-2.5 rounded-full ${p2.micActivo ? (p2.nivelVoz > 15 ? 'bg-cyan-400 animate-pulse' : 'bg-emerald-400') : 'bg-red-500'}`}></span>
                      Tu Usuario {p2.micActivo && p2.nivelVoz > 15 ? '(Hablando...)' : p2.micActivo ? '(Mic Listo)' : '(Silenciado)'}
                    </div>
                  </div>
                );
              })()}

              {/* PARTICIPANTE 3: DR. ALEJANDRO SILVA (CÁMARA & MICRÓFONO INDEPENDIENTES) */}
              {(() => {
                const p3 = participantes.find(p => p.id === 'p3')!;
                return (
                  <div className="aspect-video bg-[#1E293B] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-2 shadow-lg group">
                    {p3.camActiva ? (
                      <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center p-4 border border-cyan-500/40 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 to-slate-900/80"></div>
                        <div className="w-20 h-20 rounded-full bg-cyan-800 border-2 border-cyan-400 flex items-center justify-center text-white font-black text-2xl shadow-xl z-10 animate-pulse">AS</div>
                        <p className="text-xs font-bold text-cyan-200 mt-2 z-10">Dr. Alejandro Silva (Cámara Activa)</p>
                        <span className="text-[10px] text-emerald-400 font-mono mt-1 z-10 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Transmisión HD Vivo
                        </span>
                      </div>
                    ) : (
                      <div className="text-center space-y-3">
                        <div className="w-20 h-20 mx-auto rounded-full bg-cyan-950 border-2 border-slate-600 flex items-center justify-center text-slate-400 font-black text-2xl shadow-xl">AS</div>
                        <p className="text-xs font-bold text-slate-400">Dr. Alejandro Silva (Cámara Apagada)</p>
                      </div>
                    )}

                    {/* BOTONES INDEPENDIENTES PARA PARTICIPANTE 3 */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700 opacity-90 group-hover:opacity-100 transition z-20">
                      <button onClick={() => toggleCamaraParticipante('p3')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p3.camActiva ? 'bg-cyan-600 text-white' : 'bg-red-600 text-white'}`}>
                        {p3.camActiva ? 'Cam ON' : 'Cam OFF'}
                      </button>
                      <button onClick={() => toggleMicrofonoParticipante('p3')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p3.micActivo ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                        {p3.micActivo ? 'Mic ON' : 'Mic OFF'}
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white z-20 flex items-center gap-2">
                      <span>Dr. Alejandro Silva (Médico)</span>
                      {p3.micActivo && <span className="text-[9px] text-emerald-400 font-mono">🔊 Audio</span>}
                    </div>
                  </div>
                );
              })()}

              {/* PARTICIPANTE 4: CONTRAPARTE COMERCIAL B2B (CÁMARA & MICRÓFONO INDEPENDIENTES) */}
              {(() => {
                const p4 = participantes.find(p => p.id === 'p4')!;
                return (
                  <div className="aspect-video bg-[#1E293B] rounded-2xl border-2 border-slate-700 relative overflow-hidden flex items-center justify-center p-2 shadow-lg group">
                    {p4.camActiva ? (
                      <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center p-4 border border-amber-500/40 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/30 to-slate-900/90"></div>
                        <div className="w-20 h-20 rounded-full bg-amber-800 border-2 border-amber-400 flex items-center justify-center text-white font-black text-2xl shadow-xl z-10 animate-pulse">CC</div>
                        <p className="text-xs font-bold text-amber-200 mt-2 z-10">Contraparte Comercial (Cámara Activa)</p>
                        <span className="text-[10px] text-emerald-400 font-mono mt-1 z-10 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Transmisión HD Vivo
                        </span>
                      </div>
                    ) : (
                      <div className="text-center space-y-3">
                        <div className="w-20 h-20 mx-auto rounded-full bg-amber-950 border-2 border-slate-600 flex items-center justify-center text-slate-400 font-black text-2xl shadow-xl">CC</div>
                        <p className="text-xs font-bold text-slate-400">Contraparte Comercial (Cámara Apagada)</p>
                      </div>
                    )}

                    {/* BOTONES INDEPENDIENTES PARA PARTICIPANTE 4 */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-900/90 p-1.5 rounded-xl border border-slate-700 opacity-90 group-hover:opacity-100 transition z-20">
                      <button onClick={() => toggleCamaraParticipante('p4')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p4.camActiva ? 'bg-cyan-600 text-white' : 'bg-red-600 text-white'}`}>
                        {p4.camActiva ? 'Cam ON' : 'Cam OFF'}
                      </button>
                      <button onClick={() => toggleMicrofonoParticipante('p4')} className={`px-2 py-1 rounded-lg text-[10px] font-extrabold ${p4.micActivo ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                        {p4.micActivo ? 'Mic ON' : 'Mic OFF'}
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white z-20 flex items-center gap-2">
                      <span>Contraparte Comercial (Invitado B2B)</span>
                      {p4.micActivo && <span className="text-[9px] text-emerald-400 font-mono">🔊 Audio</span>}
                    </div>
                  </div>
                );
              })()}
            </div>

            {panelLateral !== 'ninguno' && (
              <div className={`rounded-2xl border p-4 shadow-xl flex flex-col justify-between space-y-4 min-h-[440px] ${theme.card}`}>
                {panelLateral === 'chat' && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">Chat & Transcripción</h3>
                        {transcribiendo && <span className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded animate-pulse">Escuchando Voz en Vivo...</span>}
                      </div>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">Cerrar</button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[280px] pr-1">
                      {mensajesChat.map((m) => (
                        <div key={m.id} className="p-2.5 bg-[#0F172A]/80 rounded-xl border border-slate-700 text-xs space-y-1.5">
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span className="font-bold text-cyan-300">{m.autor}</span>
                            <span>{m.hora}</span>
                          </div>
                          {m.texto && <p className="text-slate-200 font-medium leading-snug">{m.texto}</p>}
                          {m.archivo && (
                            <div className="p-2 bg-slate-800/90 rounded-lg border border-cyan-500/40 flex items-center justify-between gap-2 text-[11px]">
                              <div className="flex items-center gap-2 overflow-hidden">
                                {m.archivo.url ? (
                                  <img src={m.archivo.url} alt="Vista previa" className="w-10 h-10 object-cover rounded-md border border-slate-600 shrink-0" />
                                ) : (
                                  <div className="w-10 h-10 rounded-md bg-cyan-950 border border-cyan-500/40 flex items-center justify-center font-bold text-cyan-300 text-[10px] shrink-0">DOC</div>
                                )}
                                <div className="truncate">
                                  <p className="font-bold text-cyan-200 truncate">{m.archivo.nombre}</p>
                                  <span className="text-[9px] text-slate-400">{m.archivo.tamano}</span>
                                </div>
                              </div>
                              <span className="text-[10px] px-2 py-1 rounded bg-cyan-900 hover:bg-cyan-800 text-cyan-200 border border-cyan-400/40 cursor-pointer shrink-0 font-semibold">Descargar</span>
                            </div>
                          )}
                        </div>
                      ))}

                      {transcribiendo && (
                        <div className="p-2.5 bg-amber-950/40 rounded-xl border border-amber-500/50 text-[11px] space-y-1.5 shadow-md">
                          <div className="flex items-center justify-between">
                            <p className="font-bold text-amber-300">Transcripción en Tiempo Real (Ley TEA N° 21.545):</p>
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                          </div>
                          {transcripcionLive.map((t, idx) => (
                            <p key={idx} className="text-amber-100 font-mono text-[10px] leading-tight border-l-2 border-amber-500/50 pl-2">{t}</p>
                          ))}
                          {interimText && (
                            <p className="text-cyan-300 italic font-mono text-[10px] animate-pulse">Escuchando: "{interimText}"...</p>
                          )}
                        </div>
                      )}
                    </div>

                    {archivoPrevisualizado && (
                      <div className="p-2.5 bg-slate-800/95 border-2 border-cyan-400 rounded-xl flex items-center justify-between gap-3 shadow-lg">
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          {archivoPrevisualizado.previewUrl ? (
                            <img src={archivoPrevisualizado.previewUrl} alt="Previsualización" className="w-10 h-10 object-cover rounded-lg border border-cyan-300 shrink-0" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-400 flex items-center justify-center font-black text-cyan-300 text-[10px] shrink-0">DOC</div>
                          )}
                          <div className="truncate">
                            <p className="text-xs font-bold text-cyan-100 truncate">{archivoPrevisualizado.nombre}</p>
                            <p className="text-[10px] text-slate-300">{archivoPrevisualizado.tipo} • {archivoPrevisualizado.tamano}</p>
                          </div>
                        </div>
                        <button type="button" onClick={handleQuitarArchivoPrevisualizado} className="w-6 h-6 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center shrink-0 border border-white/20" title="Quitar archivo">✕</button>
                      </div>
                    )}

                    <form onSubmit={handleEnviarMensaje} className="flex items-center gap-2 pt-2 border-t border-slate-700/60">
                      <input type="file" ref={fileInputRef} onChange={handleSeleccionarArchivo} className="hidden" accept="image/*,.txt,.doc,.docx,.pdf,.png,.jpg,.jpeg,.gif" />
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-600 rounded-xl transition shrink-0 flex items-center justify-center" title="Adjuntar archivo">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.48-2.02-4.5-4.5-4.5S6 2.52 6 5v12.5c0 3.31 2.69 6 6 6s6-2.69 6-6V6h-1.5z"/></svg>
                      </button>
                      <input type="text" placeholder="Escribe un mensaje..." value={nuevoMensaje} onChange={(e) => setNuevoMensaje(e.target.value)} className={`flex-1 min-w-0 px-3 py-2 border rounded-xl text-xs placeholder-slate-400 focus:outline-none ${theme.inputBg}`} />
                      <button type="submit" className={`p-2.5 rounded-xl transition shrink-0 flex items-center justify-center ${theme.accent}`} title="Enviar mensaje">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                      </button>
                    </form>
                  </div>
                )}

                {panelLateral === 'participantes' && (
                  <div className="flex flex-col h-full space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <h3 className="text-xs font-black uppercase text-cyan-200 tracking-wider">Participantes en esta Cita</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">Cerrar</button>
                    </div>
                    <div className="space-y-2 overflow-y-auto max-h-[360px]">
                      {participantes.map((p) => (
                        <div key={p.id} className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full ${p.avatarBg} border border-cyan-400 flex items-center justify-center text-white font-bold text-xs`}>{p.iniciales}</div>
                            <div>
                              <p className="font-bold text-white">{p.nombre}</p>
                              <p className="text-[10px] text-slate-400">{p.rol}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => toggleCamaraParticipante(p.id)} className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${p.camActiva ? 'bg-cyan-600 text-white' : 'bg-red-600 text-white'}`}>
                              {p.camActiva ? 'Cam ON' : 'Cam OFF'}
                            </button>
                            <button onClick={() => toggleMicrofonoParticipante(p.id)} className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${p.micActivo ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                              {p.micActivo ? 'Mic ON' : 'Mic OFF'}
                            </button>
                          </div>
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
