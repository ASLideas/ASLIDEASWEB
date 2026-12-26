import FormularioAgendamiento from '@/components/FormularioAgendamiento';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          ASL Ideas SpA
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          Estrategia de Salud Digital Inclusiva & Agendamiento de Citas
        </p>
      </div>

      {/* Nuevo Formulario con Supabase, Brevo y Comunas de Chile */}
      <FormularioAgendamiento />
    </main>
  );
}
