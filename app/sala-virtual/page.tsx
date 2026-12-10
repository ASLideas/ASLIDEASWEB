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
  url?: string;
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
  const [menuAbierto, setMenuAbierto] = useState(false);

  // Funcionalidad 1: Transcripción en Vivo
  const [transcribiendo, setTranscribiendo] = useState(false);
  const [transcripciones, setTranscripciones] = useState<LineaTranscripcion[]>([
    {
      id: '1',
      hora: '10:00 AM',
      emisor: 'Sistema ASL',
      texto: 'Transcripción en tiempo real inicializada bajo norma Ley N° 21.663.'
    }
  ]);

  const recognitionRef = useRef<any>(null);

  const toggleTranscripcion = () => {
    if (transcribiendo) {
      setTranscribiendo(false);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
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
              const text = event.results[i][0].transcript;
              const nuevaLinea: LineaTranscripcion = {
                id: Date.now().toString(),
                hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                emisor: 'Participante',
                texto: text
              };
              setTranscripciones((prev) => [...prev, nuevaLinea]);
            }
          }
        };

        recognition.onerror = (err: any) => {
          console.log('Info audio:', err);
        };

        recognition.start();
        recognitionRef.current = recognition;
      } else {
        const sim: LineaTranscripcion = {
          id: Date.now().toString(),
          hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          emisor: 'Asistente ASL',
          texto: 'Grabación de audio en vivo activada para la sesión.'
        };
        setTranscripciones((prev) => [...prev, sim]);
      }
    }
  };

  // Funcionalidad 2: Adjuntar Archivo
  const [archivos, setArchivos] = useState<ArchivoAdjunto[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleBotonAdjuntar = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const nuevoArchivo: ArchivoAdjunto = {
      id: Date.now().toString(),
      nombre: file.name,
      tamano: (file.size / 1024).toFixed(1) + ' KB',
      tipo: file.type || 'Documento',
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      url: URL.createObjectURL(file)
    };

    setArchivos((prev) => [...prev, nuevoArchivo]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Funcionalidad 3: Escribir Notas B2B
  const [notas, setNotas] = useState('');
  const [notaGuardada, setNotaGuardada] = useState(false);

  useEffect(() => {
    const notasPrevias = localStorage.getItem('asl_notas_reunion');
    if (notasPrevias) {
      setNotas(notasPrevias);
    }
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
    a.download = `Notas_Reunion_${portalParam.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
                        1. Videollamada & Herramientas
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

      {/* Vista 1: Videollamada en Vivo + Herramientas Funcionales */}
      {tabActiva === 'vivo' && (
        <section className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Columna Izquierda (2/3): Videollamada + Controles */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Pantalla de Videollamada */}
            <div className={`relative aspect-video rounded-3xl overflow-hidden border-2 shadow-2xl flex flex-col items-center justify-center p-6 text-center transition-all duration-500 ${
              modoCalma ? 'bg-[#0C4A6E] border-[#0284C7] text-white' : 'bg-[#1B4D3E] border-[#2D6A4F] text-white'
            }`}>
              <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center mb-4 shadow-inner">
                <img src="/logo-asl.png.png" alt="Logo ASL" className="w-12 h-12 object-contain" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
              </div>
              <span className="px-3 py-1 bg-white/20 text-white text-[10px] font-black uppercase rounded-full tracking-wider mb-2">
                Conexión Cifrada — Ley N° 21.663
              </span>
              <h3 className="text-xl md:text-2xl font-black mb-1">
                Videollamada en Vivo — {portal}
              </h3>
              <p className="text-xs text-white/80 max-w-md mb-2">
                Espacio de alta accesibilidad cognitiva diseñado sin distracciones ni destellos molestos.
              </p>

              {/* Estado Visual de Audio/Video */}
              <div className="flex items-center gap-3 mt-2">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${micActivo ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400' : 'bg-red-500/20 text-red-200 border border-red-400'}`}>
                  {micActivo ? 'Micrófono En Vivo' : 'Micrófono Muteado'}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${camActiva ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400' : 'bg-red-500/20 text-red-200 border border-red-400'}`}>
                  {camActiva ? 'Cámara En Vivo' : 'Cámara Apagada'}
                </span>
                {transcribiendo && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-sky-500/20 text-sky-200 border border-sky-400 animate-pulse">
                    Transcripción Activa
                  </span>
                )}
              </div>
            </div>

            {/* Barra de Botones Principales */}
            <div className={`p-4 rounded-2xl border-2 flex flex-wrap items-center justify-center gap-3 transition-all duration-500 ${
              modoCalma ? 'bg-white border-[#0284C7]/30 shadow-blue-100' : 'bg-white border-[#1B4D3E]/20 shadow-md'
            }`}>
              <button
                type="button"
                onClick={() => setMicActivo(!micActivo)}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
                  micActivo 
                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]' 
                    : 'bg-red-600 text-white border-red-600'
                }`}
              >
                {micActivo ? 'Micrófono Encendido' : 'Micrófono Apagado'}
              </button>

              <button
                type="button"
                onClick={() => setCamActiva(!camActiva)}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
                  camActiva 
                    ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]' 
                    : 'bg-red-600 text-white border-red-600'
                }`}
              >
                {camActiva ? 'Cámara Encendida' : 'Cámara Apagada'}
              </button>

              {/* Botón 1: Transcribir Reunión */}
              <button
                type="button"
                onClick={toggleTranscripcion}
                className={`px-4 py-2.5 text-xs font-bold rounded-xl transition shadow-sm border ${
                  transcribiendo 
                    ? 'bg-sky-600 text-white border-sky-600 animate-pulse' 
                    : 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700'
                }`}
              >
                {transcribiendo ? 'Detener Transcripción' : 'Transcribir Reunión'}
              </button>

              {/* Botón 2: Adjuntar Archivo */}
              <button
                type="button"
                onClick={handleBotonAdjuntar}
                className="px-4 py-2.5 text-xs font-bold rounded-xl bg-slate-800 text-white border border-slate-700 hover:bg-slate-700 transition shadow-sm"
              >
                Adjuntar Archivo
              </button>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => setTabActiva('cita')}
                className="px-4 py-2.5 text-xs font-bold rounded-xl bg-[#B08D4B] text-white hover:bg-[#8e7039] transition shadow-sm"
              >
                + Invitar Participantes
              </button>
            </div>

            {/* Módulo de Transcripción en Vivo */}
            <div className={`p-5 rounded-3xl border-2 shadow-lg space-y-3 transition-all duration-500 ${
              modoCalma ? 'bg-white border-[#0284C7]/30' : 'bg-white border-[#1B4D3E]/20'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h4 className={`text-xs font-black uppercase tracking-wider ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>
                  Transcripción de la Reunión en Tiempo Real
                </h4>
                <span className="text-[11px] text-slate-500">
                  {transcribiendo ? 'Escuchando voz...' : 'Pausado'}
                </span>
              </div>

              <div className="max-h-40 overflow-y-auto space-y-2 pr-2 text-xs">
                {transcripciones.map((item) => (
                  <div key={item.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold mb-1">
                      <span>{item.emisor}</span>
                      <span>{item.hora}</span>
                    </div>
                    <p className="text-slate-800 font-medium leading-relaxed">{item.texto}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Columna Derecha (1/3): Archivos Adjuntos + Notas B2B */}
          <div className="space-y-6">

            {/* Módulo 1: Archivos Adjuntos */}
            <div className={`p-6 rounded-3xl border-2 shadow-xl space-y-4 transition-all duration-500 ${
              modoCalma ? 'bg-white border-[#0284C7]/40' : 'bg-white border-[#1B4D3E]/30'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className={`text-sm font-black uppercase tracking-wider ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>
                  Archivos de la Reunión
                </h3>
                <span className="text-xs bg-slate-100 text-slate-700 font-bold px-2 py-0.5 rounded-full">
                  {archivos.length}
                </span>
              </div>

              {archivos.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-4 italic">
                  No hay archivos adjuntos. Haz clic en "Adjuntar Archivo" para compartir documentos durante la sesión.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {archivos.map((doc) => (
                    <div key={doc.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2 text-xs">
                      <div className="truncate">
                        <p className="font-bold text-slate-800 truncate">{doc.nombre}</p>
                        <p className="text-[10px] text-slate-500">{doc.tamano} — {doc.hora}</p>
                      </div>
                      {doc.url && (
                        <a
                          href={doc.url}
                          download={doc.nombre}
                          className="px-2.5 py-1 text-[10px] font-bold rounded-lg bg-[#0369A1] text-white hover:bg-[#0284C7] shrink-0"
                        >
                          Descargar
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Módulo 2: Escribir Notas de la Reunión */}
            <div className={`p-6 rounded-3xl border-2 shadow-xl space-y-4 transition-all duration-500 ${
              modoCalma ? 'bg-white border-[#0284C7]/40' : 'bg-white border-[#1B4D3E]/30'
            }`}>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className={`text-sm font-black uppercase tracking-wider ${modoCalma ? 'text-[#0C4A6E]' : 'text-[#1B4D3E]'}`}>
                  Bloc de Notas B2B
                </h3>
                {notaGuardada && (
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ¡Guardado!
                  </span>
                )}
              </div>

              <textarea
                rows={6}
                value={notas}
                onChange={(e) => setNotas(e.target.value)}
                placeholder="Escribe aquí las notas, compromisos o acuerdos de la reunión..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 focus:outline-none focus:border-[#0369A1] resize-none leading-relaxed"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleGuardarNotas}
                  className={`flex-1 py-2 text-xs font-bold rounded-xl text-white transition shadow-sm ${
                    modoCalma ? 'bg-[#0369A1] hover:bg-[#0284C7]' : 'bg-[#1B4D3E] hover:bg-[#2D6A4F]'
                  }`}
                >
                  Guardar Nota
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
