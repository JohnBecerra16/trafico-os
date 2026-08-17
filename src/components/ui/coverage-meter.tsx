import { formatPercent } from "@/lib/format";

export function CoverageMeter({ value, compact = false }: { value: number; compact?: boolean }) {
  const color = value >= 90 ? "bg-[#3f8d70]" : value >= 80 ? "bg-[#d3a13e]" : "bg-[#df755e]";
  return (
    <div className={compact ? "min-w-24" : "w-full"}>
      <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#64736d]">
        {!compact && <span>Cobertura</span>}
        <span>{formatPercent(value)}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[#e8eeeb]">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
