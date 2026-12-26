'use client';

import React, { useState } from 'react';
import { CHILE_DATA } from '../lib/chileData';

export default function FormularioAgendamiento() {
  const [modo, setModo] = useState<'agendar' | 'cancelar'>('agendar');

  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [rut, setRut] = useState('');
  const [tipoCategoria, setTipoCategoria] = useState('2da_categoria');
  const [empresaFantasia, setEmpresaFantasia] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [motivo, setMotivo] = useState('lawenmoll');

  const [regionSel, setRegionSel] = useState('');
  const [provinciaSel, setProvinciaSel] = useState('');
  const [comunaSel, setComunaSel] = useState('');
  const [fechaCita, setFechaCita] = useState('');
  const [horaCita, setHoraCita] = useState('');

  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  const regionObj = CHILE_DATA.find((r) => r.region === regionSel);
  const provinciasDisponibles = regionObj ? regionObj.provincias : [];
  const provinciaObj = provinciasDisponibles.find((p) => p.provincia === provinciaSel);
  const comunasDisponibles = provinciaObj ? provinciaObj.comunas : [];

  const handleAgendar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMensaje(null);

    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          apellidos,
          rut,
          tipo_categoria: tipoCategoria,
          empresa_fantasia: empresaFantasia,
          email,
          telefono,
          motivo,
          region: regionSel,
          provincia: provinciaSel,
          comuna: comunaSel,
          fecha_cita: fechaCita,
          hora_cita: horaCita,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje({ tipo: 'exito', texto: 'Agendamiento registrado exitosamente. Se ha enviado la confirmacion por correo electronico.' });
        setNombre('');
        setApellidos('');
        setRut('');
        setEmpresaFantasia('');
        setEmail('');
        setTelefono('');
        setRegionSel('');
        setProvinciaSel('');
        setComunaSel('');
        setFechaCita('');
        setHoraCita('');
      } else {
        setMensaje({ tipo: 'error', texto: data.error || 'Ocurrio un error al agendar la cita.' });
      }
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error de conexion. Intentalo nuevamente.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMensaje(null);

    try {
      const res = await fetch('/api/contacto', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rut }),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje({ tipo: 'exito', texto: 'Tu cita ha sido cancelada exitosamente en el sistema.' });
        setRut('');
      } else {
        setMensaje({ tipo: 'error', texto: data.error || 'No se encontro una cita activa para el RUT ingresado.' });
      }
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error de comunicacion con el servidor.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-slate-900/90 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/80 text-white">
      {/* Pestañas al estilo Sala Virtual B2B */}
      <div className="flex rounded-xl bg-slate-800/80 p-1.5 mb-8 border border-slate-700/50">
        <button
          type="button"
          onClick={() => { setModo('agendar'); setMensaje(null); }}
          className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm transition-all duration-200 ${
            modo === 'agendar'
              ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/40'
          }`}
        >
          Agenda / Agendar Cita
        </button>
        <button
          type="button"
          onClick={() => { setModo('cancelar'); setMensaje(null); }}
          className={`flex-1 py-3 px-4 rounded-lg font-bold text-sm transition-all duration-200 ${
            modo === 'cancelar'
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-900/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/40'
          }`}
        >
          Cancelar Cita por RUT
        </button>
      </div>

      {mensaje && (
        <div
          className={`p-4 mb-6 rounded-xl text-sm font-semibold border ${
            mensaje.tipo === 'exito'
              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-600/50'
              : 'bg-rose-950/80 text-rose-300 border-rose-600/50'
          }`}
        >
          {mensaje.texto}
        </div>
      )}

      {modo === 'agendar' && (
        <form onSubmit={handleAgendar} className="space-y-6">
          <div className="border-b border-slate-700/60 pb-6">
            <h2 className="text-xl font-extrabold text-cyan-400 mb-1">
              Paso 1: Agendar Cita / Reserva Previa B2B
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Completa tus datos para reservar tu sesion y vincular automaticamente tu reunion en la Sala Virtual.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Nombre *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Juan"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Apellidos *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Perez Gonzalez"
                  value={apellidos}
                  onChange={(e) => setApellidos(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  RUT o C.I. *
                </label>
                <input
                  type="text"
                  required
                  placeholder="12.345.678-9"
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white font-mono placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Categoria Tributaria *
                </label>
                <select
                  value={tipoCategoria}
                  onChange={(e) => setTipoCategoria(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                >
                  <option value="2da_categoria" className="bg-slate-900">Persona Natural (2a Cat.)</option>
                  <option value="1era_categoria" className="bg-slate-900">Empresa / Institucion (1a Cat.)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Nombre Fantasia / Empresa
                </label>
                <input
                  type="text"
                  placeholder="Salud & Bienestar SpA"
                  value={empresaFantasia}
                  onChange={(e) => setEmpresaFantasia(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Correo Electronico *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@empresa.cl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Telefono (opcional)
                </label>
                <input
                  type="tel"
                  placeholder="+56 9 1234 5678"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="border-b border-slate-700/60 pb-6">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">
              Servicio & Ubicacion Geografica
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Area / Motivo *
                </label>
                <select
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                >
                  <option value="lawenmoll" className="bg-slate-900">Lawenmoll (Salud Alternativa)</option>
                  <option value="wellness" className="bg-slate-900">Wellness</option>
                  <option value="bienestar" className="bg-slate-900">Bienestar</option>
                  <option value="proximas_apps" className="bg-slate-900">Proximas Apps</option>
                  <option value="disenos" className="bg-slate-900">Disenos</option>
                  <option value="otros" className="bg-slate-900">Otros</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Region *
                </label>
                <select
                  required
                  value={regionSel}
                  onChange={(e) => {
                    setRegionSel(e.target.value);
                    setProvinciaSel('');
                    setComunaSel('');
                  }}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                >
                  <option value="" className="bg-slate-900">Selecciona Region...</option>
                  {CHILE_DATA.map((r) => (
                    <option key={r.region} value={r.region} className="bg-slate-900">
                      {r.region}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Provincia *
                </label>
                <select
                  required
                  disabled={!regionSel}
                  value={provinciaSel}
                  onChange={(e) => {
                    setProvinciaSel(e.target.value);
                    setComunaSel('');
                  }}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all disabled:opacity-40"
                >
                  <option value="" className="bg-slate-900">Selecciona Provincia...</option>
                  {provinciasDisponibles.map((p) => (
                    <option key={p.provincia} value={p.provincia} className="bg-slate-900">
                      {p.provincia}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Comuna *
                </label>
                <select
                  required
                  disabled={!provinciaSel}
                  value={comunaSel}
                  onChange={(e) => setComunaSel(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all disabled:opacity-40"
                >
                  <option value="" className="bg-slate-900">Selecciona Comuna...</option>
                  {comunasDisponibles.map((c) => (
                    <option key={c} value={c} className="bg-slate-900">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4">
              Coordinacion de Fecha y Hora
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Fecha de la Cita *
                </label>
                <input
                  type="date"
                  required
                  value={fechaCita}
                  onChange={(e) => setFechaCita(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">
                  Hora de la Cita *
                </label>
                <input
                  type="time"
                  required
                  value={horaCita}
                  onChange={(e) => setHoraCita(e.target.value)}
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-900/40 transition-all duration-200 disabled:opacity-50 tracking-wide text-base"
          >
            {loading ? 'Procesando Agendamiento...' : 'Confirmar y Reservar Cita B2B'}
          </button>
        </form>
      )}

      {modo === 'cancelar' && (
        <form onSubmit={handleCancelar} className="space-y-6 max-w-lg mx-auto py-4">
          <div className="text-center">
            <h3 className="text-xl font-bold text-rose-400 mb-2">Cancelar una Cita B2B</h3>
            <p className="text-xs text-slate-400 mb-6">
              Ingresa tu RUT o C.I. registrado para verificar y cancelar tu cita en el sistema de Supabase.
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5 text-center">
              RUT o C.I. Registrado *
            </label>
            <input
              type="text"
              required
              placeholder="12.345.678-9"
              value={rut}
              onChange={(e) => setRut(e.target.value)}
              className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-lg text-white font-mono text-center text-lg focus:border-rose-500 focus:ring-1 focus:ring-rose-500 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow-lg shadow-rose-900/40 transition-all duration-200 disabled:opacity-50 text-base"
          >
            {loading ? 'Buscando Cita...' : 'Cancelar Cita por RUT'}
          </button>
        </form>
      )}
    </div>
  );
}
