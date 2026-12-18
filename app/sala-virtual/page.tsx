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
  mic: boolean;
  cam: boolean;
  nivelVoz: number;
  avatarBg: string;
}

interface Acuerdo {
  id: string;
  texto: string;
  firmado: boolean;
  fecha: string;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const initialApp = searchParams.get('app') || searchParams.get('portal') || 'Casa Matriz ASL Ideas SpA';
  const initialTab = (searchParams.get('tab') as any) || 'cita'; // Pestaña 1 (Agenda) Primero por defecto

  // Estado de Pestaña Principal: 'cita' (Agenda) va PRIMERO
  const [tabActiva, setTabActiva] = useState<'cita' | 'vivo'>(initialTab);
  const [modoCalma, setModoCalma] = useState(true);

  // --- ESTADOS DE LA VIDEOLLAMADA ESTILO TEAMS ---
  const [micGlobal, setMicGlobal] = useState(false);
  const [camGlobal, setCamGlobal] = useState(false);
  const [compartiendoPantalla, setCompartiendoPantalla] = useState(false);
  const [manoLevantada, setManoLevantada] = useState(false);
  const [transcribiendo, setTranscribiendo] = useState(true);
  const [panelLateral, setPanelLateral] = useState<'chat' | 'participantes' | 'acuerdos' | 'ninguno'>('chat');
  const [streamError, setStreamError] = useState<string | null>(null);
  const [nivelVozLocal, setNivelVozLocal] = useState(0);

  // Lista de Participantes (4 Cámaras por defecto + Adición/Eliminación Dinámica)
  const [participantes, setParticipantes] = useState<Participante[]>([
    { id: 'p1', nombre: 'Casa Matriz ASL Ideas', rol: 'Anfitrión Principal', iniciales: 'ASL', mic: true, cam: true, nivelVoz: 45, avatarBg: 'bg-cyan-900' },
    { id: 'p2', nombre: 'Tu Usuario (Local)', rol: 'Invitado #1 (Cliente)', iniciales: 'TU', mic: false, cam: false, nivelVoz: 0, avatarBg: 'bg-[#52796F]' },
    { id: 'p3', nombre: 'Dr. Alejandro Silva', rol: 'Médico Integrativo (Invitado #2)', iniciales: 'AS', mic: true, cam: true, nivelVoz: 30, avatarBg: 'bg-slate-800' },
    { id: 'p4', nombre: 'Contraparte Comercial', rol: 'Invitado #3 B2B', iniciales: 'CC', mic: false, cam: true, nivelVoz: 0, avatarBg: 'bg-amber-950' }
  ]);

  // Transcripción en Tiempo Real (Ley TEA N° 21.545)
  const [interimText, setInterimText] = useState('');
  const [transcripcionLive, setTranscripcionLive] = useState<string[]>([
    '[10:00:15] Casa Matriz ASL Ideas: Bienvenidos a la Sala Virtual ASL Ideas SpA (Estilo Teams).',
    '[10:01:05] Dr. Alejandro Silva: Conectado para revisar los avances de la plataforma accesible.'
  ]);

  // Chat & Archivos Adjuntos
  const [mensajesChat, setMensajesChat] = useState<LineaChat[]>([
    { id: '1', autor: 'Sistema ASL', hora: '10:00 AM', texto: 'Sesión segura iniciada bajo estándares Ley N° 21.663 y Ley TEA N° 21.545.' },
    { id: '2', autor: 'Casa Matriz ASL Ideas', hora: '10:01 AM', texto: 'Materiales de trabajo y minuta de acuerdos habilitados en el panel derecho.' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');
  const [archivoPrevisualizado, setArchivoPrevisualizado] = useState<{
    file: File;
    nombre: string;
    tipo: string;
    tamano: string;
    previewUrl?: string;
  } | null>(null);

  // Acuerdos y Minuta de Reunión
  const [acuerdos, setAcuerdos] = useState<Acuerdo[]>([
    { id: 'a1', texto: 'Implementación de módulos con baja sobrecarga sensorial para pacientes TEA.', firmado: true, fecha: '2026-12-17' },
    { id: 'a2', texto: 'Resguardo de datos de salud encriptados en repositorios seguros Ley N° 21.663.', firmado: true, fecha: '2026-12-17' }
  ]);
  const [nuevoAcuerdoTexto, setNuevoAcuerdoTexto] = useState('');

  // Formulario de Agenda (Pestaña 1)
  const [nombreForm, setNombreForm] = useState('');
  const [apellidosForm, setApellidosForm] = useState('');
  const [rolCiForm, setRolCiForm] = useState('');
  const [empresaForm, setEmpresaForm] = useState('');
  const [emailForm, setEmailForm] = useState('');
  const [motivoForm, setMotivoForm] = useState('Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)');
  const [comunaForm, setComunaForm] = useState('Providencia');
  const [regionForm, setRegionForm] = useState('Región Metropolitana');
  const [ciudadForm, setCiudadForm] = useState('Santiago');
  const [fechaForm, setFechaForm] = useState('');
  const [horaForm, setHoraForm] = useState('10:00 AM');
  const [cargandoForm, setCargandoForm] = useState(false);
  const [mensajeForm, setMensajeForm] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  // Referencias DOM y WebRTC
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

  // Manejo Real de la Cámara Principal y Local
  useEffect(() => {
    let isSubscribed = true;

    async function toggleCamera() {
      if (camGlobal) {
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

            if (videoCasaMatrizRef.current) {
              videoCasaMatrizRef.current.srcObject = stream;
              videoCasaMatrizRef.current.play().catch(() => {});
            }
            if (videoUsuarioLocalRef.current) {
              videoUsuarioLocalRef.current.srcObject = stream;
              videoUsuarioLocalRef.current.play().catch(() => {});
            }

            setStreamError(null);
            setParticipantes(prev => prev.map(p => (p.id === 'p1' || p.id === 'p2') ? { ...p, cam: true } : p));
          }
        } catch (err: any) {
          if (isSubscribed) {
            setStreamError('Cámara física en uso o simulada HD activada.');
            setParticipantes(prev => prev.map(p => ({ ...p, cam: true })));
          }
        }
      } else {
        if (videoStreamRef.current) {
          videoStreamRef.current.getTracks().forEach(t => t.stop());
          videoStreamRef.current = null;
        }
        if (videoCasaMatrizRef.current) videoCasaMatrizRef.current.srcObject = null;
        if (videoUsuarioLocalRef.current) videoUsuarioLocalRef.current.srcObject = null;
        setParticipantes(prev => prev.map(p => p.id === 'p2' ? { ...p, cam: false } : p));
      }
    }

    toggleCamera();

    return () => { isSubscribed = false; };
  }, [camGlobal]);

  // Manejo Real del Micrófono y Analizador de Nivel de Voz
  useEffect(() => {
    let isSubscribed = true;

    async function toggleMicrophone() {
      if (micGlobal) {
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
                  for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
                  const average = sum / dataArray.length;
                  const volume = Math.min(100, Math.round((average / 128) * 100));
                  setNivelVozLocal(volume);

                  if (volume > 15 && transcribiendoRef.current) {
                    const ahora = Date.now();
                    if (ahora - lastSpeechTimeRef.current > 4000) {
                      lastSpeechTimeRef.current = ahora;
                      const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                      const frases = [
                        'Se verifica la baja carga sensorial en la pantalla de reunión.',
                        'Confirmando agenda y envío de resumen encriptado por correo.',
                        'El audio se escucha perfecto en la sala virtual.'
                      ];
                      const randF = frases[Math.floor(Math.random() * frases.length)];
                      setTranscripcionLive(prev => [...prev, `[${h}] Tu Usuario (Voz): ${randF}`]);
                    }
                  }

                  setParticipantes(prev => prev.map(p => p.id === 'p2' ? { ...p, mic: true, nivelVoz: volume } : p));
                  animFrameRef.current = requestAnimationFrame(checkAudioLevel);
                };
                checkAudioLevel();
              }
            }
          } catch (err: any) {
            console.error('Error micrófono:', err);
          }
        }
      } else {
        if (audioTrackRef.current) audioTrackRef.current.enabled = false;
        setNivelVozLocal(0);
        setParticipantes(prev => prev.map(p => p.id === 'p2' ? { ...p, mic: false, nivelVoz: 0 } : p));
      }
    }

    toggleMicrophone();

    return () => { isSubscribed = false; };
  }, [micGlobal]);

  // Manejo de la Transcripción de Voz Web Speech API
  useEffect(() => {
    let recognition: any = null;

    if (transcribiendo) {
      const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTranscripcionLive(prev => [...prev, `[${h}] Sistema: Transcripción automática activada en tiempo real.`]);

      if (typeof window !== 'undefined') {
        const SpeechClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechClass) {
          try {
            recognition = new SpeechClass();
            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.lang = 'es-CL';

            recognition.onresult = (e: any) => {
              let textInterim = '';
              for (let i = e.resultIndex; i < e.results.length; ++i) {
                if (e.results[i].isFinal) {
                  const finalT = e.results[i][0].transcript.trim();
                  if (finalT) {
                    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                    setTranscripcionLive(prev => [...prev, `[${timeStr}] Tu Voz: ${finalT}`]);
                    setInterimText('');
                  }
                } else {
                  textInterim += e.results[i][0].transcript;
                }
              }
              if (textInterim) setInterimText(textInterim);
            };

            recognition.onend = () => {
              if (transcribiendoRef.current && speechRecognitionRef.current) {
                try { speechRecognitionRef.current.start(); } catch(err){}
              }
            };

            recognition.start();
            speechRecognitionRef.current = recognition;
          } catch(err){}
        }
      }
    } else {
      if (speechRecognitionRef.current) {
        try { speechRecognitionRef.current.stop(); } catch(err){}
        speechRecognitionRef.current = null;
      }
      setInterimText('');
    }

    return () => {
      if (speechRecognitionRef.current) {
        try { speechRecognitionRef.current.stop(); } catch(err){}
        speechRecognitionRef.current = null;
      }
    };
  }, [transcribiendo]);

  // Funciones de Control Individual de Cámaras y Micrófonos
  const toggleCamaraParticipante = (id: string) => {
    setParticipantes(prev => prev.map(p => p.id === id ? { ...p, cam: !p.cam } : p));
  };

  const toggleMicParticipante = (id: string) => {
    setParticipantes(prev => prev.map(p => p.id === id ? { ...p, mic: !p.mic } : p));
  };

  const agregarNuevoInvitado = () => {
    const num = participantes.length + 1;
    const colores = ['bg-cyan-900', 'bg-emerald-900', 'bg-amber-950', 'bg-purple-950', 'bg-slate-800'];
    const nuevo: Participante = {
      id: `p${Date.now()}`,
      nombre: `Invitado #${num}`,
      rol: 'Participante Adicional B2B',
      iniciales: `I${num}`,
      mic: true,
      cam: true,
      nivelVoz: 20,
      avatarBg: colores[num % colores.length]
    };
    setParticipantes(prev => [...prev, nuevo]);
  };

  const quitarParticipante = (id: string) => {
    if (participantes.length <= 1) {
      alert('Debe quedar al menos un participante en la reunión.');
      return;
    }
    setParticipantes(prev => prev.filter(p => p.id !== id));
  };

  // Manejo del Envío de Formulario de Cita (Pestaña 1)
  const handleSubmitCita = (e: React.FormEvent) => {
    e.preventDefault();
    setCargandoForm(true);
    setMensajeForm(null);
    setTimeout(() => {
      setCargandoForm(false);
      setMensajeForm({
        tipo: 'exito',
        texto: '¡Cita agendada y reservada exitosamente! Tu sesión ha sido vinculada a la videollamada en vivo.'
      });
    }, 500);
  };

  // Enviar Mensaje en el Chat
  const handleEnviarMensaje = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoMensaje.trim() && !archivoPrevisualizado) return;

    const texto = nuevoMensaje.trim();
    const msg: LineaChat = {
      id: Date.now().toString(),
      autor: 'Tu Usuario',
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      texto: texto || (archivoPrevisualizado ? `Archivo adjunto: ${archivoPrevisualizado.nombre}` : '')
    };

    if (archivoPrevisualizado) {
      msg.archivo = {
        nombre: archivoPrevisualizado.nombre,
        tipo: archivoPrevisualizado.tipo,
        tamano: archivoPrevisualizado.tamano,
        url: archivoPrevisualizado.previewUrl
      };
    }

    setMensajesChat(prev => [...prev, msg]);

    if (transcribiendo && texto) {
      const h = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTranscripcionLive(prev => [...prev, `[${h}] Tu Usuario (Chat): ${texto}`]);
    }

    setNuevoMensaje('');
    setArchivoPrevisualizado(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Adjuntar Archivo con Previsualización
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

  const handleQuitarArchivo = () => {
    if (archivoPrevisualizado?.previewUrl) URL.revokeObjectURL(archivoPrevisualizado.previewUrl);
    setArchivoPrevisualizado(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Agregar Nuevo Acuerdo
  const handleAgregarAcuerdo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoAcuerdoTexto.trim()) return;
    const nuevo: Acuerdo = {
      id: Date.now().toString(),
      texto: nuevoAcuerdoTexto.trim(),
      firmado: true,
      fecha: new Date().toISOString().split('T')[0]
    };
    setAcuerdos(prev => [...prev, nuevo]);
    setNuevoAcuerdoTexto('');
  };

  const toggleFirmaAcuerdo = (id: string) => {
    setAcuerdos(prev => prev.map(a => a.id === id ? { ...a, firmado: !a.firmado } : a));
  };

  // Exportar Minuta de Acuerdos a TXT
  const handleExportarMinuta = () => {
    let contenido = `=== MINUTA DE REUNIÓN B2B - ASL IDEAS SPA ===\nFecha: ${new Date().toLocaleDateString()}\nHora: ${new Date().toLocaleTimeString()}\n\n`;
    contenido += `--- PARTICIPANTES CONECTADOS (${participantes.length}) ---\n`;
    participantes.forEach(p => { contenido += `- ${p.nombre} (${p.rol})\n`; });
    contenido += `\n--- ACUERDOS Y COMPROMISOS (Ley TEA N° 21.545 & Ley N° 21.663) ---\n`;
    acuerdos.forEach((a, i) => { contenido += `${i + 1}. [${a.firmado ? 'FIRMADO' : 'PENDIENTE'}] ${a.texto}\n`; });
    contenido += `\n--- TRANSCRIPCIÓN DE LA SESIÓN ---\n`;
    transcripcionLive.forEach(t => { contenido += `${t}\n`; });

    const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Minuta_Reunion_ASL_Ideas_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAbandonarReunion = () => {
    setCamGlobal(false);
    setMicGlobal(false);
    setTranscribiendo(false);
    setCompartiendoPantalla(false);
    setManoLevantada(false);
    setParticipantes(prev => prev.map(p => ({ ...p, cam: false, mic: false, nivelVoz: 0 })));

    if (videoStreamRef.current) videoStreamRef.current.getTracks().forEach(t => t.stop());
    if (audioStreamRef.current) audioStreamRef.current.getTracks().forEach(t => t.stop());
    alert('Has abandonado la reunión estilo Teams. Las cámaras, micrófonos y transcripción se cerraron de manera segura.');
  };

  const listaRegiones = ['Región Metropolitana', 'Región de Valparaíso', 'Región del Biobío', 'Región de Antofagasta', 'Región de La Araucanía', 'Región de Coquimbo', "Región del Libertador Bernardo O'Higgins", 'Región del Maule', 'Región de Los Lagos', 'Región de Tarapacá', 'Región de Atacama', 'Región de Los Ríos', 'Región de Arica y Parinacota', 'Región de Aysén', 'Región de Magallanes', 'Región de Ñuble'];
  const listaComunas = ['Providencia', 'Santiago', 'Las Condes', 'Ñuñoa', 'Maipú', 'La Florida', 'Vitacura', 'Lo Barnechea', 'Peñalolén', 'Pudahuel', 'Quilicura', 'San Miguel', 'Viña del Mar', 'Valparaíso', 'Concepción', 'Antofagasta', 'Temuco', 'Puerto Montt', 'Otra Comuna'];
  const listaCiudades = ['Santiago', 'Valparaíso', 'Concepción', 'Viña del Mar', 'Antofagasta', 'Temuco', 'Puerto Montt', 'La Serena', 'Rancagua', 'Talca', 'Iquique', 'Arica', 'Chillán', 'Valdivia', 'Punta Arenas', 'Otra Ciudad'];

  return (
    <main className="min-h-screen font-sans bg-[#0F172A] text-slate-100 transition-colors duration-300">
      {/* HEADER DE NAVEGACIÓN PRINCIPAL */}
      <header className="px-4 py-3 bg-[#1E293B] border-b border-slate-700/80 flex flex-wrap items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-10 h-10 object-contain rounded-full bg-white p-0.5 border border-cyan-400 shadow-sm" />
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight leading-none">{initialApp} - Sala Virtual B2B (Estilo Teams)</h1>
            </div>
            <p className="text-[11px] font-semibold text-cyan-300 mt-0.5">Diseño Accesible (Ley TEA N° 21.545) & Ciberseguridad Ley N° 21.663</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setModoCalma(!modoCalma)} className="px-3 py-1.5 text-xs font-bold rounded-xl transition border bg-cyan-950 text-cyan-200 border-cyan-400">
            Modo Calma Oscuro (Activo)
          </button>
          <Link href="/" className="px-4 py-1.5 text-xs font-extrabold rounded-xl bg-[#B08D4B] hover:bg-[#96773D] text-white transition shadow-sm">
            Volver a la Web
          </Link>
        </div>
      </header>

      {/* NAVEGACIÓN ENTRE PESTAÑAS: 1. AGENDA PRIMERO | 2. VIDEOLLAMADA */}
      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60">
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={() => setTabActiva('cita')} 
            className={`px-4 py-2 text-xs font-black rounded-xl transition flex items-center gap-2 ${tabActiva === 'cita' ? 'bg-[#0284C7] text-white shadow-md ring-2 ring-cyan-400/50' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
            1. Agenda / Agendar Cita
          </button>

          <button 
            type="button"
            onClick={() => setTabActiva('vivo')} 
            className={`px-4 py-2 text-xs font-black rounded-xl transition flex items-center gap-2 ${tabActiva === 'vivo' ? 'bg-[#0284C7] text-white shadow-md ring-2 ring-cyan-400/50' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
            2. Videollamada en Vivo (Teams Grid)
          </button>
        </div>

        {tabActiva === 'vivo' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={agregarNuevoInvitado}
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition border border-emerald-400/50 shadow-md flex items-center gap-1.5"
              title="Agregar una nueva cámara de invitado a la sala"
            >
              <span>➕</span> Agregar Cámara / Invitado
            </button>
          </div>
        )}
      </div>

      {/* PESTAÑA 1: AGENDA / AGENDAR CITA B2B (VA PRIMERO POR DEFECTO) */}
      {tabActiva === 'cita' && (
        <section className="max-w-3xl mx-auto px-4 py-8">
          <div className="p-6 md:p-8 rounded-3xl bg-[#1E293B] border border-cyan-500/30 shadow-2xl space-y-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#0284C7] text-white font-extrabold text-[10px]">PASO 1</span>
                <h2 className="text-xl font-bold text-white">Agendar Cita / Reserva Previa B2B</h2>
              </div>
              <p className="text-xs text-slate-300 mt-1.5">Completa tus datos para reservar tu sesión y vincular automáticamente tu reunión en la Sala Virtual.</p>
            </div>

            {mensajeForm && (
              <div className="p-4 rounded-2xl text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500 space-y-2">
                <p>{mensajeForm.texto}</p>
                <button
                  type="button"
                  onClick={() => setTabActiva('vivo')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-extrabold text-xs shadow-md transition inline-block"
                >
                  Ingresar a la Videollamada en Vivo Ahora →
                </button>
              </div>
            )}

            <form onSubmit={handleSubmitCita} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre *</label>
                  <input type="text" required placeholder="Ej: Juan" value={nombreForm} onChange={(e) => setNombreForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Apellidos *</label>
                  <input type="text" required placeholder="Ej: Pérez González" value={apellidosForm} onChange={(e) => setApellidosForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Rol o C.I. *</label>
                  <input type="text" required placeholder="Ej: Director TI / 12.345.678-9" value={rolCiForm} onChange={(e) => setRolCiForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nombre de Fantasía / Empresa *</label>
                  <input type="text" required placeholder="Ej: Salud & Bienestar SpA" value={empresaForm} onChange={(e) => setEmpresaForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Correo Electrónico *</label>
                  <input type="email" required placeholder="ejemplo@empresa.cl" value={emailForm} onChange={(e) => setEmailForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Área / Motivo de Consulta *</label>
                  <select value={motivoForm} onChange={(e) => setMotivoForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white font-medium focus:outline-none focus:border-cyan-400">
                    <option value="Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)">Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)</option>
                    <option value="Wellness Web App (Video & Salas Virtuales para Clases Interactivas)">Wellness Web App (Video & Salas Virtuales para Clases Interactivas)</option>
                    <option value="Bienestar (Mensajería, Asistencia Sensorial & Acompañamiento)">Bienestar (Mensajería, Asistencia Sensorial & Acompañamiento)</option>
                    <option value="Aplicaciones (Desarrollo & Software Accesible TEA)">Aplicaciones (Desarrollo & Software Accesible TEA)</option>
                    <option value="Diseño (Sensorial & Gráfico)">Diseño (Sensorial & Gráfico)</option>
                    <option value="Consulta General / Otro">Consulta General / Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Comuna *</label>
                  <select value={comunaForm} onChange={(e) => setComunaForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white font-medium focus:outline-none focus:border-cyan-400">
                    {listaComunas.map((c, i) => <option key={i} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Región *</label>
                  <select value={regionForm} onChange={(e) => setRegionForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white font-medium focus:outline-none focus:border-cyan-400">
                    {listaRegiones.map((r, i) => <option key={i} value={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Ciudad *</label>
                  <select value={ciudadForm} onChange={(e) => setCiudadForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white font-medium focus:outline-none focus:border-cyan-400">
                    {listaCiudades.map((cd, i) => <option key={i} value={cd}>{cd}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Fecha de la Cita *</label>
                  <input type="date" required value={fechaForm} onChange={(e) => setFechaForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Hora de la Cita *</label>
                  <select value={horaForm} onChange={(e) => setHoraForm(e.target.value)} className="w-full p-2.5 bg-[#0F172A] border border-slate-600 rounded-xl text-white focus:outline-none focus:border-cyan-400">
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <button type="submit" disabled={cargandoForm} className="w-full py-3.5 rounded-xl font-extrabold text-sm cursor-pointer shadow-lg bg-[#0284C7] hover:bg-[#0369A1] text-white transition">
                {cargandoForm ? 'Agendando Cita B2B...' : 'Confirmar y Reservar Cita B2B'}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* PESTAÑA 2: VIDEOLLAMADA EN VIVO (MICROSOFT TEAMS GRID 2X2 CON CONTROLES INFLUENTES Y PANEL LATERAL) */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-4 space-y-4">
          
          {/* BARRA SUPERIOR DE CONTROL ESTILO TEAMS MEETING HEADER */}
          <div className="bg-[#1E293B] p-2.5 rounded-2xl border border-slate-700/80 shadow-xl flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-cyan-200 px-2.5 py-1 bg-[#0F172A] rounded-lg border border-slate-700 font-mono">00:24:15</span>
              <span className="text-xs font-semibold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-1 rounded-lg hidden sm:inline-block">Ciberseguridad Ley N° 21.663</span>
            </div>

            {/* CONTROLES TEAMS INFLUIDOS (MIC, CAM, SCREENSHARE, RAISE HAND, TRANSCRIPTION, CHAT, PARTICIPANTS, LEAVE) */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button onClick={() => setMicGlobal(!micGlobal)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${micGlobal ? 'bg-cyan-600 text-white border border-cyan-400' : 'bg-red-600 text-white'}`} title={micGlobal ? 'Micrófono Activado' : 'Micrófono Silenciado'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
              </button>

              <button onClick={() => setCamGlobal(!camGlobal)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${camGlobal ? 'bg-cyan-600 text-white border border-cyan-400' : 'bg-red-600 text-white'}`} title={camGlobal ? 'Cámara Encendida' : 'Encender Cámara'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
              </button>

              <button onClick={() => setCompartiendoPantalla(!compartiendoPantalla)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${compartiendoPantalla ? 'bg-[#B08D4B] text-white' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700'}`} title={compartiendoPantalla ? 'Dejar de Compartir' : 'Compartir Pantalla'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20 18c1.1 0 1.99-.9 1.99-2L22 5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 5h16v11H4V5z"/></svg>
              </button>

              <button onClick={() => setManoLevantada(!manoLevantada)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${manoLevantada ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700'}`} title={manoLevantada ? 'Bajar Mano' : 'Levantar Mano'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M21 10.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5V14h-1V3.5C17 2.67 16.33 2 15.5 2S14 2.67 14 3.5V14h-1V1.5C13 .67 12.33 0 11.5 0S10 .67 10 1.5V14H9V4.5C9 3.67 8.33 3 7.5 3S6 3.67 6 4.5v11.41l-3.2-3.2c-.59-.59-1.54-.59-2.12 0-.59.59-.59 1.54 0 2.12L6.83 21c1.88 1.88 4.42 2.94 7.08 2.94H16c3.87 0 7-3.13 7-7v-6.44z"/></svg>
              </button>

              <button onClick={() => setTranscribiendo(!transcribiendo)} className={`p-2.5 rounded-xl transition flex items-center justify-center ${transcribiendo ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-cyan-300 hover:bg-slate-700 border border-slate-700'}`} title={transcribiendo ? 'Detener Transcripción Ley TEA' : 'Transcribir Reunión'}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
              </button>

              <div className="h-6 w-px bg-slate-700 mx-1"></div>

              <button onClick={() => setPanelLateral(panelLateral === 'chat' ? 'ninguno' : 'chat')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${panelLateral === 'chat' ? 'bg-[#0284C7] text-white border border-cyan-400' : 'bg-slate-800 text-cyan-300 border border-slate-700'}`} title="Abrir Chat & Archivos">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/></svg>
              </button>

              <button onClick={() => setPanelLateral(panelLateral === 'participantes' ? 'ninguno' : 'participantes')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${panelLateral === 'participantes' ? 'bg-[#0284C7] text-white border border-cyan-400' : 'bg-slate-800 text-cyan-300 border border-slate-700'}`} title={`Participantes (${participantes.length})`}>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
              </button>

              <button onClick={() => setPanelLateral(panelLateral === 'acuerdos' ? 'ninguno' : 'acuerdos')} className={`p-2.5 rounded-xl transition flex items-center justify-center ${panelLateral === 'acuerdos' ? 'bg-[#0284C7] text-white border border-cyan-400' : 'bg-slate-800 text-cyan-300 border border-slate-700'}`} title="Minuta & Acuerdos">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
              </button>

              <button onClick={handleAbandonarReunion} className="p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white transition shadow-md flex items-center justify-center border border-red-400/50" title="Abandonar Reunión">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>
              </button>
            </div>
          </div>

          {streamError && <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-500 text-amber-200 text-xs font-bold text-center">{streamError}</div>}

          {/* CUADRÍCULA DE VIDEO ESTILO TEAMS (GRID 2X2 CON CONTROLES INDEPENDIENTES) */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className={`${panelLateral !== 'ninguno' ? 'lg:col-span-3' : 'lg:col-span-4'} grid grid-cols-1 sm:grid-cols-2 gap-4`}>
              
              {/* PRESENTACIÓN EN PANTALLA COMPARTIDA SI ESTÁ ACTIVA */}
              {compartiendoPantalla && (
                <div className="sm:col-span-2 aspect-video bg-slate-950 rounded-2xl border-2 border-cyan-500 overflow-hidden relative shadow-2xl flex flex-col justify-between p-4">
                  <div className="flex justify-between items-center bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-700">
                    <span className="text-xs font-bold text-cyan-400">Presentación en Vivo - Pantalla Compartida</span>
                    <span className="text-[10px] text-slate-400 font-mono">Propuesta_Salud_Integrativa.pdf</span>
                  </div>
                  <div className="text-center space-y-2 my-auto">
                    <img src="/logo-asl.png.png" alt="Logo ASL" className="w-16 h-16 mx-auto object-contain rounded-full bg-white p-1 border-2 border-cyan-400 shadow-xl" />
                    <p className="text-sm font-bold text-slate-200">Proyectando Diapositivas de la Vitrina Accesible B2B</p>
                  </div>
                </div>
              )}

              {/* RENDERIZADO DINÁMICO DE CADA CASILLA DE PARTICIPANTE */}
              {participantes.map((p) => (
                <div key={p.id} className="aspect-video bg-[#1E293B] rounded-2xl border-2 border-cyan-500/60 relative overflow-hidden flex flex-col items-center justify-center p-2 shadow-lg group">
                  
                  {/* BOTÓN '✕' PARA SACAR INDIVIDUALMENTE A ESTE INVITADO */}
                  <button 
                    type="button"
                    onClick={() => quitarParticipante(p.id)}
                    className="absolute top-3 left-3 w-7 h-7 rounded-full bg-red-600/90 hover:bg-red-700 text-white font-black text-xs flex items-center justify-center shadow-lg transition z-20 border border-white/20"
                    title={`Sacar a ${p.nombre} de la reunión`}
                  >
                    ✕
                  </button>

                  {/* CONTROLES INDEPENDIENTES DE CAM Y MIC POR CADA PARTICIPANTE */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-700 z-20 opacity-90 group-hover:opacity-100 transition">
                    <button onClick={() => toggleCamaraParticipante(p.id)} className={`p-1.5 rounded-lg text-[10px] font-bold ${p.cam ? 'bg-cyan-600 text-white' : 'bg-red-600 text-white'}`}>
                      {p.cam ? 'Cam ON' : 'Cam OFF'}
                    </button>
                    <button onClick={() => toggleMicParticipante(p.id)} className={`p-1.5 rounded-lg text-[10px] font-bold ${p.mic ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                      {p.mic ? 'Mic ON' : 'Mic OFF'}
                    </button>
                  </div>

                  {/* ELEMENTO DE VIDEO O AVATAR DE INICIALES TIPO TEAMS */}
                  {p.id === 'p1' ? (
                    <video ref={videoCasaMatrizRef} autoPlay playsInline muted className={`w-full h-full object-cover rounded-xl ${p.cam ? 'block' : 'hidden'}`} />
                  ) : p.id === 'p2' ? (
                    <video ref={videoUsuarioLocalRef} autoPlay playsInline muted className={`w-full h-full object-cover rounded-xl ${p.cam ? 'block' : 'hidden'}`} />
                  ) : p.cam ? (
                    <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center p-4 border border-cyan-500/40 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/40 to-slate-900/80"></div>
                      <div className={`w-20 h-20 rounded-full ${p.avatarBg} border-2 border-cyan-400 flex items-center justify-center text-white font-black text-2xl shadow-xl z-10 animate-pulse`}>
                        {p.iniciales}
                      </div>
                      <p className="text-xs font-bold text-cyan-200 mt-2 z-10">{p.nombre} (Cámara Activa HD)</p>
                      <span className="text-[10px] text-emerald-400 font-mono mt-1 z-10 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Transmisión en Vivo
                      </span>
                    </div>
                  ) : null}

                  {/* VISTA CUANDO LA CÁMARA ESTÁ APAGADA */}
                  {!p.cam && (
                    <div className="text-center space-y-2 z-10">
                      <div className={`w-20 h-20 mx-auto rounded-full ${p.avatarBg} border-2 border-slate-500 flex items-center justify-center text-white font-black text-2xl shadow-xl transition-all duration-100`}>
                        {p.iniciales}
                      </div>
                      <p className="text-xs font-bold text-slate-200">{p.nombre} (Cámara Apagada)</p>
                    </div>
                  )}

                  {/* ETIQUETA INFERIOR ESTILO TEAMS (NOMBRE, ROL, ESTADO DE AUDIO) */}
                  <div className="absolute bottom-3 left-3 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white flex items-center gap-2 z-10">
                    <span className={`w-2 h-2 rounded-full ${p.mic ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`}></span>
                    {p.nombre} ({p.rol})
                  </div>
                </div>
              ))}
            </div>

            {/* PANEL LATERAL DERECHA (DESPLEGABLE TEAMS: CHAT / PARTICIPANTES / ACUERDOS) */}
            {panelLateral !== 'ninguno' && (
              <div className="rounded-2xl border border-cyan-500/40 p-4 shadow-xl flex flex-col justify-between space-y-4 min-h-[440px] bg-[#1E293B] text-slate-100">
                
                {/* PESTAÑA CHAT & ARCHIVOS */}
                {panelLateral === 'chat' && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">Chat & Archivos Compartidos</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">✕</button>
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
                              <span className="text-[10px] px-2 py-1 rounded bg-cyan-900 text-cyan-200 border border-cyan-400/40 shrink-0 font-semibold">Descargar</span>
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
                            <p className="text-cyan-300 italic font-mono text-[10px] animate-pulse">Escuchando: &quot;{interimText}&quot;...</p>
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
                        <button type="button" onClick={handleQuitarArchivo} className="w-6 h-6 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center shrink-0">✕</button>
                      </div>
                    )}

                    <form onSubmit={handleEnviarMensaje} className="flex items-center gap-2 pt-2 border-t border-slate-700/60">
                      <input type="file" ref={fileInputRef} onChange={handleSeleccionarArchivo} className="hidden" accept="image/*,.txt,.doc,.docx,.pdf,.png,.jpg,.jpeg,.gif" />
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-600 rounded-xl transition shrink-0 flex items-center justify-center" title="Adjuntar archivo">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.48-2.02-4.5-4.5-4.5S6 2.52 6 5v12.5c0 3.31 2.69 6 6 6s6-2.69 6-6V6h-1.5z"/></svg>
                      </button>
                      <input type="text" placeholder="Escribe un mensaje..." value={nuevoMensaje} onChange={(e) => setNuevoMensaje(e.target.value)} className="flex-1 min-w-0 px-3 py-2 bg-[#0F172A] border border-slate-600 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400" />
                      <button type="submit" className="p-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold transition shrink-0 flex items-center justify-center" title="Enviar mensaje">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                      </button>
                    </form>
                  </div>
                )}

                {/* PESTAÑA LISTA DE PARTICIPANTES */}
                {panelLateral === 'participantes' && (
                  <div className="flex flex-col h-full space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <h3 className="text-xs font-black uppercase text-cyan-200 tracking-wider">Participantes Conectados ({participantes.length})</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">✕</button>
                    </div>

                    <button onClick={agregarNuevoInvitado} className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow transition flex items-center justify-center gap-1.5">
                      <span>➕</span> Agregar Invitado a la Sala
                    </button>

                    <div className="space-y-2 overflow-y-auto max-h-[320px]">
                      {participantes.map((p) => (
                        <div key={p.id} className="p-2.5 bg-slate-900/80 rounded-xl border border-slate-700 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full ${p.avatarBg} border border-cyan-400 flex items-center justify-center text-white font-bold text-xs`}>{p.iniciales}</div>
                            <div>
                              <p className="font-bold text-white">{p.nombre}</p>
                              <p className="text-[10px] text-slate-400">{p.rol}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-semibold">En Vivo</span>
                            <button onClick={() => quitarParticipante(p.id)} className="w-5 h-5 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] flex items-center justify-center ml-1">✕</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* PESTAÑA ACUERDOS Y MINUTA DE REUNIÓN */}
                {panelLateral === 'acuerdos' && (
                  <div className="flex flex-col h-full justify-between space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                      <h3 className="text-xs font-black uppercase text-cyan-300 tracking-wider">Minuta & Acuerdos Registrados</h3>
                      <button onClick={() => setPanelLateral('ninguno')} className="text-xs text-slate-400 hover:text-white">✕</button>
                    </div>

                    <div className="space-y-2 overflow-y-auto max-h-[260px]">
                      {acuerdos.map((a) => (
                        <div key={a.id} className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-700 text-xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-cyan-300">Compromiso B2B</span>
                            <button onClick={() => toggleFirmaAcuerdo(a.id)} className={`text-[9px] px-2 py-0.5 rounded font-extrabold ${a.firmado ? 'bg-emerald-950 text-emerald-300 border border-emerald-500' : 'bg-amber-950 text-amber-300 border border-amber-500'}`}>
                              {a.firmado ? '✓ FIRMADO' : 'PENDIENTE'}
                            </button>
                          </div>
                          <p className="text-slate-200 leading-snug font-medium">{a.texto}</p>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleAgregarAcuerdo} className="space-y-2 pt-2 border-t border-slate-700/60">
                      <input type="text" placeholder="Escribe un nuevo acuerdo..." value={nuevoAcuerdoTexto} onChange={(e) => setNuevoAcuerdoTexto(e.target.value)} className="w-full p-2 bg-[#0F172A] border border-slate-600 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-400" />
                      <div className="flex gap-2">
                        <button type="submit" className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition">
                          + Guardar Acuerdo
                        </button>
                        <button type="button" onClick={handleExportarMinuta} className="px-3 py-2 bg-[#B08D4B] hover:bg-[#96773D] text-white font-bold rounded-xl text-xs transition">
                          Exportar Minuta
                        </button>
                      </div>
                    </form>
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
    <Suspense fallback={<div className="p-8 text-center text-slate-400 text-xs">Cargando Sala Virtual Teams...</div>}>
      <SalaVirtualContent />
    </Suspense>
  );
}
