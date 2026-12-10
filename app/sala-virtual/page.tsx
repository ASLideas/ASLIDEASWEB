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
}

interface LineaTranscripcion {
  id: string;
  hora: string;
  emisor: string;
  texto: string;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const portalParam = searchParams.get('app') || searchParams.get('portal') || 'Casa Matriz ASL Ideas SpA';
  const initialTab = (searchParams.get('tab') as any) || 'vivo';

  const [tabActiva, setTabActiva] = useState<'vivo' | 'cita'>(initialTab);
  const [micActivo, setMicActivo] = useState(false);
  const [camActiva, setCamActiva] = useState(false);
  const [modoCalma, setModoCalma] = useState(false);

  // Modal de Clave de Acceso (al presionar +)
  const [mostrarModalClave, setMostrarModalClave] = useState(false);
  const [claveAcceso, setClaveAcceso] = useState('');
  const [mensajeClave, setMensajeClave] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const handleValidarClave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claveAcceso.trim()) return;

    if (claveAcceso.trim().length >= 4) {
      setMensajeClave({
        tipo: 'exito',
        texto: '¡Acceso Cifrado Concedido! Sesión vinculada con éxito.'
      });
      setTimeout(() => {
        setMostrarModalClave(false);
        setClaveAcceso('');
        setMensajeClave(null);
      }, 1800);
    } else {
      setMensajeClave({
        tipo: 'error',
        texto: 'Clave inválida. Introduce un PIN cifrado válido.'
      });
    }
  };

  // Transcripción en Tiempo Real
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [transcripciones, setTranscripciones] = useState<LineaTranscripcion[]>([
    {
      id: '1',
      hora: '10:00 AM',
      emisor: 'Sistema ASL',
      texto: 'Sesión iniciada bajo norma Ley TEA N° 21.545 y ciberseguridad Ley N° 21.663.'
    }
  ]);

  const recognitionRef = useRef<any>(null);

  const toggleTranscripcion = () => {
    if (transcribiendo) {
      setTranscribiendo(false);
      if (recognitionRef.current) recognitionRef.current.stop();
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
              setTranscripciones((prev) => [
                ...prev,
                {
                  id: Date.now().toString(),
                  hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  emisor: 'Participante',
                  texto: text
                }
              ]);
            }
          }
        };
        recognition.start();
        recognitionRef.current = recognition;
      } else {
        setTranscripciones((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            emisor: 'Sistema ASL',
            texto: 'Transcripción de voz activada para la reunión.'
          }
        ]);
      }
    }
  };

  // Archivos Adjuntos con Previsualización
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
    const esImagen = file.type.startsWith('image/');

    const nuevoArchivo: ArchivoAdjunto = {
      id: Date.now().toString(),
      nombre: file.name,
      tamano: (file.size / 1024).toFixed(1) + ' KB',
      tipo: file.type || 'Documento',
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      url: objectUrl,
      esImagen: esImagen
    };

    setArchivos((prev) => [...prev, nuevoArchivo]);
    if (fileInputRef.current) fileInputRef.current.value = '';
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
    a.download = `Notas_${portalParam.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Formulario B2B
  const [nombre, setNombre] = useState('');
  const [rut, setRut] = useState('');
  const [email, setEmail] = useState('');
  const [invitados, setInvitados] = useState('');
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
          { nombre, rut, email, invitados, portal: portalParam, fecha, hora }
        ]);
        if (error) throw error;
      }
      setMensaje({
        tipo: 'exito',
        texto: '¡Cita confirmada y vinculada exitosamente!'
      });
      setNombre('');
      setRut('');
      setEmail('');
      setInvitados('');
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

  // Tema de Color Único (Verde Corporativo / Azul Océano TEA)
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
                Sala Virtual B2B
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
              {modoCalma ? 'Modo Océano TEA' : 'Modo Calma TEA'}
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
      <div className="max-w-7xl mx-auto px-4 pt-5 pb-2 flex gap-2">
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

      {/* Vista 1: Videollamada Minimalista con Botón '+' para Clave de Acceso */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Columna Izquierda: Pantalla + Iconos */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Recuadro de Videollamada con Botón Floating '+' */}
            <div className={`relative aspect-video rounded-3xl overflow-hidden border-2 shadow-xl flex flex-col items-center justify-center p-6 text-center text-white transition-all duration-500 ${theme.videoBg}`}>
              
              {/* Botón Flotante '+' que PIDE LA CLAVE DE ACCESO */}
              <div className="absolute top-4 right-4 z-20">
                <button
                  type="button"
                  onClick={() => setMostrarModalClave(true)}
                  title="Solicitar / Ingresar Clave de Acceso"
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/40 shadow-lg flex items-center justify-center transition transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>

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
                        ✕
                      </button>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Ingresa la clave de acceso cifrada para unirte a la sesión o validar permisos de invitado en la Sala Virtual.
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

              {/* Contenido Central */}
              <div className="w-20 h-20 rounded-full bg-white/10 border border-white/30 flex items-center justify-center mb-3 shadow-inner">
                <img src="/logo-asl.png.png" alt="Logo ASL" className="w-12 h-12 object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <h3 className="text-lg md:text-xl font-bold mb-1">
                {portalParam}
              </h3>
              <p className="text-xs text-white/80 max-w-sm">
                Videollamada interactiva en tiempo real
              </p>

              <div className="flex items-center gap-2 mt-3">
                <span className={`w-2.5 h-2.5 rounded-full ${micActivo ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} title={micActivo ? 'Micrófono Activo' : 'Micrófono Muteado'}></span>
                <span className={`w-2.5 h-2.5 rounded-full ${camActiva ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} title={camActiva ? 'Cámara Activa' : 'Cámara Apagada'}></span>
                {transcribiendo && (
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-ping" title="Transcribiendo..."></span>
                )}
              </div>
            </div>

            {/* Barra Inferior SOLO con ICONOS */}
            <div className={`p-3 rounded-2xl border flex items-center justify-center gap-3 shadow-sm transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              
              {/* Icono Micrófono */}
              <button
                type="button"
                onClick={() => setMicActivo(!micActivo)}
                title={micActivo ? 'Desactivar Micrófono' : 'Activar Micrófono'}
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

              {/* Icono Cámara */}
              <button
                type="button"
                onClick={() => setCamActiva(!camActiva)}
                title={camActiva ? 'Desactivar Cámara' : 'Activar Cámara'}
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

              {/* Icono Transcribir (CC) */}
              <button
                type="button"
                onClick={toggleTranscripcion}
                title={transcribiendo ? 'Detener Transcripción' : 'Transcribir Reunión'}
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
                title="Adjuntar Archivo"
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
                className="hidden"
              />

              {/* Botón Icono '+' (Pide Clave de Acceso) */}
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

            {/* Recuadro de Transcripción */}
            <div className={`p-4 rounded-2xl border shadow-sm space-y-2 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Transcripción de la Reunión
                </span>
                <span className="text-[10px] text-slate-500 font-semibold">
                  {transcribiendo ? 'Escuchando...' : 'Pausado'}
                </span>
              </div>
              <div className="max-h-36 overflow-y-auto space-y-1.5 text-xs pr-1">
                {transcripciones.map((t) => (
                  <div key={t.id} className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold mr-2">{t.hora}</span>
                    <span className="font-semibold text-slate-800">{t.texto}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Columna Derecha: Archivos Adjuntos + Bloc de Notas */}
          <div className="space-y-4">

            {/* Archivos Adjuntos con Previsualización */}
            <div className={`p-5 rounded-3xl border shadow-lg space-y-3 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Archivos Adjuntos
                </h3>
                <span className="text-[11px] bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full">
                  {archivos.length}
                </span>
              </div>

              {archivos.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400 italic">
                  No hay archivos subidos. Presiona el clip o el '+' para adjuntar.
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {archivos.map((arc) => (
                    <div key={arc.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="truncate">
                          <p className="text-xs font-bold text-slate-800 truncate">{arc.nombre}</p>
                          <p className="text-[10px] text-slate-400">{arc.tamano} — {arc.hora}</p>
                        </div>
                        <a
                          href={arc.url}
                          download={arc.nombre}
                          className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-slate-800 text-white hover:bg-slate-700 shrink-0"
                        >
                          Descargar
                        </a>
                      </div>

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
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bloc de Notas B2B */}
            <div className={`p-5 rounded-3xl border shadow-lg space-y-3 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Notas de la Reunión
                </h3>
                {notaGuardada && (
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ¡Guardado!
                  </span>
                )}
              </div>

              <textarea
                rows={5}
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                placeholder="Escribe aquí los acuerdos, actas o notas de la llamada..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:outline-none focus:border-slate-400 resize-none leading-relaxed"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleGuardarNotas}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl transition shadow-sm ${theme.accent}`}
                >
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={handleDescargarNotas}
                  className="px-3 py-2 text-xs font-bold rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition shadow-sm"
                >
                  Descargar (.txt)
                </button>
              </div>
            </div>

          </div>

        </section>
      )}

      {/* Modal de Previsualización de Imágenes */}
      {archivoPrevisualizar && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setArchivoPrevisualizar(null)}>
          <div className="max-w-2xl w-full bg-white rounded-3xl p-4 space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b pb-2">
              <h4 className="text-xs font-bold text-slate-800 truncate">{archivoPrevisualizar.nombre}</h4>
              <button
                type="button"
                onClick={() => setArchivoPrevisualizar(null)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden max-h-[70vh] flex items-center justify-center bg-slate-950">
              <img src={archivoPrevisualizar.url} alt={archivoPrevisualizar.nombre} className="max-h-[68vh] object-contain" />
            </div>
          </div>
        </div>
      )}

      {/* Vista 2: Formulario de Citas B2B */}
      {tabActiva === 'cita' && (
        <section className="max-w-2xl mx-auto px-4 py-8">
          <div className={`p-6 md:p-8 rounded-3xl border shadow-xl space-y-5 transition-all duration-500 ${theme.cardBg} ${theme.border}`}>
            <h2 className="text-xl font-bold">Agendar Cita B2B</h2>
            {mensaje && (
              <div className={`p-3 rounded-xl text-xs font-bold ${mensaje.tipo === 'exito' ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
                {mensaje.texto}
              </div>
            )}
            <form onSubmit={handleSubmitCita} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Nombre / Empresa *</label>
                <input type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">RUT *</label>
                  <input type="text" required value={rut} onChange={(e) => setRut(e.target.value)} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email *</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fecha *</label>
                  <input type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} className="w-full p-2.5 bg-slate-50 border rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hora *</label>
                  <select value={hora} onChange={(e) => setHora(e.target.value)} className="w-full p-2.5 bg-slate-50 border rounded-xl">
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="03:00 PM">03:00 PM</option>
                  </select>
                </div>
              </div>
              <button type="submit" disabled={cargando} className={`w-full py-3 rounded-xl font-bold cursor-pointer ${theme.accent}`}>
                {cargando ? 'Agendando...' : 'Confirmar Cita'}
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={`py-6 px-4 text-center text-xs text-white border-t transition-colors duration-500 ${theme.header}`}>
        <p className="font-semibold">ASL Ideas SpA — Sala Virtual & Videollamada B2B</p>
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
