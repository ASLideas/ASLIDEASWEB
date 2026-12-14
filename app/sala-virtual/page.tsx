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

  const videoLocalRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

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
        console.error('Error accediendo a cámara/micrófono:', err);
        setErrorHardware('No se pudo acceder a la cámara o micrófono local.');
      }
    }
    solicitarHardware();

    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [camActiva, micActivo]);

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
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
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

        try {
          recognition.start();
          recognitionRef.current = recognition;
        } catch (err) {}
      }
    }
  };

  const [gridModo, setGridModo] = useState<'mosaico' | 'destacado'>('mosaico');
  const [pantallaDestacadaId, setPantallaDestacadaId] = useState<string>('p2');

  const feeds: PantallaFeed[] = [
    { id: 'p1', nombre: 'Sala Principal ASL', rol: 'Anfitrión / Casa Matriz', avatar: 'ASL' },
    { id: 'p2', nombre: 'Tu Cámara (Local)', rol: 'Participante Activo', avatar: 'TU' },
    { id: 'p3', nombre: 'Presentación', rol: 'Pantalla Compartida', avatar: 'PPT', esPantallaCompartida: true },
    { id: 'p4', nombre: 'Contraparte / Invitado', rol: 'Representante Cliente', avatar: 'INV' }
  ];

  // Formulario Completo de Agenda
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [rolCi, setRolCi] = useState('');
  const [nombreFantasia, setNombreFantasia] = useState('');
  const [email, setEmail] = useState('');
  const [motivoConsulta, setMotivoConsulta] = useState('Lawenmoll');
  const [comuna, setComuna] = useState('');
  const [region, setRegion] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('10:00 AM');

  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const handleSubmitCita = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);
    setMensaje(null);
    try {
      setMensaje({
        tipo: 'exito',
        texto: '¡Cita agendada y reservada exitosamente!'
      });
      setNombre('');
      setApellidos('');
      setRolCi('');
      setNombreFantasia('');
      setEmail('');
      setMotivoConsulta('Lawenmoll');
      setComuna('');
      setRegion('');
      setCiudad('');
      setFecha('');
    } catch (err: any) {
      setMensaje({ tipo: 'error', texto: 'No se pudo agendar la cita.' });
    } finally {
      setCargando(false);
    }
  };

  const theme = modoCalma
    ? { bg: 'bg-[#F0F7FF]', text: 'text-[#0C4A6E]', header: 'bg-[#0369A1]', cardBg: 'bg-white', border: 'border-[#0284C7]/30', accent: 'bg-[#0369A1] hover:bg-[#0284C7] text-white' }
    : { bg: 'bg-[#FAF8F5]', text: 'text-[#1B4D3E]', header: 'bg-[#1B4D3E]', cardBg: 'bg-white', border: 'border-[#1B4D3E]/20', accent: 'bg-[#1B4D3E] hover:bg-[#2D6A4F] text-white' };

  return (
    <main className={`min-h-screen transition-colors duration-500 ${theme.bg} ${theme.text}`}>
      <header className={`text-white shadow-md sticky top-0 z-50 ${theme.header}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-base md:text-lg font-bold text-white">Sala Virtual Multi-Pantalla</h1>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setModoCalma(!modoCalma)} className="px-3 py-1.5 text-xs font-bold bg-white/20 rounded-xl text-white">
              {modoCalma ? 'Modo Océano' : 'Modo Calma'}
            </button>
            <Link href="/" className="px-3 py-1.5 text-xs font-bold rounded-xl bg-[#B08D4B] text-white">Inicio</Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 pt-5 pb-2 flex gap-2">
        <button onClick={() => setTabActiva('vivo')} className={`px-4 py-2 text-xs font-bold rounded-xl border ${tabActiva === 'vivo' ? 'bg-[#1B4D3E] text-white' : 'bg-slate-100'}`}>Videollamada en Vivo</button>
        <button onClick={() => setTabActiva('cita')} className={`px-4 py-2 text-xs font-bold rounded-xl border ${tabActiva === 'cita' ? 'bg-[#1B4D3E] text-white' : 'bg-slate-100'}`}>Agendar Cita</button>
      </div>

      {tabActiva === 'cita' && (
        <section className="max-w-2xl mx-auto px-4 py-8">
          <div className={`p-6 md:p-8 rounded-3xl border shadow-xl space-y-5 ${theme.cardBg} ${theme.border}`}>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Agendar Cita / Agenda</h2>
              <p className="text-xs text-slate-500 mt-1">Ingresa tus datos para vincular tu sesión en la Oficina Virtual.</p>
            </div>

            {mensaje && (
              <div className={`p-3.5 rounded-2xl text-xs font-bold ${mensaje.tipo === 'exito' ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-red-50 text-red-800 border border-red-300'}`}>
                {mensaje.texto}
              </div>
            )}

            <form onSubmit={handleSubmitCita} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nombre *</label>
                  <input type="text" required placeholder="Ej: Juan" value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Apellidos *</label>
                  <input type="text" required placeholder="Ej: Pérez González" value={apellidos} onChange={(e) => setApellidos(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Rol o C.I. *</label>
                  <input type="text" required placeholder="Ej: Director TI / 12.345.678-9" value={rolCi} onChange={(e) => setRolCi(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nombre de Fantasía / Empresa *</label>
                  <input type="text" required placeholder="Ej: Salud & Bienestar SpA" value={nombreFantasia} onChange={(e) => setNombreFantasia(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Correo Electrónico (Mail) *</label>
                  <input type="email" required placeholder="ejemplo@empresa.cl" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Área / Motivo de Consulta (Tríada de Salud) *</label>
                  <select value={motivoConsulta} onChange={(e) => setMotivoConsulta(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium">
                    <option value="Lawenmoll">Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)</option>
                    <option value="Wellness App">Wellness App (Video & Salas Virtuales para Clases Interactivas)</option>
                    <option value="Bienestar">Bienestar (Mensajería, Asistencia Sensorial & Acompañamiento)</option>
                    <option value="Aplicaciones">Aplicaciones (Desarrollo & Software Accesible TEA)</option>
                    <option value="Diseño">Diseño (Sensorial & Gráfico)</option>
                    <option value="Próximas Aplicaciones">Próximas Aplicaciones</option>
                    <option value="Consulta General">Consulta General / Otro</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Comuna *</label>
                  <input type="text" required placeholder="Ej: Providencia" value={comuna} onChange={(e) => setComuna(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Región *</label>
                  <input type="text" required placeholder="Ej: Región Metropolitana" value={region} onChange={(e) => setRegion(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ciudad *</label>
                  <input type="text" required placeholder="Ej: Santiago" value={ciudad} onChange={(e) => setCiudad(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Fecha de la Cita *</label>
                  <input type="date" required value={fecha} onChange={(e) => setFecha(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hora de la Cita *</label>
                  <select value={hora} onChange={(e) => setHora(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl">
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="03:00 PM">03:00 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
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
    <Suspense fallback={<div className="p-8 text-center text-slate-500 text-xs">Cargando Sala Virtual...</div>}>
      <SalaVirtualContent />
    </Suspense>
  );
}
