import Link from "next/link";
import { Brand } from "@/components/layout/brand";

export const metadata = { title: "Acceso conceptual" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-[#102e27] lg:grid-cols-[1.05fr_.95fr]">
      <section className="fine-grid flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <Brand />
        <div className="my-16 max-w-2xl text-white">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#b9f7d8]">Acceso interno · Estructura conceptual</p>
          <h1 className="mt-5 text-balance text-4xl font-black tracking-[-0.055em] sm:text-6xl">Decidir mejor empieza por mirar el recorrido completo.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/55">Esta ruta reserva el futuro acceso interno. Supabase Auth todavía no está conectado y no existe un bypass de sesión.</p>
        </div>
        <p className="text-xs text-white/35">TRÁFICO OS · Fase 1A · Sin datos reales</p>
      </section>
      <section className="flex items-center justify-center bg-[#f3f6f4] p-6 sm:p-10">
        <div className="surface w-full max-w-md p-7 sm:p-9">
          <span className="inline-flex rounded-full bg-[#fff1d4] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.13em] text-[#79591e]">Auth no operativa</span>
          <h2 className="mt-5 text-2xl font-black tracking-[-0.04em] text-[#1c3029]">Acceso reservado</h2>
          <p className="mt-3 text-sm leading-6 text-[#6f7e78]">La autenticación se activará en una tarea posterior, sin tabla de perfiles definitiva y con revisión explícita de seguridad.</p>
          <div className="mt-6 space-y-3">
            <div className="rounded-xl border border-[#dfe7e3] bg-[#f8faf9] px-4 py-3 text-sm text-[#8b9692]">correo@interno.cefin</div>
            <div className="rounded-xl border border-[#dfe7e3] bg-[#f8faf9] px-4 py-3 text-sm text-[#8b9692]">••••••••••••</div>
            <button disabled className="w-full cursor-not-allowed rounded-xl bg-[#cad5d1] px-4 py-3 text-sm font-black text-white">Iniciar sesión — próximamente</button>
          </div>
          <Link href="/dashboard" className="mt-6 block text-center text-xs font-black text-[#3b725f] hover:underline">Volver al prototipo visual →</Link>
        </div>
      </section>
    </main>
  );
}
