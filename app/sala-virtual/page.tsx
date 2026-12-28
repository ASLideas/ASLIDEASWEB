'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function SalaVirtualPage() {
  const [modoCalma, setModoCalma] = useState(true);
  const [activeTab, setActiveTab] = useState<'cita' | 'teams'>('cita');

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    empresa: '',
    rutEmpresa: '',
    correo: '',
    telefono: '',
    region: 'Regi√≥n Metropolitana',
    comuna: 'Santiago',
    servicio: 'LAWENMOLL Telemedicina',
    fecha: '',
    hora: '',
    mensaje: ''
  });

  const [formEnviado, setFormEnviado] = useState(false);
  const [micActivo, setMicActivo] = useState(true);
  const [camActiva, setCamActiva] = useState(true);
  const [pantallaCompartida, setPantallaCompartida] = useState(false);
  const [chatAbierto, setChatAbierto] = useState(false);
  const [mensajesChat, setMensajesChat] = useState([
    { remitente: 'Soporte ASL Ideas', texto: '¬°Bienvenidos a la Sala Virtual B2B de ASL Ideas SpA!', hora: '16:30' }
  ]);
  const [nuevoMensaje, setNuevoMensaje] = useState('');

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
    setMensajesChat([
      ...mensajesChat,
      { 
        remitente: `${formData.nombre || 'Usuario'} (${formData.empresa || 'Invitado B2B'})`, 
        texto: nuevoMensaje, 
        hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      }
    ]);
    setNuevoMensaje('');
  };

  return (
    <main className={`min-h-screen transition-colors duration-300 font-sans ${modoCalma ? 'bg-[#101D2B] text-[#E0E6ED]' : 'bg-[#FAF8F5] text-[#2C3E35]'}`}>
      
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${modoCalma ? 'bg-[#182635]/95 border-[#78ACE9]/30 text-white' : 'bg-[#1B4D3E]/95 border-[#52796F]/30 text-white'} px-4 py-3.5 shadow-md`}>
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
                Dise√±o Accesible (Ley TEA N¬∞ 21.545) & Ciberseguridad Ley N¬∞ 21.663
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setModoCalma(!modoCalma)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition border ${
                modoCalma 
                  ? 'bg-[#78ACE9] text-[#101D2B] border-white hover:bg-[#90B2D9]' 
                  : 'bg-[#52796F] text-white border-[#A8B58A] hover:bg-[#676E5E]'
              }`}
            >
              {modoCalma ? 'Modo Calma Oscuro (Activo)' : 'Modo Calma Claro (Activo)'}
            </button>

            <Link
              href="/"
              className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-[#52796F] hover:bg-[#1B4D3E] text-white transition shadow-sm border border-[#A8B58A]/30"
            >
              ‚Üê Volver a la Web
            </Link>
          </div>

        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3 border-b border-slate-700/40 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('cita')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${
              activeTab === 'cita'
                ? 'bg-[#B08D4B] text-white shadow-lg border-2 border-white/40'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            1. Agenda / Agendar Cita
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('teams')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 ${
              activeTab === 'teams'
                ? 'bg-[#52796F] text-white shadow-lg border-2 border-white/40'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            2. Videollamada en Vivo (Teams Grid)
          </button>
        </div>

        {activeTab === 'cita' && (
          <div className="max-w-3xl mx-auto mt-8">
            <div className={`p-6 sm:p-8 rounded-3xl border-2 shadow-2xl space-y-6 ${
              modoCalma ? 'bg-[#182635] border-[#78ACE9]/30 text-white' : 'bg-white border-[#52796F]/40 text-[#1B4D3E]'
            }`}>
              
              <div className="border-b border-slate-700/40 pb-4">
                <span className="bg-[#B08D4B]/20 text-[#B08D4B] text-[10px] font-black px-3 py-1 rounded-full uppercase border border-[#B08D4B]/40">
                  PASO 1
                </span>
                <h2 className="text-xl sm:text-2xl font-black mt-2">
                  Agendar Cita / Reserva Previa B2B
                </h2>
                <p className={`text-xs sm:text-sm mt-1 ${modoCalma ? 'text-slate-300' : 'text-slate-600'}`}>
                  Completa tus datos para reservar tu sesi√≥n y vincular autom√°ticamente tu reuni√≥n en la Sala Virtual.
                </p>
              </div>

              {formEnviado ? (
                <div className="bg-emerald-500/20 border-2 border-emerald-500/50 p-6 rounded-2xl text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    ‚úì
                  </div>
                  <h3 className="text-lg font-black text-emerald-400">¬°Cita Agendada Exitosamente!</h3>
                  <p className="text-xs text-slate-300">
                    Estimado/a <strong>{formData.nombre} {formData.apellido}</strong> de <strong>{formData.empresa}</strong>, hemos registrado tu sesi√≥n para el <strong>{formData.fecha}</strong> a las <strong>{formData.hora} hrs</strong>.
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
                        placeholder="Ej: P√©rez"
                        value={formData.apellido}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold mb-1">Empresa / Instituci√≥n *</label>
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
                      <label className="block text-xs font-bold mb-1">Correo Electr√≥nico *</label>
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
                      <label className="block text-xs font-bold mb-1">Tel√©fono / WhatsApp *</label>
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
                      <label className="block text-xs font-bold mb-1">Regi√≥n</label>
                      <select
                        name="region"
                        value={formData.region}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="Regi√≥n Metropolitana">Regi√≥n Metropolitana</option>
                        <option value="Valpara√≠so">Valpara√≠so</option>
                        <option value="B√≠o B√≠o">B√≠o B√≠o</option>
                        <option value="Antofagasta">Antofagasta</option>
                        <option value="Araucan√≠a">Araucan√≠a</option>
                        <option value="Los Lagos">Los Lagos</option>
                        <option value="Otra Regi√≥n">Otra Regi√≥n</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold mb-1">Servicio de Inter√©s</label>
                      <select
                        name="servicio"
                        value={formData.servicio}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-900/60 border border-slate-700 text-white focus:outline-none focus:border-[#78ACE9]"
                      >
                        <option value="LAWENMOLL Telemedicina">LAWENMOLL Telemedicina</option>
                        <option value="Wellness Web App">Wellness Web App</option>
                        <option value="Bienestar & Shopping PYME">Bienestar & Shopping PYME</option>
                        <option value="Consultor√≠a Salud Digital / Ley TEA">Consultor√≠a Salud Digital / Ley TEA</option>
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    micActivo ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-500/20 text-red-400 border border-red-500/40'
                  }`}
                >
                  {micActivo ? 'Ìæ§ Micr√≥fono On' : 'ÌæôÔ∏è Micr√≥fono Mute'}
                </button>

                <button
                  type="button"
                  onClick={() => setCamActiva(!camActiva)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    camActiva ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-red-500/20 text-red-400 border border-red-500/40'
                  }`}
                >
                  {camActiva ? 'Ì≥π C√°mara On' : 'Ì≥∑ C√°mara Off'}
                </button>

                <button
                  type="button"
                  onClick={() => setPantallaCompartida(!pantallaCompartida)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    pantallaCompartida ? 'bg-blue-600 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'
                  }`}
                >
                  Ì∂•Ô∏è {pantallaCompartida ? 'Dejar de Compartir' : 'Compartir Pantalla'}
                </button>

                <button
                  type="button"
                  onClick={() => setChatAbierto(!chatAbierto)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#52796F] text-white hover:bg-[#1B4D3E] transition"
                >
                  Ì≤¨ Chat ({mensajesChat.length})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <div className={`grid gap-4 ${chatAbierto ? 'lg:col-span-3' : 'lg:col-span-4'} grid-cols-1 sm:grid-cols-2`}>
                
                <div className="relative rounded-2xl bg-slate-950 border-2 border-[#52796F] overflow-hidden min-h-[220px] sm:min-h-[280px] flex items-center justify-center shadow-md">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 rounded-2xl bg-white p-2 border-2 border-emerald-400 mx-auto shadow-md overflow-hidden mb-2">
                      <img src="/logo-asl.png.png" alt="ASL" className="w-full h-full object-contain" />
                    </div>
                    <p className="text-sm font-black text-white">ASL Ideas SpA - Casa Matriz</p>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Anfitri√≥n de la Sesi√≥n</p>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] text-white font-medium">
                    Ìø¢ Equipo ASL (Moderador)
                  </div>
                </div>

                <div className="relative rounded-2xl bg-slate-950 border-2 border-slate-700 overflow-hidden min-h-[220px] sm:min-h-[280px] flex items-center justify-center shadow-md">
                  {camActiva ? (
                    <div className="text-center p-4">
                      <div className="w-16 h-16 rounded-full bg-slate-800 text-white flex items-center justify-center font-black text-xl mx-auto mb-2 border border-slate-600">
                        {formData.nombre ? formData.nombre.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <p className="text-sm font-bold text-white">
                        {formData.nombre ? `${formData.nombre} ${formData.apellido}` : 'Invitado B2B'}
                      </p>
                      <p className="text-[10px] text-slate-400">{formData.empresa || 'Empresa Registrada'}</p>
                    </div>
                  ) : (
                    <div className="text-center text-slate-500">
                      <p className="text-xs">C√°mara Desactivada</p>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] text-white font-medium">
                    Ì±§ T√∫ ({micActivo ? 'Micr√≥fono Activo' : 'Muteado'})
                  </div>
                </div>

              </div>

              {chatAbierto && (
                <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl p-4 flex flex-col justify-between h-[360px] sm:h-full shadow-lg">
                  <div>
                    <h4 className="text-xs font-bold text-white border-b border-slate-700 pb-2 mb-3 uppercase tracking-wider">
                      Chat de la Reuni√≥n
                    </h4>
                    <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                      {mensajesChat.map((msg, idx) => (
                        <div key={idx} className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700 text-xs space-y-1">
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span className="font-bold text-[#78ACE9]">{msg.remitente}</span>
                            <span>{msg.hora}</span>
                          </div>
                          <p className="text-slate-200">{msg.texto}</p>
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
