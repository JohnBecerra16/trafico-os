"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f6f4] p-6">
      <div className="surface max-w-lg p-8 text-center">
        <span className="text-[11px] font-black uppercase tracking-[0.16em] text-[#b45e4a]">Estado de error</span>
        <h1 className="mt-3 text-2xl font-black tracking-[-0.04em] text-[#20352e]">No pudimos mostrar esta lectura.</h1>
        <p className="mt-3 text-sm leading-6 text-[#6d7b76]">Este esqueleto incluye un estado recuperable sin mostrar detalles técnicos o información sensible.</p>
        <button onClick={reset} className="mt-6 rounded-xl bg-[#163f35] px-5 py-3 text-sm font-black text-white">Intentar de nuevo</button>
      </div>
    </main>
  );
}
