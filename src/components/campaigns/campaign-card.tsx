import Link from "next/link";
import { CoverageMeter } from "@/components/ui/coverage-meter";
import { CampaignStatusBadge, ReportStatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { CampaignSummaryViewModel } from "@/lib/types/view-models";

export function CampaignCard({ campaign }: { campaign: CampaignSummaryViewModel }) {
  return (
    <article className="surface group p-5 transition hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(21,35,31,.09)]">
      <div className="flex flex-wrap items-center gap-2">
        <CampaignStatusBadge status={campaign.status} />
        <ReportStatusBadge status={campaign.reportStatus} />
      </div>
      <h2 className="mt-4 text-lg font-black tracking-[-0.03em] text-[#1a2c27]">{campaign.name}</h2>
      <p className="mt-1 text-xs text-[#71807a]">{campaign.objective} · {campaign.periodLabel}</p>
      <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[#e2e9e6] py-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#84918c]">Inversión</p>
          <p className="mt-1 text-sm font-extrabold text-[#263a33]">{formatCurrency(campaign.spend)}</p>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#84918c]">Ingreso neto</p>
          <p className="mt-1 text-sm font-extrabold text-[#263a33]">{formatCurrency(campaign.netRevenue)}</p>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#84918c]">Leads reales</p>
          <p className="mt-1 text-sm font-extrabold text-[#263a33]">{formatNumber(campaign.verifiedLeads)} <span className="font-medium text-[#8a9691]">/ {formatNumber(campaign.reportedLeads)}</span></p>
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#84918c]">Ventas</p>
          <p className="mt-1 text-sm font-extrabold text-[#263a33]">{formatNumber(campaign.sales)}</p>
        </div>
      </div>
      <div className="mt-4"><CoverageMeter value={campaign.dataCoverage} /></div>
      <Link href={`/campaigns/${campaign.id}`} className="mt-5 flex items-center justify-between rounded-xl bg-[#eff5f2] px-3.5 py-3 text-sm font-bold text-[#285b4b] transition group-hover:bg-[#163f35] group-hover:text-white">
        Abrir lectura de campaña <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
