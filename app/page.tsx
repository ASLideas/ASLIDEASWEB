import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl font-extrabold text-cyan-400 mb-4 tracking-tight">
        ASL Ideas SpA
      </h1>
      <p className="text-lg text-slate-300 max-w-xl mb-8">
        Estrategia de Salud Digital Inclusiva
      </p>
      <Link
        href="/sala-virtual"
        className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-950 transition-all text-lg"
      >
        Entrar a la Sala Virtual B2B
      </Link>
    </main>
  );
}
