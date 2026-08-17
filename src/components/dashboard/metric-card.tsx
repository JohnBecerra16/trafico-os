import type { KpiViewModel } from "@/lib/types/view-models";

const accent = {
  neutral: "bg-[#dceee7] text-[#2f6f59]",
  positive: "bg-[#d9f99d] text-[#416718]",
  warning: "bg-[#fff0cf] text-[#815e1f]",
};

export function MetricCard({ metric }: { metric: KpiViewModel }) {
  const tone = metric.tone ?? "neutral";
  return (
    <article className="surface enter relative overflow-hidden p-5">
      <div className="absolute right-0 top-0 size-20 translate-x-7 -translate-y-7 rounded-full bg-[#b9f7d8]/30" />
      <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#71807a]">{metric.label}</p>
      <p className="mt-3 text-2xl font-black tracking-[-0.045em] text-[#162620]">{metric.value}</p>
      <p className="mt-1 text-xs text-[#75837e]">{metric.context}</p>
      {metric.change && <span className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-[10px] font-extrabold ${accent[tone]}`}>{metric.change}</span>}
    </article>
  );
}
