'use client';

import React, { useState } from 'react';
import { CHILE_DATA } from '@/lib/chileData';

export default function FormularioAgendamiento() {
  const [modo, setModo] = useState<'agendar' | 'cancelar'>('agendar');
  
  // Estados de Agendamiento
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

  // Estados de Interfaz y Respuesta
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<{ tipo: 'exito' | 'error'; texto: string } | null>(null);

  // Filtros dinámicos de ubicación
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
        setMensaje({ tipo: 'exito', texto: '¡Agendamiento registrado exitosamente! Se ha enviado la confirmación por correo.' });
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
        setMensaje({ tipo: 'error', texto: data.error || 'Ocurrió un error al agendar la cita.' });
      }
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error de conexión. Inténtalo nuevamente.' });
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
        setMensaje({ tipo: 'exito', texto: 'Tu cita ha sido cancelada exitosamente.' });
        setRut('');
      } else {
        setMensaje({ tipo: 'error', texto: data.error || 'No se encontró una cita activa para el RUT ingresado.' });
      }
    } catch (err) {
      setMensaje({ tipo: 'error', texto: 'Error de comunicación con el servidor.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-teal-100">
      {/* Pestañas de Navegación */}
      <div className="flex rounded-xl bg-slate-100 p-1 mb-8">
        <button
          type="button"
          onClick={() => { setModo('agendar'); setMensaje(null); }}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
            modo === 'agendar' ? 'bg-teal-700 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ��� Agendar Cita
        </button>
        <button
          type="button"
          onClick={() => { setModo('cancelar'); setMensaje(null); }}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
            modo === 'cancelar' ? 'bg-rose-700 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ❌ Cancelar Cita por RUT
        </button>
      </div>

      {/* Alertas */}
      {mensaje && (
        <div
          className={`p-4 mb-6 rounded-xl text-sm font-medium border ${
            mensaje.tipo === 'exito'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          {mensaje.texto}
        </div>
      )}

      {/* Formulario de Agendamiento */}
      {modo === 'agendar' && (
        <form onSubmit={handleAgendar} className="space-y-6">
          <div className="border-b pb-4">
            <h3 className="text-lg font-bold text-slate-800 mb-4">1. Datos del Solicitante</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nombre *</label>
                <input
                  type="text"
                  required
                  placeholder="Nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Apellidos *</label>
                <input
                  type="text"
                  required
                  placeholder="Apellidos"
                  value={apellidos}
                  onChange={(e) => setApellidos(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">RUT o C.I. *</label>
                <input
                  type="text"
                  required
                  placeholder="12345678-K"
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Categoría Tributaria *</label>
                <select
                  value={tipoCategoria}
                  onChange={(e) => setTipoCategoria(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                >
                  <option value="2da_categoria">Persona Natural (2ª Cat.)</option>
                  <option value="1era_categoria">Empresa / Institución (1ª Cat.)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Nombre Fantasía / Servicio</label>
                <input
                  type="text"
                  placeholder="Nombre de fantasía o prestación"
                  value={empresaFantasia}
                  onChange={(e) => setEmpresaFantasia(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Correo Electrónico *</label>
                <input
                  type="email"
                  required
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Teléfono (opcional)</label>
                <input
                  type="tel"
                  placeholder="+56 9 1234 5678"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-b pb-4">
            <h3 className="text-lg font-bold text-slate-800 mb-4">2. Servicio & Ubicación Geográfica</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Área / Motivo *</label>
                <select
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                >
                  <option value="lawenmoll">Lawenmoll</option>
                  <option value="wellness">Wellness</option>
                  <option value="bienestar">Bienestar</option>
                  <option value="proximas_apps">Próximas Apps</option>
                  <option value="disenos">Diseños</option>
                  <option value="otros">Otros</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Región *</label>
                <select
                  required
                  value={regionSel}
                  onChange={(e) => {
                    setRegionSel(e.target.value);
                    setProvinciaSel('');
                    setComunaSel('');
                  }}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                >
                  <option value="">Selecciona Región...</option>
                  {CHILE_DATA.map((r) => (
                    <option key={r.region} value={r.region}>
                      {r.region}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Provincia *</label>
                <select
                  required
                  disabled={!regionSel}
                  value={provinciaSel}
                  onChange={(e) => {
                    setProvinciaSel(e.target.value);
                    setComunaSel('');
                  }}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white disabled:bg-slate-100"
                >
                  <option value="">Selecciona Provincia...</option>
                  {provinciasDisponibles.map((p) => (
                    <option key={p.provincia} value={p.provincia}>
                      {p.provincia}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Comuna *</label>
                <select
                  required
                  disabled={!provinciaSel}
                  value={comunaSel}
                  onChange={(e) => setComunaSel(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none bg-white disabled:bg-slate-100"
                >
                  <option value="">Selecciona Comuna...</option>
                  {comunasDisponibles.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-4">3. Coordinación de Fecha y Hora</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Fecha de la Cita *</label>
                <input
                  type="date"
                  required
                  value={fechaCita}
                  onChange={(e) => setFechaCita(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Hora de la Cita *</label>
                <input
                  type="time"
                  required
                  value={horaCita}
                  onChange={(e) => setHoraCita(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-lg transition-all duration-200 disabled:opacity-50"
          >
            {loading ? 'Procesando Agendamiento...' : 'Confirmar Cita'}
          </button>
        </form>
      )}

      {/* Pestaña de Cancelación por RUT */}
      {modo === 'cancelar' && (
        <form onSubmit={handleCancelar} className="space-y-6 max-w-lg mx-auto py-4">
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Cancelar una Cita</h3>
            <p className="text-sm text-slate-600 mb-6">
              Ingresa tu RUT o C.I. para gestionar o cancelar la cita previamente agendada.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">RUT o C.I. Registrado *</label>
            <input
              type="text"
              required
              placeholder="12345678-K"
              value={rut}
              onChange={(e) => setRut(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-lg font-mono focus:ring-2 focus:ring-rose-500 outline-none text-center text-lg"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-rose-700 hover:bg-rose-800 text-white font-bold rounded-xl shadow-lg transition-all duration-200 disabled:opacity-50"
          >
            {loading ? 'Buscando Registro...' : 'Cancelar Cita por RUT'}
          </button>
        </form>
      )}
    </div>
  );
}
