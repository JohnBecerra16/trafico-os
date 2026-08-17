import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f6f4] p-6">
      <div className="surface max-w-lg p-8 text-center">
        <span className="text-5xl font-black tracking-[-0.07em] text-[#b9d8cb]">404</span>
        <h1 className="mt-3 text-2xl font-black tracking-[-0.04em] text-[#20352e]">La vista solicitada no existe.</h1>
        <p className="mt-3 text-sm leading-6 text-[#6d7b76]">Puede ser una campaña ficticia fuera del catálogo de Fase 1A.</p>
        <Link href="/dashboard" className="mt-6 inline-flex rounded-xl bg-[#163f35] px-5 py-3 text-sm font-black text-white">Volver al dashboard</Link>
      </div>
    </main>
  );
}
