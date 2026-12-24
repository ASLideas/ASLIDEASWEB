// Función auxiliar para enviar datos a Brevo desde cualquier formulario
export async function enviarContacto(datos: {
  nombre: string;
  email: string;
  telefono?: string;
  mensaje: string;
  appOrigen?: string;
}) {
  const response = await fetch('/api/contacto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
  return response.json();
}
