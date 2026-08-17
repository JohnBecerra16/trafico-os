import Link from "next/link";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/dashboard" className="group flex items-center gap-3" aria-label="TRÁFICO OS — Inicio">
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#b9f7d8] text-[#163f35] shadow-[inset_0_0_0_1px_rgba(22,63,53,.12)]">
        <span className="absolute -right-2 -top-2 size-6 rounded-full bg-white/60" />
        <span className="relative text-sm font-black tracking-[-0.08em]">TO</span>
      </span>
      {!compact && (
        <span>
          <span className="block text-[15px] font-black tracking-[-0.02em] text-white">TRÁFICO OS</span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">CEFIN Intelligence</span>
        </span>
      )}
    </Link>
  );
}
