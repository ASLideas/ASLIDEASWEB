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

interface FormData {
  nombre: string;
  apellido: string;
  empresa: string;
  rutEmpresa: string;
  correo: string;
  telefono: string;
  region: string;
  comuna: string;
  servicio: string;
  fecha: string;
  hora: string;
  mensaje: string;
}

interface MensajeChat {
  remitente: string;
  texto: string;
  hora: string;
}

function SalaVirtualContent() {
  const searchParams = useSearchParams();
  const portalParam = searchParams.get('portal');
  const modoParam = searchParams.get('modo');

  const [modoCalma, setModoCalma] = useState<boolean>(modoParam !== 'claro');
  const [activeTab, setActiveTab] = useState<'cita' | 'teams'>(portalParam === 'teams' ? 'teams' : 'cita');

  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellido: '',
    empresa: '',
    rutEmpresa: '',
    correo: '',
    telefono: '',
    region: 'Región Metropolitana',
    comuna: 'Santiago',
    servicio: 'LAWENMOLL Telemedicina',
    fecha: '',
    hora: '',
    mensaje: ''
  });

  const [formEnviado, setFormEnviado] = useState<boolean>(false);
  const [micActivo, setMicActivo] = useState<boolean>(true);
  const [camActiva, setCamActiva] = useState<boolean>(true);
  const [pantallaCompartida, setPantallaCompartida] = useState<boolean>(false);
  const [chatAbierto, setChatAbierto] = useState<boolean>(false);
  const [mensajesChat, setMensajesChat] = useState<MensajeChat[]>([
    { remitente: 'Soporte ASL Ideas', texto: '¡Bienvenidos a la Sala Virtual B2B de ASL Ideas SpA!', hora: '16:30' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState<string>('');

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
    a.download = `notas-reunion-asl-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const [archivosAdjuntos, setArchivosAdjuntos] = useState<ArchivoAdjunto[]>([
    {
      id: '1',
      nombre: 'Brochure_Salud_Digital_ASL.pdf',
      tamano: '2.4 MB',
      tipo: 'pdf',
      hora: '16:30'
    }
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubirArchivo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const f = files[0];
    const nuevoAdjunto: ArchivoAdjunto = {
      id: Date.now().toString(),
      nombre: f.name,
      tamano: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
      tipo: f.name.split('.').pop() ?? 'file',
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setArchivosAdjuntos([...archivosAdjuntos, nuevoAdjunto]);
  };

  const [grabando, setGrabando] = useState(false);
  const [transcripcion, setTranscripcion] = useState<LineaTranscripcion[]>([
    {
      id: '1',
      hora: '16:30',
      emisor: 'ASL Ideas SpA',
      texto: 'Sesión iniciada. El sistema de transcripción en vivo está activado.'
    }
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormEnviado(true);
  };

  const handleEnviarMensaje = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoMensaje.trim()) return;
    const remitenteNombre = formData.nombre ? formData.nombre : 'Usuario';
    const remitenteEmpresa = formData.empresa ? formData.empresa : 'Invitado B2B';
    const remitenteStr = `${remitenteNombre} (${remitenteEmpresa})`;
    
    setMensajesChat([
      ...mensajesChat,
      { 
        remitente: remitenteStr, 
        texto: nuevoMensaje, 
        hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }
    ]);
    setNuevoMensaje('');
  };

  const bgMain = modoCalma ? 'bg-[#101D2B] text-[#E0E6ED]' : 'bg-[#FAF8F5] text-[#2C3E35]';
  const headerBg = modoCalma ? 'bg-[#182635]/95 border-[#78ACE9]/30 text-white' : 'bg-[#1B4D3E]/95 border-[#52796F]/30 text-white';
  const btnCalmaClass = modoCalma 
    ? 'bg-[#78ACE9] text-[#101D2B] border-white hover:bg-[#90B2D9]'
    : 'bg-[#52796F] text-white border-[#A8B58A] hover:bg-[#676EEE]';
  const tabCitaClass = activeTab === 'cita'
    ? 'bg-[#B08D4B] text-white shadow-lg border-2 border-white/40'
    : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60';
  const tabTeamsClass = activeTab === 'teams'
    ? 'bg-[#52796F] text-white shadow-lg border-2 border-white/40'
    : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60';
  const formCardClass = modoCalma ? 'bg-[#182635] border-[#78ACE9]/30 text-white' : 'bg-white border-[#52796F]/40 text-[#1B4D3E]';
  const formSubtextClass = modoCalma ? 'text-slate-300' : 'text-slate-600';
  const micBtnClass = micActivo ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-500/20 text-red-400 border border-red-500/40';
  const camBtnClass = camActiva ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-500/20 text-red-400 border border-red-500/40';
  const screenBtnClass = pantallaCompartida ? 'bg-blue-600 text-white' : 'bg-slate-700 text-white hover:bg-slate-600';
  const gridColClass = chatAbierto ? 'lg:col-span-3' : 'lg:col-span-4';

  return (
    <main className={`min-h-screen transition-colors duration-300 font-sans ${bgMain}`}>
      {/* HEADER DE NAVEGACIÓN Y ACCESIBILIDAD */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors px-4 py-3.5 shadow-md ${headerBg}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 border border-white/40 shadow-sm flex items-center justify-center overflow-hidden">
              <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                Casa Matriz ASL Ideas SpA - Sala Virtual B2B (Estilo Teams)
              </h1>
              <p className="text-[10px] sm:text-xs text-[#A8B58A] font-bold uppercase tracking-wider">
                Diseño Accesible (Ley TEA N° 21.545) & Ciberseguridad Ley N° 21.663
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition border ${btnCalmaClass}`}
            >
              {modoCalma ? 'Modo Calma Oscuro (Activo)' : 'Modo Calma Claro (Activo)'}
            </button>

            <Link
              href="/"
              className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-[#52796F] hover:bg-[#1B4D3E] text-white transition shadow-sm border border-[#A8B58A]/30"
            >
              ← Volver a la Web
            </Link>
          </div>

        </div>
      </header>

      {/* Pestañas Principales */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3 border-b border-slate-700/40 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('cita')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${tabCitaClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            1. Agenda / Agendar Cita
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('teams')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${tabTeamsClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            2. Videollamada en Vivo (Teams Grid)
          </button>
        </div>

        {/* PESTAÑA 1: AGENDAR CITA B2B */}
        {activeTab === 'cita' && (
          <div className="max-w-3xl mx-auto mt-8">
            <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-2xl space-y-6 ${formCardClass}`}>
              
              <div className="border-b border-slate-700/40 pb-4">
                <span className="bg-[#B08D4B]/20 text-[#B08D4B] text-[10px] font-black px-3 py-1 rounded-full uppercase border border-[#B08D4B]/40">
                  PASO 1
                </span>
                <h2 className="text-xl sm:text-2xl font-black mt-2">
                  Agendar Cita / Reserva Previa B2B
                </h2>
                <p className={`text-xs sm:text-sm mt-1 ${formSubtextClass}`}>
                  Completa tus datos para reservar tu sesión y vincular automáticamente tu reunión en la Sala Virtual.
                </p>
              </div>

              {formEnviado ? (
                <div className="bg-emerald-500/20 border-2 border-emerald-500/50 p-6 rounded-2xl text-center space-y-3">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-lg font-black text-emerald-400">¡Cita Agendada Exitosamente!</h3>
                  <p className="text-xs text-slate-300">
                    Estimado/a <strong>{formData.nombre} {formData.apellido}</strong> de <strong>{formData.empresa}</strong>, hemos registrado tu sesión para el <strong>{formData.fecha}</strong> a las <strong>{formData.hora} hrs</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('teams')}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#52796F] text-white font-bold text-xs hover:bg-[#1B4D3E] transition shadow-md"
                  >
                    Ingresar Ahora a la Sala Virtual (Videollamada Teams)
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Nombre *</label>
                      <input
                        type="text"
                        name="nombre"
                        required
                        placeholder="Ej: Juan"
                        value={formData.nombre}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Apellido *</label>
                      <input
                        type="text"
                        name="apellido"
                        required
                        placeholder="Ej: Pérez"
                        value={formData.apellido}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Empresa / Institución *</label>
                      <input
                        type="text"
                        name="empresa"
                        required
                        placeholder="Ej: PYME Salud SpA"
                        value={formData.empresa}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">RUT Empresa (Opcional)</label>
                      <input
                        type="text"
                        name="rutEmpresa"
                        placeholder="76.123.456-7"
                        value={formData.rutEmpresa}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Correo Electrónico *</label>
                      <input
                        type="email"
                        name="correo"
                        required
                        placeholder="contacto@empresa.cl"
                        value={formData.correo}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        name="telefono"
                        required
                        placeholder="+56 9 8330 2145"
                        value={formData.telefono}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Región</label>
                      <select
                        name="region"
                        value={formData.region}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="Región Metropolitana">Región Metropolitana</option>
                        <option value="Valparaíso">Valparaíso</option>
                        <option value="Bío Bío">Bío Bío</option>
                        <option value="Antofagasta">Antofagasta</option>
                        <option value="Araucanía">Araucanía</option>
                        <option value="Los Lagos">Los Lagos</option>
                        <option value="Otra Región">Otra Región</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Servicio de Interés</label>
                      <select
                        name="servicio"
                        value={formData.servicio}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="LAWENMOLL Telemedicina">LAWENMOLL Telemedicina</option>
                        <option value="Wellness Web App">Wellness Web App</option>
                        <option value="Bienestar & Shopping PYME">Bienestar & Shopping PYME</option>
                        <option value="Consultoría Salud Digital / Ley TEA">Consultoría Salud Digital / Ley TEA</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Fecha de la Cita *</label>
                      <input
                        type="date"
                        name="fecha"
                        required
                        value={formData.fecha}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Hora Pretendida *</label>
                      <input
                        type="time"
                        name="hora"
                        required
                        value={formData.hora}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Mensaje u Observaciones</label>
                      <textarea
                        name="mensaje"
                        rows={3}
                        placeholder="Indica cualquier requerimiento especial o detalle de tu consulta..."
                        value={formData.mensaje}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      ></textarea>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#B08D4B] hover:bg-[#96773D] text-white font-black text-sm rounded-xl transition shadow-lg mt-4"
                  >
                    Confirmar y Agendar Cita B2B
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

        {/* PESTAÑA 2: VIDEOLLAMADA TEAMS GRID */}
        {activeTab === 'teams' && (
          <div className="mt-6 space-y-4">
            <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-700 flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <h3 className="text-sm font-bold">
                  Sala de Videollamada Activa | ASL Ideas SpA Teams
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMicActivo(!micActivo)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${micBtnClass}`}
                >
                  {micActivo ? '🎤 Micrófono On' : '🎙️ Micrófono Mute'}
                </button>

                <button
                  type="button"
                  onClick={() => setCamActiva(!camActiva)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${camBtnClass}`}
                >
                  {camActiva ? '📹 Cámara On' : '📷 Cámara Off'}
                </button>

                <button
                  type="button"
                  onClick={() => setPantallaCompartida(!pantallaCompartida)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${screenBtnClass}`}
                >
                  💻 {pantallaCompartida ? 'Dejar de Compartir' : 'Compartir Pantalla'}
                </button>

                <button
                  type="button"
                  onClick={() => setChatAbierto(!chatAbierto)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#52796F] text-white hover:bg-[#1B4D3E] transition"
                >
                  💬 Chat ({mensajesChat.length})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className={`grid gap-4 grid-cols-1 sm:grid-cols-2 ${gridColClass}`}>
                
                <div className="relative rounded-2xl bg-slate-950 border-2 border-[#52796F] overflow-hidden min-h-[220px] sm:min-h-[280px] flex items-center justify-center shadow-md">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 rounded-2xl bg-white p-2 border-2 border-emerald-400 mx-auto shadow-md overflow-hidden mb-2">
                      <img src="/logo-asl.png.png" alt="ASL" className="w-full h-full object-contain" />
                    </div>
                    <p className="text-sm font-black text-white">ASL Ideas SpA - Casa Matriz</p>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Anfitrión de la Sesión</p>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] text-white">
                    🎙️ Equipo ASL (Moderador)
                  </div>
                </div>

                <div className="relative rounded-2xl bg-slate-950 border-2 border-slate-700 overflow-hidden min-h-[220px] sm:min-h-[280px] flex items-center justify-center shadow-md">
                  {camActiva ? (
                    <div className="text-center p-4">
                      <div className="w-16 h-16 rounded-full bg-slate-800 text-white flex items-center justify-center font-black text-xl mx-auto mb-2 border border-slate-600">
                        {formData.nombre ? formData.nombre.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <p className="text-sm font-black text-white">
                        {formData.nombre ? `${formData.nombre} ${formData.apellido}` : 'Invitado B2B'}
                      </p>
                      <p className="text-[10px] text-slate-400">{formData.empresa || 'Empresa Registrada'}</p>
                    </div>
                  ) : (
                    <div className="text-center text-slate-500">
                      <p className="text-xs">Cámara Desactivada</p>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] text-white">
                    Tú ({micActivo ? 'Micrófono Activo' : 'Muteado'})
                  </div>
                </div>

              </div>

              {chatAbierto && (
                <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 flex flex-col justify-between h-[360px] sm:h-full shadow-lg">
                  <div>
                    <h4 className="text-xs font-bold text-white border-b border-slate-700 pb-2 mb-3 uppercase tracking-wider">
                      Chat de la Reunión
                    </h4>
                    <div className="space-y-2.5 max-h-[260px] overflow-x-auto pr-1">
                      {mensajesChat.map((MSGObj, idx) => (
                        <div key={idx} className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700 text-xs space-y-1 px-3">
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span className="font-bold text-[#78ACE9]">{MSGObj.remitente}</span>
                            <span>{MSGObj.hora}</span>
                          </div>
                          <p className="text-slate-200">{MSGObj.texto}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleEnviarMensaje} className="mt-3 flex gap-2">
                    <input
                      type="text"
                      placeholder="Escribe un mensaje..."
                      value={nuevoMensaje}
                      onChange={(e) => setNuevoMensaje(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-[#78ACE9]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-[#52796F] text-white font-bold text-xs rounded-xl hover:bg-[#1B4D3E] transition"
                    >
                      Enviar
                    </button>
                  </form>
                </div>
              )}

            </div>

          </div>
        )}

      </section>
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