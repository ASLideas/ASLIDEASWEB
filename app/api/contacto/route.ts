import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, email, telefono, mensaje, appOrigen } = body;

    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Falta configurar la variable BREVO_API_KEY' },
        { status: 500 }
      );
    }

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: {
          name: 'ASL Ideas SpA - Web',
          email: 'contacto@aslideas.cl',
        },
        to: [
          {
            email: 'contacto@aslideas.cl',
            name: 'ASL Ideas SpA - Recepción',
          },
        ],
        replyTo: {
          email: email,
          name: nombre,
        },
        subject: `Nuevo mensaje de ${nombre} desde ${appOrigen || 'Web ASL Ideas'}`,
        htmlContent: `
          <div style="font-family: sans-serif; padding: 20px; color: #1C2A3A; max-width: 600px; border: 1px solid #52796F; border-radius: 12px;">
            <h2 style="color: #52796F; margin-top: 0;">Nuevo Contacto / Agendamiento B2B</h2>
            <p><strong>Nombre del Solicitante:</strong> ${nombre}</p>
            <p><strong>Correo del Cliente:</strong> ${email}</p>
            <p><strong>Teléfono / WhatsApp:</strong> ${telefono || 'No especificado'}</p>
            <p><strong>Oficina / Plataforma de Interés:</strong> ${appOrigen || 'Casa Matriz'}</p>
            <hr style="border: 0; border-top: 1px solid #E2E8F0; margin: 15px 0;" />
            <p><strong>Mensaje:</strong></p>
            <div style="background: #F8FAFC; padding: 15px; border-radius: 8px; color: #334155;">${mensaje}</div>
          </div>
        `,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Error en Brevo', details: data },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, messageId: data.messageId });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno en el servidor' },
      { status: 500 }
    );
  }
}
