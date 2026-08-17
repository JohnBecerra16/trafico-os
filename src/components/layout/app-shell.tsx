import type { ReactNode } from "react";
import { Brand } from "./brand";
import { MockDataBanner } from "./mock-data-banner";
import { NavLinks } from "./nav-links";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="hidden h-screen flex-col bg-[#102e27] px-4 py-5 lg:sticky lg:top-0 lg:flex">
        <div className="px-2"><Brand /></div>
        <div className="mt-9"><NavLinks /></div>
        <div className="mt-auto rounded-2xl border border-white/8 bg-white/5 p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b9f7d8]">Fase 1A</span>
            <span className="rounded-full bg-[#b9f7d8]/12 px-2 py-1 text-[10px] font-bold text-[#b9f7d8]">MOCK</span>
          </div>
          <p className="mt-3 text-xs leading-5 text-white/52">Base visual sin persistencia, integraciones ni decisiones automáticas.</p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-[#dce5e1]/80 bg-[#f3f6f4]/88 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="lg:hidden"><Brand compact /></div>
            <div className="hidden lg:block">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#788680]">Centro de inteligencia comercial</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-[#dce5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#52615c] sm:inline">Corte demo · 17 jul 2026</span>
              <div className="grid size-9 place-items-center rounded-full bg-[#163f35] text-xs font-black text-white" aria-label="Usuario conceptual">CF</div>
            </div>
          </div>
          <div className="overflow-x-auto px-4 pb-3 lg:hidden"><NavLinks mobile /></div>
        </header>

        <main className="mx-auto w-full max-w-[1540px] px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          <MockDataBanner />
          {children}
        </main>
      </div>
    </div>
  );
}
