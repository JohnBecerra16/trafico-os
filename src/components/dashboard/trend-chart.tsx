import type { DailyMetricViewModel } from "@/lib/types/view-models";

export function TrendChart({ metrics }: { metrics: DailyMetricViewModel[] }) {
  const max = Math.max(...metrics.map((metric) => metric.verifiedLeads));
  return (
    <div>
      <div className="flex h-52 items-end gap-2 border-b border-[#dfe7e3] px-1 pt-4">
        {metrics.map((metric) => (
          <div key={`${metric.campaignId}-${metric.dateLabel}`} className="group flex h-full min-w-0 flex-1 items-end">
            <div
              className="relative w-full rounded-t-md bg-gradient-to-t from-[#275f50] to-[#9be6c3] transition hover:brightness-95"
              style={{ height: `${Math.max(8, (metric.verifiedLeads / max) * 100)}%` }}
              title={`${metric.dateLabel}: ${metric.verifiedLeads} leads reales demo`}
            >
              <span className="absolute -top-7 left-1/2 hidden -translate-x-1/2 rounded bg-[#102e27] px-2 py-1 text-[9px] font-bold text-white group-hover:block">{metric.verifiedLeads}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] font-semibold text-[#89958f]">
        <span>{metrics[0]?.dateLabel}</span>
        <span>Leads reales por día · demo</span>
        <span>{metrics.at(-1)?.dateLabel}</span>
      </div>
    </div>
  );
}
