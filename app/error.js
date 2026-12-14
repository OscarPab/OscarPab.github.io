'use client';

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-950 px-6 text-center text-slate-200">
      <h1 className="text-2xl font-bold">Algo salió mal al cargar esta sección.</h1>
      <p className="max-w-xl text-sm text-slate-400">{error?.message}</p>
      <button onClick={() => reset()} className="rounded-xl bg-sky-500 px-5 py-2 font-semibold text-slate-950">
        Reintentar
      </button>
    </div>
  );
}
