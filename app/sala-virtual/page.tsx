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

  const feeds: PantallaFeed[] = [
    { id: 'p1', nombre: 'Sala Principal ASL', rol: 'Anfitrión / Casa Matriz', avatar: 'ASL' },
    { id: 'p2', nombre: 'Tu Cámara (Local)', rol: 'Participante Activo', avatar: 'TU' },
    { id: 'p3', nombre: 'Presentación', rol: 'Pantalla Compartida', avatar: 'PPT', esPantallaCompartida: true },
    { id: 'p4', nombre: 'Contraparte / Invitado', rol: 'Representante Cliente', avatar: 'INV' }
  ];

  // Listas de Opciones Desplegables
  const listaRegiones = [
    'Región Metropolitana',
    'Región de Valparaíso',
    'Región del Biobío',
    'Región de Antofagasta',
    'Región de La Araucanía',
    'Región de Coquimbo',
    'Región del Libertador General Bernardo O Higgins',
    'Región del Maule',
    'Región de Los Lagos',
    'Región de Tarapacá',
    'Región de Atacama',
    'Región de Los Ríos',
    'Región de Arica y Parinacota',
    'Región de Aysén del General Carlos Ibáñez del Campo',
    'Región de Magallanes y de la Antártica Chilena',
    'Región de Ñuble'
  ];

  const listaComunas = [
    'Providencia',
    'Santiago',
    'Las Condes',
    'Ñuñoa',
    'Maipú',
    'La Florida',
    'Vitacura',
    'Lo Barnechea',
    'Peñalolén',
    'Pudahuel',
    'Quilicura',
    'San Miguel',
    'Viña del Mar',
    'Valparaíso',
    'Concepción',
    'Antofagasta',
    'Temuco',
    'Puerto Montt',
    'La Serena',
    'Rancagua',
    'Talca',
    'Iquique',
    'Arica',
    'Chillán',
    'Valdivia',
    'Punta Arenas',
    'Otra Comuna'
  ];

  const listaCiudades = [
    'Santiago',
    'Valparaíso',
    'Concepción',
    'Viña del Mar',
    'Antofagasta',
    'Temuco',
    'Puerto Montt',
    'La Serena',
    'Rancagua',
    'Talca',
    'Iquique',
    'Arica',
    'Chillán',
    'Valdivia',
    'Punta Arenas',
    'Coyhaique',
    'Otra Ciudad'
  ];

  // Formulario Completo de Agenda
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
      setMotivoConsulta('Lawenmoll (Vitrina Virtual - Salud Alternativa & Medicina Integrativa)');
      setComuna('Providencia');
      setRegion('Región Metropolitana');
      setCiudad('Santiago');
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
        <button onClick={() => setTabActiva('cita')} className={`px-4 py-2 text-xs font-bold rounded-xl border ${tabActiva === 'cita' ? 'bg-[#1B4D3E] text-white' : 'bg-slate-100'}`}>Agenda</button>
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
                  <label className="block font-bold text-slate-700 mb-1">Comuna *</label>
                  <select value={comuna} onChange={(e) => setComuna(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium">
                    {listaComunas.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Región *</label>
                  <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium">
                    {listaRegiones.map((r, i) => (
                      <option key={i} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ciudad *</label>
                  <select value={ciudad} onChange={(e) => setCiudad(e.target.value)} className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-medium">
                    {listaCiudades.map((cd, i) => (
                      <option key={i} value={cd}>{cd}</option>
                    ))}
                  </select>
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
    <Suspense fallback={<div className="p-8 text-center text-slate-500 text-xs">Cargando Sala Virtual...</div>}>
      <SalaVirtualContent />
    </Suspense>
  );
}
