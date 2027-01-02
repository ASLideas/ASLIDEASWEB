'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CHILE_DATA } from './chileData';

interface FormData {
  nombre: string;
  apellido: string;
  empresa: string;
  tipoRut: 'empresa' | 'natural';
  rut: string;
  correo: string;
  telefono: string;
  region: string;
  provincia: string;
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
  const [activeTab, setActiveTab] = useState<'cita' | 'cancelar' | 'teams'>(
    portalParam === 'teams' ? 'teams' : 'cita'
  );

  // Formulario Agendar Cita
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    apellido: '',
    empresa: '',
    tipoRut: 'empresa',
    rut: '',
    correo: '',
    telefono: '',
    region: '',
    provincia: '',
    comuna: '',
    servicio: 'DISEÑO',
    fecha: '',
    hora: '',
    mensaje: ''
  });
  const [formEnviado, setFormEnviado] = useState<boolean>(false);

  // Formulario Cancelar Reunión
  const [correoCancelar, setCorreoCancelar] = useState<string>('');
  const [motivoCancelar, setMotivoCancelar] = useState<string>('');
  const [cancelacionExitosa, setCancelacionExitosa] = useState<boolean>(false);

  // Videollamada Teams
  const [micActivo, setMicActivo] = useState<boolean>(true);
  const [camActiva, setCamActiva] = useState<boolean>(true);
  const [pantallaCompartida, setPantallaCompartida] = useState<boolean>(false);
  const [chatAbierto, setChatAbierto] = useState<boolean>(false);
  const [mensajesChat, setMensajesChat] = useState<MensajeChat[]>([
    { remitente: 'Soporte ASL Ideas', texto: '¡Bienvenidos a la Sala Virtual B2B de ASL Ideas SpA!', hora: '16:30' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState<string>('');

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const reg = e.target.value;
    setFormData((prev) => ({ ...prev, region: reg, provincia: '', comuna: '' }));
  };

  const handleProvinciaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const prov = e.target.value;
    setFormData((prev) => ({ ...prev, provincia: prov, comuna: '' }));
  };

  const regionObj = CHILE_DATA.find((r) => r.region === formData.region);
  const provinciasDisponibles = regionObj ? regionObj.provincias : [];

  const provinciaObj = provinciasDisponibles.find((p) => p.provincia === formData.provincia);
  const comunasDisponibles = provinciaObj ? provinciaObj.comunas : [];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormEnviado(true);
  };

  const handleCancelarReunionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!correoCancelar.trim()) return;
    setCancelacionExitosa(true);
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

  const tabCancelarClass = activeTab === 'cancelar'
    ? 'bg-rose-700 text-white shadow-lg border-2 border-white/40'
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
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors px-4 py-3.5 shadow-md ${headerBg}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white p-1 border border-white/40 shadow-sm flex items-center justify-center overflow-hidden">
              <img src="/logo-asl.png.png" alt="Logo ASL Ideas SpA" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                Casa Matriz ASL Ideas SpA - Sala Virtual B2B
              </h1>
              <p className="text-[10px] sm:text-xs text-[#A8B58A] font-bold uppercase tracking-wider">
                Diseño, Aplicaciones & Visualización de Vitrinas Virtuales (Ley TEA N° 21.545)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition border ${btnCalmaClass}`}
            >
              {modoCalma ? 'Modo Calma Oscuro' : 'Modo Calma Claro'}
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

      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-slate-700/40 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('cita')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${tabCitaClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            1. Agendar Cita
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('cancelar')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${tabCancelarClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-400"></span>
            2. Cancelar Reunión
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('teams')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${tabTeamsClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            3. Videollamada en Vivo (Teams Grid)
          </button>
        </div>

        {activeTab === 'cita' && (
          <div className="max-w-3xl mx-auto mt-8">
            <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-2xl space-y-6 ${formCardClass}`}>
              <div className="border-b border-slate-700/40 pb-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="bg-[#B08D4B]/20 text-[#B08D4B] text-[10px] font-black px-3 py-1 rounded-full uppercase border border-[#B08D4B]/40">
                    PASO 1
                  </span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-lg font-bold border border-emerald-500/20">
                    Especialistas en Diseño y Vitrinas Virtuales
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black mt-2">
                  Agendar Cita / Reserva Previa B2B
                </h2>
                <p className={`text-xs sm:text-sm mt-1 ${formSubtextClass}`}>
                  Completa tus datos para agendar tu sesión sobre diseño, aplicaciones y vitrinas virtuales en cualquier región de Chile.
                </p>
              </div>

              {formEnviado ? (
                <div className="bg-emerald-500/20 border-2 border-emerald-500/50 p-6 rounded-2xl text-center space-y-3">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-lg font-black text-emerald-400">¡Cita Agendada Exitosamente!</h3>
                  <p className="text-xs text-slate-300">
                    Estimado/a <strong>{formData.nombre} {formData.apellido}</strong> de <strong>{formData.empresa}</strong> ({formData.tipoRut === 'empresa' ? 'RUT Empresa' : 'RUT Persona Natural'}: {formData.rut || 'No especificado'}), hemos registrado tu sesión de <strong>{formData.servicio}</strong> para el <strong>{formData.fecha}</strong> a las <strong>{formData.hora} hrs</strong> en la comuna de <strong>{formData.comuna}</strong> ({formData.provincia}, {formData.region}).
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab('teams')}
                      className="px-6 py-2.5 rounded-xl bg-[#52796F] text-white font-bold text-xs hover:bg-[#1B4D3E] transition shadow-md"
                    >
                      Ingresar Ahora a la Sala Virtual (Teams)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCorreoCancelar(formData.correo);
                        setActiveTab('cancelar');
                      }}
                      className="px-4 py-2.5 rounded-xl bg-rose-700/80 text-white font-bold text-xs hover:bg-rose-800 transition border border-rose-500/30"
                    >
                      ¿Necesitas Cancelar esta Cita?
                    </button>
                  </div>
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                      <label className="block text-xs font-bold mb-1">Tipo de RUT *</label>
                      <select
                        name="tipoRut"
                        value={formData.tipoRut}
                        onChange={(e) => setFormData({ ...formData, tipoRut: e.target.value as 'empresa' | 'natural' })}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="empresa">RUT Empresa (Jurídico)</option>
                        <option value="natural">RUT Persona Natural</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">
                        {formData.tipoRut === 'empresa' ? 'RUT Empresa *' : 'RUT Persona Natural *'}
                      </label>
                      <input
                        type="text"
                        name="rut"
                        required
                        placeholder={formData.tipoRut === 'empresa' ? '76.123.456-7' : '12.345.678-9'}
                        value={formData.rut}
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

                  {/* CASCADA GEOGRÁFICA 1..16 */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Región (1 al 16) *</label>
                      <select
                        name="region"
                        required
                        value={formData.region}
                        onChange={handleRegionChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="">-- Seleccionar Región --</option>
                        {CHILE_DATA.map((regObj, idx) => (
                          <option key={regObj.region} value={regObj.region}>
                            {idx + 1}. {regObj.region}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Provincia *</label>
                      <select
                        name="provincia"
                        required
                        disabled={!formData.region}
                        value={formData.provincia}
                        onChange={handleProvinciaChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="">-- Seleccionar Provincia --</option>
                        {provinciasDisponibles.map((p) => (
                          <option key={p.provincia} value={p.provincia}>
                            {p.provincia}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold mb-1">Comuna *</label>
                      <select
                        name="comuna"
                        required
                        disabled={!formData.provincia}
                        value={formData.comuna}
                        onChange={(e) => setFormData({ ...formData, comuna: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="">-- Seleccionar Comuna --</option>
                        {comunasDisponibles.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Servicio de Interés / Área *</label>
                      <select
                        name="servicio"
                        value={formData.servicio}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="LAWENMOLL">LAWENMOLL</option>
                        <option value="WELLNESS">WELLNESS</option>
                        <option value="BIENESTAR">BIENESTAR</option>
                        <option value="DISEÑO">DISEÑO</option>
                        <option value="OTRAS CONSULTAS">OTRAS CONSULTAS</option>
                      </select>
                    </div>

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
                        placeholder="Detalla tu requerimiento de diseño, solución o aplicación..."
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

        {/* PESTAÑA 2: CANCELAR REUNIÓN */}
        {activeTab === 'cancelar' && (
          <div className="max-w-xl mx-auto mt-8">
            <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-2xl space-y-6 ${formCardClass}`}>
              <div className="border-b border-slate-700/40 pb-4 text-center">
                <span className="bg-rose-500/20 text-rose-400 text-[10px] font-black px-3 py-1 rounded-full uppercase border border-rose-500/40">
                  GESTIÓN DE CITAS
                </span>
                <h2 className="text-xl sm:text-2xl font-black mt-2 text-rose-400">
                  Cancelar Reunión Agendada
                </h2>
                <p className={`text-xs mt-1 ${formSubtextClass}`}>
                  Ingresa el correo electrónico registrado al momento de reservar tu cita.
                </p>
              </div>

              {cancelacionExitosa ? (
                <div className="bg-rose-500/20 border-2 border-rose-500/50 p-6 rounded-2xl text-center space-y-3">
                  <div className="w-16 h-16 bg-rose-600 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-lg font-black text-rose-400">Reunión Cancelada Exitosamente</h3>
                  <p className="text-xs text-slate-300">
                    Hemos procesado la cancelación para el correo <strong>{correoCancelar}</strong>. Se ha liberado el cupo en nuestra agenda.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCancelacionExitosa(false);
                      setCorreoCancelar('');
                      setActiveTab('cita');
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#52796F] text-white font-bold text-xs hover:bg-[#1B4D3E] transition shadow-md"
                  >
                    Volver a Agendar una Nueva Cita
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCancelarReunionSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Correo Electrónico Registrado *</label>
                    <input
                      type="email"
                      required
                      placeholder="contacto@empresa.cl"
                      value={correoCancelar}
                      onChange={(e) => setCorreoCancelar(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-rose-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold mb-1">Motivo de la Cancelación (Opcional)</label>
                    <textarea
                      rows={3}
                      placeholder="Indica brevemente la razón de la cancelación..."
                      value={motivoCancelar}
                      onChange={(e) => setMotivoCancelar(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-rose-400"
                    ></textarea>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('cita')}
                      className="w-1/2 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl transition"
                    >
                      Volver
                    </button>
                    <button
                      type="submit"
                      className="w-1/2 py-2.5 bg-rose-700 hover:bg-rose-800 text-white font-black text-xs rounded-xl transition shadow-lg"
                    >
                      Confirmar Cancelación
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* PESTAÑA 3: VIDEOLLAMADA TEAMS */}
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
                      {formData.comuna && (
                        <p className="text-[9px] text-[#78ACE9]">{formData.comuna}, {formData.provincia}</p>
                      )}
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
