import FormularioAgendamiento from '@/components/FormularioAgendamiento';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 py-12 px-4">
      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-3xl font-black text-white sm:text-4xl tracking-tight">
          ASL Ideas SpA
        </h1>
        <p className="mt-2 text-sm text-cyan-400 font-medium">
          Estrategia de Salud Digital Inclusiva & Agendamiento de Citas B2B
        </p>
      </div>

      <FormularioAgendamiento />
    </main>
  );
}
