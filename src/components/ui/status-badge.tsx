import type { CampaignStatus, ReportStatus } from "@/lib/types/view-models";

const campaignConfig: Record<CampaignStatus, { label: string; className: string }> = {
  active: { label: "Activa", className: "bg-[#e1f8ec] text-[#246149] ring-[#bde8d1]" },
  paused: { label: "Pausada", className: "bg-[#fff3d8] text-[#805e20] ring-[#f0d595]" },
  closed: { label: "Cerrada", className: "bg-[#edf0ef] text-[#5b6964] ring-[#d4ddda]" },
};

const reportConfig: Record<ReportStatus, { label: string; className: string }> = {
  preliminary: { label: "Reporte preliminar", className: "bg-[#fff3d8] text-[#805e20] ring-[#f0d595]" },
  final: { label: "Reporte final", className: "bg-[#e5eefb] text-[#315a86] ring-[#c6d9f2]" },
};

function Badge({ label, className }: { label: string; className: string }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-extrabold ring-1 ring-inset ${className}`}>{label}</span>;
}

export function CampaignStatusBadge({ status }: { status: CampaignStatus }) {
  return <Badge {...campaignConfig[status]} />;
}

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return <Badge {...reportConfig[status]} />;
}
