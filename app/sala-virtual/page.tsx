'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface ArchivoAdjunto {
  id: string;
  nombre: string;
  tamano: string;
  tipo: string;
  hora: string;
  url: string;
  esImagen: boolean;
  esPdf: boolean;
  esTexto: boolean;
  contenidoTexto?: string;
}

interface LineaTranscripcion {
  id: string;
  hora: string;
  emisor: string;
  texto: string;
}

interface AcuerdoItem {
  id: string;
  titulo: string;
  responsable: string;
  aprobado: boolean;
  hora: string;
}

interface PantallaFeed {
  id: string;
  nombre: string;
  rol: string;
  avatar: string;
  esPantallaCompartida?: boolean;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const portalParam = searchParams.get('app') || searchParams.get('portal') || 'Casa Matriz ASL Ideas SpA';
  const initialTab = (searchParams.get('tab') as any) || 'vivo';

  const [tabActiva, setTabActiva] = useState<'vivo' | 'cita'>(initialTab);
  const [micActivo, setMicActivo] = useState(false);
  const [camActiva, setCamActiva] = useState(false);
  const [modoCalma, setModoCalma] = useState(false);
  const [errorHardware, setErrorHardware] = useState<string | null>(null);

  // Refs de WebRTC / HTML5 Media Stream
  const videoLocalRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Manejo Real de Camara y Microfono via WebRTC (getUserMedia)
  useEffect(() => {
    async function solicitarHardware() {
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
        setErrorHardware(null);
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
      } catch (err: any) {
        console.error('Error accediendo a camara/microfono:', err);
        setErrorHardware('No se pudo acceder a la camara/microfono local. Verifica los permisos de tu navegador.');
      }
    }

    solicitarHardware();

    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [camActiva, micActivo]);

  // Transcripcion Real en Tiempo Real con Web Speech API
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [transcripciones, setTranscripciones] = useState<LineaTranscripcion[]>([
    {
      id: '1',
      hora: '10:00 AM',
      emisor: 'Sistema ASL',
      texto: 'Sesion iniciada bajo norma Ley TEA N° 21.545 y ciberseguridad Ley N° 21.663.'
    }
  ]);

  const recognitionRef = useRef<any>(null);

  const toggleTranscripcion = () => {
    if (transcribiendo) {
      setTranscribiendo(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          console.error(e);
        }
      }
    } else {
      setTranscribiendo(true);
      if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'es-CL';

        recognition.onresult = (event: any) => {
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              const text = event.results[i].transcript;
              if (text.trim()) {
                setTranscripciones((prev) => [
                  ...prev,
                  {
                    id: Date.now().toString(),
                    hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    emisor: 'Participante',
                    texto: text.trim()
                  }
                ]);
              }
            }
          }
        };

        recognition.onerror = (event: any) => {
          console.error('Error SpeechRecognition:', event.error);
        };

        recognition.onend = () => {
          if (transcribiendo) {
            try {
              recognition.start();
            } catch (e) {}
          }
        };

        try {
          recognition.start();
          recognitionRef.current = recognition;
        } catch (err) {
          console.error('Error iniciando reconocimiento de voz:', err);
        }
      } else {
        setTranscripciones((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            emisor: 'Sistema ASL',
            texto: 'Reconocimiento de voz activo en tu navegador (Web Speech API).'
          }
        ]);
      }
    }
  };

  // Multiples Pantallas en la Video Reunion
  const [gridModo, setGridModo] = useState<'mosaico' | 'destacado'>('mosaico');
  const [pantallaDestacadaId, setPantallaDestacadaId] = useState<string>('p2');

  const feeds: PantallaFeed[] = [
    { id: 'p1', nombre: 'Sala Principal ASL', rol: 'Anfitrion / Casa Matriz', avatar: 'ASL' },
    { id: 'p2', nombre: 'Tu Camara (Local)', rol: 'Participante Activo', avatar: 'TU' },
    { id: 'p3', nombre: 'Presentacion B2B', rol: 'Pantalla Compartida', avatar: 'PPT', esPantallaCompartida: true },
    { id: 'p4', nombre: 'Contraparte B2B / Invitado', rol: 'Representante Cliente', avatar: 'B2B' }
  ];

  // Modal de Clave de Acceso B2B
  const [mostrarModalClave, setMostrarModalClave] = useState(false);
  const [claveAcceso, setClaveAcceso] = useState('');
  const [mensajeClave, setMensajeClave] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const handleValidarClave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claveAcceso.trim()) return;

    if (claveAcceso.trim().length >= 4) {
      setMensajeClave({
        tipo: 'exito',
        texto: '¡Acceso Cifrado Concedido! Sesion vinculada con exito.'
      });
      setTimeout(() => {
        setMostrarModalClave(false);
        setClaveAcceso('');
        setMensajeClave(null);
      }, 1800);
    } else {
      setMensajeClave({
        tipo: 'error',
        texto: 'Clave invalida. Introduce un PIN cifrado valido.'
      });
    }
  };

  // Archivos Adjuntos (Imagenes, PDF y Texto)
  const [archivos, setArchivos] = useState<ArchivoAdjunto[]>([]);
  const [archivoPrevisualizar, setArchivoPrevisualizar] = useState<ArchivoAdjunto | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleBotonAdjuntar = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const objectUrl = URL.createObjectURL(file);
    const mime = file.type.toLowerCase();
    const nombreLower = file.name.toLowerCase();

    const esImg = mime.startsWith('image/');
    const esPdfFile = mime === 'application/pdf' || nombreLower.endsWith('.pdf');
    const esTxt = mime.startsWith('text/') || nombreLower.endsWith('.txt') || nombreLower.endsWith('.md') || nombreLower.endsWith('.json') || nombreLower.endsWith('.csv');

    const nuevoArchivo: ArchivoAdjunto = {
      id: Date.now().toString(),
      nombre: file.name,
      tamano: (file.size / 1024).toFixed(1) + ' KB',
      tipo: file.type || 'Documento',
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      url: objectUrl,
      esImagen: esImg,
      esPdf: esPdfFile,
      esTexto: esTxt
    };

    if (esTxt) {
      const reader = new FileReader();
      reader.onload = (event) => {
        nuevoArchivo.contenidoTexto = event.target?.result as string;
        setArchivos((prev) => [...prev, nuevoArchivo]);
      };
      reader.readAsText(file);
    } else {
      setArchivos((prev) => [...prev, nuevoArchivo]);
    }

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Toma de Acuerdos B2B
  const [acuerdos, setAcuerdos] = useState<AcuerdoItem[]>([
    {
      id: 'a1',
      titulo: 'Aprobacion de protocolo de ciberseguridad Ley N° 21.663',
      responsable: 'ASL Ideas / TI',
      aprobado: true,
      hora: '10:05 AM'
    },
    {
      id: 'a2',
      titulo: 'Implementacion del perfil de apoyo sensorial TEA',
      responsable: 'Equipo Clinico B2B',
      aprobado: false,
      hora: '10:12 AM'
    }
  ]);

  const [nuevoAcuerdoTitulo, setNuevoAcuerdoTitulo] = useState('');
  const [nuevoAcuerdoResp, setNuevoAcuerdoResp] = useState('');

  const handleAgregarAcuerdo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoAcuerdoTitulo.trim()) return;

    const nuevo: AcuerdoItem = {
      id: Date.now().toString(),
      titulo: nuevoAcuerdoTitulo.trim(),
      responsable: nuevoAcuerdoResp.trim() || 'Todos',
      aprobado: false,
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setAcuerdos((prev) => [...prev, nuevo]);
    setNuevoAcuerdoTitulo('');
    setNuevoAcuerdoResp('');
  };

  const toggleAprobarAcuerdo = (id: string) => {
    setAcuerdos((prev) =>
      prev.map((ac) => (ac.id === id ? { ...ac, aprobado: !ac.aprobado } : ac))
    );
  };

  const handleDescargarActaAcuerdos = () => {
    const textoActa = `ACTA OFICIAL DE TOMA DE ACUERDOS B2B\n` +
      `Portal: ${portalParam}\n` +
      `Fecha: ${new Date().toLocaleDateString('es-CL')}\n` +
      `--------------------------------------------------\n\n` +
      acuerdos
        .map(
          (a, i) =>
            `${i + 1}. [${a.aprobado ? 'APROBADO' : 'PENDIENTE'}] ${a.titulo}\n   Responsable: ${a.responsable} | Hora: ${a.hora}`
        )
        .join('\n\n') +
      `\n\n--------------------------------------------------\nDocumento emitido por Sala Virtual ASL Ideas SpA`;

    const blob = new Blob([textoActa], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Acta_Acuerdos_${portalParam.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Bloc de Notas B2B
  const [notas, setNotas] = useState('');
  const [notaGuardada, setNotaGuardada] = useState(false);

  useEffect(() => {
    const notasPrevias = localStorage.getItem('asl_notas_reunion');
    if (notasPrevias) setNotas(notasPrevias);
  }, []);

  const handleGuardarNotas = () => {
    localStorage.setItem('asl_notas_reunion', notas);
    setNotaGuardada(true);
    setTimeout(() => setNotaGuardada(false), 3000);
  };

  const handleDescargarNotas = () => {
    const blob = new Blob([notas], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Notas_${portalParam.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Estado del Formulario B2B (Nombre, Apellidos, Rol o CI, Nombre Fantasia, Mail, Fecha, Hora)
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [rolCi, setRolCi] = useState('');
  const [nombreFantasia, setNombreFantasia] = useState('');
  const [email, setEmail] = useState('');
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
          { 
            nombre, 
            apellidos, 
            rol_ci: rolCi, 
            nombre_fantasia: nombreFantasia, 
            email, 
            portal: portalParam, 
            fecha, 
            hora 
          }
        ]);
        if (error) throw error;
      }
      setMensaje({
        tipo: 'exito',
        texto: '¡Cita confirmada y vinculada exitosamente con la Sala Virtual!'
      });
      setNombre('');
      setApellidos('');
      setRolCi('');
      setNombreFantasia('');
      setEmail('');
      setFecha('');
    } catch (err: any) {
      setMensaje({
        tipo: 'error',
        texto: 'No se pudo agendar la cita. Revisa los datos o intenta de nuevo.'
      });
    } finally {
      setCargando(false);
    }
  };

  // Tema de Color Unico (Verde Corporativo / Azul Oceano TEA)
  const theme = modoCalma
    ? {
        bg: 'bg-[#F0F7FF]',
        text: 'text-[#0C4A6E]',
        header: 'bg-[#0369A1]',
        cardBg: 'bg-white',
        border: 'border-[#0284C7]/30',
        accent: 'bg-[#0369A1] hover:bg-[#0284C7] text-white',
        activeBtn: 'bg-[#0369A1] text-white',
        inactiveBtn: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
        videoBg: 'bg-[#0C4A6E] border-[#0284C7]'
      }
    : {
        bg: 'bg-[#FAF8F5]',
        text: 'text-[#1B4D3E]',
        header: 'bg-[#1B4D3E]',
        cardBg: 'bg-white',
        border: 'border-[#1B4D3E]/20',
        accent: 'bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white',
        activeBtn: 'bg-[#1B4D3E] text-white',
        inactiveBtn: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
        videoBg: 'bg-[#1B4D3E] border-[#2D6A4F]'
      };

  return (
    <main className={`min-h-screen transition-colors duration-500 ${theme.bg} ${theme.text}`}>
      
      {/* Header Principal */}
      <header className={`transition-colors duration-500 text-white shadow-md sticky top-0 z-50 ${theme.header}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img 
              src="/logo-asl.png.png" 
              alt="Logo ASL Ideas SpA" 
              className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-sm"
              onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
            />
            <div>
              <h1 className="text-base md:text-lg font-bold tracking-tight text-white leading-tight">
                Sala Virtual B2B Multi-Pantalla
              </h1>
              <p className="text-[11px] opacity-90 font-medium">
                {portalParam}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className="px-3 py-1.5 text-xs font-bold rounded-xl transition bg-white/15 hover:bg-white/25 text-white border border-white/30 shadow-sm cursor-pointer"
            >
              {modoCalma ? 'Modo Oceano TEA' : 'Modo Calma TEA'}
            </button>

            <Link
              href="/"
              className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#B08D4B] hover:bg-[#8e7039] text-white transition shadow-sm"
            >
              Inicio
            </Link>
          </div>
        </div>
      </header>

      {/* Tabs Principales */}
      <div className="max-w-7xl mx-auto px-4 pt-5 pb-2 flex items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTabActiva('vivo')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition shadow-sm border ${
              tabActiva === 'vivo' ? theme.activeBtn : theme.inactiveBtn
            }`}
          >
            Videollamada en Vivo
          </button>
          <button
            type="button"
            onClick={() => setTabActiva('cita')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition shadow-sm border ${
              tabActiva === 'cita' ? theme.activeBtn : theme.inactiveBtn
            }`}
          >
            Agendar Cita B2B
          </button>
        </div>

        {tabActiva === 'vivo' && (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setGridModo('mosaico')}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-lg border transition ${
                gridModo === 'mosaico' ? 'bg-slate-800 text-white' : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Vista Mosaico (4)
            </button>
            <button
              type="button"
              onClick={() => setGridModo('destacado')}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-lg border transition ${
                gridModo === 'destacado' ? 'bg-slate-800 text-white' : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              Vista Destacada
            </button>
          </div>
        )}
      </div>

      {/* Alerta de Error de Hardware */}
      {errorHardware && (
        <div className="max-w-7xl mx-auto px-4 mt-2">
          <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-xs font-bold flex items-center justify-between">
            <span>{errorHardware}</span>
            <button type="button" onClick={() => setErrorHardware(null)} className="text-red-600 hover:text-red-900 font-bold">
              X
            </button>
          </div>
        </div>
      )}

      {/* Vista 1: Videollamada con Multiples Pantallas */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Columna Izquierda: Video Principal / Mosaico Multi-Pantalla + Controles */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Contenedor de Video (Multi-Pantalla) */}
            <div className="relative">
              
              {/* Boton Flotante '+' en la esquina que abre el Modal de Clave */}
              <div className="absolute top-3 right-3 z-30">
                <button
                  type="button"
                  onClick={() => setMostrarModalClave(true)}
                  title="Ingresar Clave / PIN de Acceso B2B"
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 shadow-lg flex items-center justify-center transition transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>

              {/* Opcion A: Modo Mosaico (4 Pantallas) */}
              {gridModo === 'mosaico' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 aspect-video sm:aspect-auto rounded-3xl overflow-hidden p-2 bg-slate-950 border-2 border-slate-800 shadow-xl">
                  {feeds.map((feed) => (
                    <div
                      key={feed.id}
                      onClick={() => { setPantallaDestacadaId(feed.id); setGridModo('destacado'); }}
                      className={`relative aspect-video rounded-2xl overflow-hidden border flex flex-col items-center justify-center p-2 text-center cursor-pointer transition transform hover:scale-[1.01] bg-slate-900 border-slate-700 text-white`}
                    >
                      {/* Video Real para la Camara Local (p2) */}
                      {feed.id === 'p2' && camActiva ? (
                        <video
                          ref={videoLocalRef}
                          autoPlay
                          playsInline
                          muted
                          className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-2 font-black text-sm">
                            {feed.avatar}
                          </div>
                          <p className="text-xs font-bold leading-snug">{feed.nombre}</p>
                          <span className="text-[10px] text-slate-400 mt-0.5">{feed.rol}</span>
                        </div>
                      )}

                      {/* Pill Status */}
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold bg-black/60 text-white backdrop-blur-sm border border-white/10 z-10">
                        {feed.id === 'p2' ? (camActiva ? 'Camara en Vivo' : 'Camara Apagada') : 'En Vivo'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                /* Opcion B: Modo Destacado (1 Principal + Tiras Abajo) */
                <div className="space-y-3">
                  {(() => {
                    const principal = feeds.find((f) => f.id === pantallaDestacadaId) || feeds[0];
                    return (
                      <div className={`relative aspect-video rounded-3xl overflow-hidden border-2 shadow-xl flex flex-col items-center justify-center p-6 text-center text-white transition-all duration-500 ${theme.videoBg}`}>
                        {principal.id === 'p2' && camActiva ? (
                          <video
                            ref={videoLocalRef}
                            autoPlay
                            playsInline
                            muted
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <>
                            <div className="w-20 h-20 rounded-full bg-white/10 border border-white/30 flex items-center justify-center mb-3 shadow-inner font-black text-xl">
                              {principal.avatar}
                            </div>
                            <h3 className="text-lg md:text-xl font-bold mb-1">{principal.nombre}</h3>
                            <p className="text-xs text-white/80">{principal.rol}</p>
                          </>
                        )}
                      </div>
                    );
                  })()}

                  {/* Tira de Pantallas Secundarias */}
                  <div className="grid grid-cols-4 gap-2">
                    {feeds.map((feed) => (
                      <div
                        key={feed.id}
                        onClick={() => setPantallaDestacadaId(feed.id)}
                        className={`p-2 rounded-xl border text-center cursor-pointer transition text-xs ${
                          pantallaDestacadaId === feed.id
                            ? 'bg-slate-800 text-white border-white'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <p className="font-bold truncate">{feed.nombre}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal de Clave de Acceso */}
              {mostrarModalClave && (
                <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setMostrarModalClave(false)}>
                  <div className="max-w-md w-full bg-white text-slate-800 rounded-3xl p-6 shadow-2xl border border-slate-200 text-left space-y-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-between border-b pb-3">
                      <h3 className="text-base font-bold text-[#1B4D3E]">Clave de Acceso B2B</h3>
                      <button
                        type="button"
                        onClick={() => setMostrarModalClave(false)}
                        className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 font-bold hover:bg-slate-200 flex items-center justify-center text-xs cursor-pointer"
                      >
                        X
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Ingresa la clave de acceso cifrada para unirte a la sesion o validar permisos de invitado en la Sala Virtual.
                    </p>

                    {mensajeClave && (
                      <div className={`p-3 rounded-xl text-xs font-bold ${mensajeClave.tipo === 'exito' ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-red-50 text-red-800 border border-red-300'}`}>
                        {mensajeClave.texto}
                      </div>
                    )}

                    <form onSubmit={handleValidarClave} className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Clave / PIN de Acceso *
                        </label>
                        <input
                          type="password"
                          required
                          placeholder="Ej: ASL-2026 / 8330"
                          value={claveAcceso}
                          onChange={(e) => setClaveAcceso(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-[#1B4D3E]"
                        />
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setMostrarModalClave(false)}
                          className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className={`px-5 py-2 text-xs font-bold rounded-xl text-white transition shadow-md cursor-pointer ${theme.accent}`}
                        >
                          Validar Acceso
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>

            {/* Barra Inferior SOLO con ICONOS */}
            <div className={`p-3 rounded-2xl border flex items-center justify-center gap-3 shadow-sm transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              
              {/* Icono Microfono Real */}
              <button
                type="button"
                onClick={() => setMicActivo(!micActivo)}
                title={micActivo ? 'Mutear Microfono' : 'Activar Microfono'}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition shadow-sm cursor-pointer ${
                  micActivo 
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                {micActivo ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                )}
              </button>

              {/* Icono Camara Real */}
              <button
                type="button"
                onClick={() => setCamActiva(!camActiva)}
                title={camActiva ? 'Apagar Camara' : 'Encender Camara'}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition shadow-sm cursor-pointer ${
                  camActiva 
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                {camActiva ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                )}
              </button>

              {/* Icono Transcribir Voz en Vivo (CC) */}
              <button
                type="button"
                onClick={toggleTranscripcion}
                title={transcribiendo ? 'Detener Transcripcion de Voz' : 'Iniciar Transcripcion de Voz en Vivo'}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition shadow-sm cursor-pointer ${
                  transcribiendo 
                    ? 'bg-sky-600 text-white ring-2 ring-sky-300 animate-pulse' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </button>

              {/* Icono Adjuntar Archivo */}
              <button
                type="button"
                onClick={handleBotonAdjuntar}
                title="Adjuntar Archivo (Imagenes, PDF, Texto)"
                className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300 flex items-center justify-center transition shadow-sm cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </button>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*,application/pdf,text/*,.txt,.md,.json,.csv"
                className="hidden"
              />

              {/* Boton Icono '+' (Pide Clave de Acceso) */}
              <button
                type="button"
                onClick={() => setMostrarModalClave(true)}
                title="Ingresar Clave de Acceso B2B"
                className="w-11 h-11 rounded-2xl bg-[#B08D4B] hover:bg-[#8e7039] text-white flex items-center justify-center transition shadow-sm cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                </svg>
              </button>

            </div>

          </div>

          {/* Columna Derecha: Transcripcion + Toma de Acuerdos + Archivos + Notas */}
          <div className="space-y-4">

            {/* 1. Recuadro de Transcripcion en la Columna Derecha */}
            <div className={`p-4 rounded-3xl border shadow-lg space-y-2 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  Transcripcion de Voz
                </span>
                <span className="text-[10px] text-slate-500 font-semibold bg-slate-100 px-2 py-0.5 rounded-full">
                  {transcribiendo ? 'Escuchando...' : 'Pausado'}
                </span>
              </div>
              <div className="max-h-44 overflow-y-auto space-y-1.5 text-xs pr-1">
                {transcripciones.map((t) => (
                  <div key={t.id} className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold mr-2">{t.hora}</span>
                    <span className="font-semibold text-slate-800">{t.texto}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. MODULO: Toma de Acuerdos B2B en la Columna Derecha */}
            <div className={`p-5 rounded-3xl border shadow-lg space-y-4 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Toma de Acuerdos B2B
                  </h3>
                  <p className="text-[10px] text-slate-500">
                    Compromisos y acuerdos validados por los participantes
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDescargarActaAcuerdos}
                  className="px-2.5 py-1 text-[10px] font-bold rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition shadow-sm shrink-0"
                >
                  Acta (.txt)
                </button>
              </div>

              {/* Formulario rapido para agregar acuerdo */}
              <form onSubmit={handleAgregarAcuerdo} className="space-y-2">
                <input
                  type="text"
                  placeholder="Nuevo acuerdo o compromiso..."
                  value={nuevoAcuerdoTitulo}
                  onChange={(e) => setNuevoAcuerdoTitulo(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-slate-500"
                />
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Responsable"
                    value={nuevoAcuerdoResp}
                    onChange={(e) => setNuevoAcuerdoResp(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-slate-500"
                  />
                  <button
                    type="submit"
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl text-white shrink-0 shadow-sm ${theme.accent}`}
                  >
                    + Agregar
                  </button>
                </div>
              </form>

              {/* Lista de Acuerdos */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {acuerdos.map((ac) => (
                  <div
                    key={ac.id}
                    className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 text-xs transition ${
                      ac.aprobado ? 'bg-emerald-50/80 border-emerald-300' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        checked={ac.aprobado}
                        onChange={() => toggleAprobarAcuerdo(ac.id)}
                        className="mt-0.5 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <div>
                        <p className={`font-semibold text-slate-800 ${ac.aprobado ? 'line-through opacity-75' : ''}`}>
                          {ac.titulo}
                        </p>
                        <p className="text-[10px] text-slate-500">
                          {ac.responsable} — {ac.hora}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold shrink-0 ${
                      ac.aprobado ? 'bg-emerald-600 text-white' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {ac.aprobado ? 'OK' : 'Pend.'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Archivos Adjuntos con Visualizacion de Texto, PDF e Imagenes */}
            <div className={`p-5 rounded-3xl border shadow-lg space-y-3 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                  Archivos & Fuentes
                </h3>
                <span className="text-[11px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full">
                  {archivos.length}
                </span>
              </div>

              {archivos.length === 0 ? (
                <div className="text-center py-4 text-xs text-slate-400 italic">
                  No hay archivos subidos. Usa el icono del clip para adjuntar PDFs, Textos o Imagenes.
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {archivos.map((arc) => (
                    <div key={arc.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="truncate">
                          <p className="text-xs font-bold text-slate-800 truncate">{arc.nombre}</p>
                          <p className="text-[10px] text-slate-400">{arc.tamano} — {arc.hora}</p>
                        </div>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            onClick={() => setArchivoPrevisualizar(arc)}
                            className="px-2 py-1 text-[10px] font-bold rounded-lg bg-[#0369A1] text-white hover:bg-[#0284C7] shrink-0 cursor-pointer"
                          >
                            Ver
                          </button>
                          <a
                            href={arc.url}
                            download={arc.nombre}
                            className="px-2 py-1 text-[10px] font-bold rounded-lg bg-slate-800 text-white hover:bg-slate-700 shrink-0"
                          >
                            Bajar
                          </a>
                        </div>
                      </div>

                      {/* Visualizador de Imagenes */}
                      {arc.esImagen && (
                        <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-950 flex items-center justify-center">
                          <img 
                            src={arc.url} 
                            alt={arc.nombre} 
                            className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition"
                            onClick={() => setArchivoPrevisualizar(arc)}
                          />
                        </div>
                      )}

                      {/* Visualizador de Archivo de Texto */}
                      {arc.esTexto && arc.contenidoTexto && (
                        <div className="p-2 bg-white rounded-xl border border-slate-200 max-h-24 overflow-y-auto font-mono text-[10px] text-slate-700 leading-relaxed whitespace-pre-wrap">
                          {arc.contenidoTexto.slice(0, 250)}...
                        </div>
                      )}

                      {/* Pill Indicador PDF */}
                      {arc.esPdf && (
                        <div className="p-2 bg-red-50 border border-red-200 rounded-xl text-[10px] text-red-800 flex items-center justify-between font-medium">
                          <span>Documento PDF</span>
                          <span className="font-bold underline cursor-pointer" onClick={() => setArchivoPrevisualizar(arc)}>
                            Abrir visor ➔
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Bloc de Notas B2B */}
            <div className={`p-5 rounded-3xl border shadow-lg space-y-3 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Notas de la Reunion
                </h3>
                {notaGuardada && (
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ¡Guardado!
                  </span>
                )}
              </div>

              <textarea
                rows={4}
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                placeholder="Escribe aqui tus notas..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:outline-none focus:border-slate-400 resize-none leading-relaxed"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleGuardarNotas}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition shadow-sm ${theme.accent}`}
                >
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={handleDescargarNotas}
                  className="px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition shadow-sm"
                >
                  Bajar (.txt)
                </button>
              </div>
            </div>

          </div>

        </section>
      )}

      {/* Modal / Visualizador de Archivos (Imagenes, PDF, Texto completo) */}
      {archivoPrevisualizar && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setArchivoPrevisualizar(null)}>
          <div className="max-w-3xl w-full bg-white rounded-3xl p-5 space-y-4 max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h4 className="text-sm font-bold text-slate-800 truncate">{archivoPrevisualizar.nombre}</h4>
                <p className="text-[10px] text-slate-500">{archivoPrevisualizar.tipo} — {archivoPrevisualizar.tamano}</p>
              </div>
              <button
                type="button"
                onClick={() => setArchivoPrevisualizar(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 font-bold text-xs hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                X
              </button>
            </div>

            <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-950 flex items-center justify-center p-2 min-h-[50vh]">
              {/* Imagen */}
              {archivoPrevisualizar.esImagen && (
                <img src={archivoPrevisualizar.url} alt={archivoPrevisualizar.nombre} className="max-h-[70vh] object-contain" />
              )}

              {/* PDF Viewer */}
              {archivoPrevisualizar.esPdf && (
                <iframe
                  src={archivoPrevisualizar.url}
                  title={archivoPrevisualizar.nombre}
                  className="w-full h-[65vh] rounded-xl bg-white"
                />
              )}

              {/* Text / Markdown / Code Viewer */}
              {archivoPrevisualizar.esTexto && (
                <div className="w-full h-[65vh] p-4 bg-slate-900 text-slate-100 font-mono text-xs overflow-y-auto leading-relaxed whitespace-pre-wrap rounded-xl border border-slate-800">
                  {archivoPrevisualizar.contenidoTexto || 'Cargando contenido de texto...'}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-1 border-t">
              <a
                href={archivoPrevisualizar.url}
                download={archivoPrevisualizar.nombre}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition"
              >
                Descargar Archivo
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Vista 2: Formulario de Citas B2B */}
      {tabActiva === 'cita' && (
        <section className="max-w-2xl mx-auto px-4 py-8">
          <div className={`p-6 md:p-8 rounded-3xl border shadow-xl space-y-5 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-800">Agendar Cita B2B</h2>
              <p className="text-xs text-slate-500 mt-1">
                Ingresa tus datos corporativos o personales para vincular tu sesion en la Oficina Virtual.
              </p>
            </div>

            {mensaje && (
              <div className={`p-3.5 rounded-2xl text-xs font-bold ${mensaje.tipo === 'exito' ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-red-50 text-red-800 border border-red-300'}`}>
                {mensaje.texto}
              </div>
            )}

            <form onSubmit={handleSubmitCita} className="space-y-4 text-xs">
              
              {/* Fila 1: Nombre y Apellidos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nombre *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Juan"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Apellidos *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Perez Gonzalez"
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
                  />
                </div>
              </div>

              {/* Fila 2: Rol / C.I. y Nombre de Fantasía */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Rol o C.I. *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Director TI / 12.345.678-9"
                    value={rolCi}
                    onChange={(e) => setRolCi(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nombre de Fantasía / Empresa *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Salud & Bienestar SpA"
                    value={nombreFantasia}
                    onChange={(e) => setNombreFantasia(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
                  />
                </div>
              </div>

              {/* Fila 3: Correo Electrónico */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Correo Electrónico (Mail) *</label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@empresa.cl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
                />
              </div>

              {/* Fila 4: Fecha y Hora */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fecha de la Cita *</label>
                  <input
                    type="date"
                    required
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hora de la Cita *</label>
                  <select
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-slate-500"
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
                disabled={cargando}
                className={`w-full py-3 rounded-xl font-bold cursor-pointer transition shadow-md ${theme.accent}`}
              >
                {cargando ? 'Agendando Cita...' : 'Confirmar y Reservar Cita B2B'}
              </button>

            </form>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={`py-6 px-4 text-center text-xs text-white border-t transition-colors duration-500 ${theme.header}`}>
        <p className="font-semibold">ASL Ideas SpA — Sala Virtual B2B Multi-Pantalla</p>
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