import { formatCurrency, formatNumber } from "@/lib/format";
import type { AdPerformanceViewModel } from "@/lib/types/view-models";

export function AdPerformanceTable({ ads }: { ads: AdPerformanceViewModel[] }) {
  return (
    <div className="space-y-3">
      {ads.map((ad) => (
        <article key={ad.id} className="rounded-2xl border border-[#e0e8e4] bg-[#fbfcfb] p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-lg">
              <p className="text-sm font-black text-[#243831]">{ad.name}</p>
              <p className="mt-1 text-xs text-[#7c8984]">{ad.format} · Hook: “{ad.hookLabel}”</p>
            </div>
            <div className="grid grid-cols-3 gap-5 text-right sm:grid-cols-6">
              <SmallMetric label="Gasto" value={formatCurrency(ad.spend)} />
              <SmallMetric label="CTR" value={`${ad.ctr.toFixed(2)}%`} />
              <SmallMetric label="CPL" value={formatCurrency(ad.cpl)} />
              <SmallMetric label="Leads reales" value={formatNumber(ad.verifiedLeads)} />
              <SmallMetric label="Ventas" value={formatNumber(ad.sales)} />
              <SmallMetric label="Neto" value={formatCurrency(ad.netRevenue)} />
            </div>
          </div>
          <p className="mt-4 rounded-xl bg-[#eef4f1] px-3 py-2.5 text-xs leading-5 text-[#52665e]"><strong>Lectura descriptiva:</strong> {ad.reading}</p>
        </article>
      ))}
    </div>
  );
}

function SmallMetric({ label, value }: { label: string; value: string }) {
  return <div><p className="text-[9px] font-black uppercase tracking-[0.11em] text-[#8a9691]">{label}</p><p className="mt-1 text-xs font-extrabold text-[#2c4139]">{value}</p></div>;
}
