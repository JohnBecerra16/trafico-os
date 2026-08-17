import Link from "next/link";
import { CoverageMeter } from "@/components/ui/coverage-meter";
import { ReportStatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { ClosingReportViewModel } from "@/lib/types/view-models";

export function ReportCard({ report }: { report: ClosingReportViewModel }) {
  return (
    <article className="surface overflow-hidden">
      <div className="border-b border-[#e1e9e5] bg-gradient-to-br from-white to-[#eef7f3] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ReportStatusBadge status={report.status} />
          <span className="text-xs font-semibold text-[#7d8a85]">{report.generatedLabel}</span>
        </div>
        <h2 className="mt-4 text-xl font-black tracking-[-0.035em] text-[#1a2c27]">{report.campaignName}</h2>
        <p className="mt-1 text-sm text-[#72807b]">{report.periodLabel}</p>
        <div className="mt-5"><CoverageMeter value={report.dataCoverage} /></div>
      </div>
      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <ReportMetric label="Inversión" value={formatCurrency(report.spend)} />
          <ReportMetric label="Ingreso neto" value={formatCurrency(report.netRevenue)} />
          <ReportMetric label="Leads reales" value={formatNumber(report.verifiedLeads)} />
          <ReportMetric label="Ventas" value={formatNumber(report.sales)} />
        </div>
        <div className="mt-5 border-t border-[#e8eeeb] pt-4">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#84918c]">Observación principal</p>
          <p className="mt-2 text-sm leading-6 text-[#4f625b]">{report.observations[0]}</p>
        </div>
        <Link href={`/campaigns/${report.campaignId}`} className="mt-5 inline-flex font-black text-[#34715c] hover:underline">Ver contexto de campaña →</Link>
      </div>
    </article>
  );
}

function ReportMetric({ label, value }: { label: string; value: string }) {
  return <div><p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#84918c]">{label}</p><p className="mt-1 text-sm font-extrabold text-[#263a33]">{value}</p></div>;
}
