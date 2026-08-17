import Link from "next/link";
import { CampaignStatusBadge, ReportStatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { CampaignSummaryViewModel } from "@/lib/types/view-models";

export function CampaignTable({ campaigns }: { campaigns: CampaignSummaryViewModel[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[920px] border-separate border-spacing-0 text-left">
        <thead>
          <tr className="text-[10px] font-black uppercase tracking-[0.13em] text-[#84918c]">
            <th className="border-b border-[#dfe7e3] px-3 pb-3">Campaña</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3">Estado</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3 text-right">Inversión</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3 text-right">Leads reales</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3 text-right">Ventas</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3 text-right">Neto</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3">Reporte</th>
            <th className="border-b border-[#dfe7e3] px-3 pb-3" />
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id} className="group text-sm">
              <td className="border-b border-[#edf1ef] px-3 py-4">
                <p className="font-extrabold text-[#243831]">{campaign.name}</p>
                <p className="mt-1 text-xs text-[#82908a]">{campaign.objective} · {campaign.periodLabel}</p>
              </td>
              <td className="border-b border-[#edf1ef] px-3 py-4"><CampaignStatusBadge status={campaign.status} /></td>
              <td className="border-b border-[#edf1ef] px-3 py-4 text-right font-bold text-[#30443d]">{formatCurrency(campaign.spend)}</td>
              <td className="border-b border-[#edf1ef] px-3 py-4 text-right font-bold text-[#30443d]">{formatNumber(campaign.verifiedLeads)}</td>
              <td className="border-b border-[#edf1ef] px-3 py-4 text-right font-bold text-[#30443d]">{formatNumber(campaign.sales)}</td>
              <td className="border-b border-[#edf1ef] px-3 py-4 text-right font-bold text-[#30443d]">{formatCurrency(campaign.netRevenue)}</td>
              <td className="border-b border-[#edf1ef] px-3 py-4"><ReportStatusBadge status={campaign.reportStatus} /></td>
              <td className="border-b border-[#edf1ef] px-3 py-4 text-right"><Link href={`/campaigns/${campaign.id}`} className="font-black text-[#39715e] hover:underline">Ver →</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
