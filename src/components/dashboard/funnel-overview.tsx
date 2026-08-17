import { formatNumber } from "@/lib/format";
import type { FunnelStageViewModel } from "@/lib/types/view-models";

const confidenceStyles = {
  observed: "bg-[#e7f0ed] text-[#49645b]",
  verified: "bg-[#dcf8ea] text-[#246149]",
  estimated: "bg-[#fff0cf] text-[#805e20]",
};

export function FunnelOverview({ stages }: { stages: FunnelStageViewModel[] }) {
  const max = Math.max(...stages.map((stage) => stage.value));

  return (
    <div className="space-y-4">
      {stages.map((stage) => {
        const width = Math.max(4, (stage.value / max) * 100);
        return (
          <div key={stage.label} className="grid gap-2 sm:grid-cols-[165px_minmax(0,1fr)_90px] sm:items-center">
            <div>
              <p className="text-sm font-bold text-[#263a33]">{stage.label}</p>
              <p className="text-[11px] text-[#7b8883]">{stage.context}</p>
            </div>
            <div className="h-7 overflow-hidden rounded-lg bg-[#edf1ef]">
              <div className="h-full rounded-lg bg-gradient-to-r from-[#163f35] to-[#4d9a7d]" style={{ width: `${width}%` }} />
            </div>
            <div className="flex items-center justify-between gap-2 sm:block sm:text-right">
              <strong className="text-sm text-[#20352e]">{formatNumber(stage.value)}</strong>
              <span className={`ml-2 rounded-full px-1.5 py-0.5 text-[9px] font-black uppercase ${confidenceStyles[stage.confidence]}`}>
                {stage.confidence === "verified" ? "verificado" : stage.confidence === "estimated" ? "estimado" : "observado"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
