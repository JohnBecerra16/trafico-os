import Link from "next/link";
import { notFound } from "next/navigation";
import { AdPerformanceTable } from "@/components/campaigns/ad-performance-table";
import { FunnelOverview } from "@/components/dashboard/funnel-overview";
import { CoverageMeter } from "@/components/ui/coverage-meter";
import { SectionCard } from "@/components/ui/section-card";
import { CampaignStatusBadge, ReportStatusBadge } from "@/components/ui/status-badge";
import { formatCurrency, formatNumber } from "@/lib/format";
import { campaigns, getCampaignDetail } from "@/lib/mock-data";

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ id: campaign.id }));
}

export default async function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = getCampaignDetail(id);
  if (!detail) notFound();

  const { campaign } = detail;

  return (
    <div className="enter">
      <Link href="/campaigns" className="mb-4 inline-flex text-sm font-black text-[#477466] hover:underline">← Volver a campañas</Link>
      <section className="surface overflow-hidden">
        <div className="fine-grid bg-gradient-to-br from-[#143d32] to-[#235d4c] p-6 text-white sm:p-8">
          <div className="flex flex-wrap gap-2"><CampaignStatusBadge status={campaign.status} /><ReportStatusBadge status={campaign.reportStatus} /></div>
          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.17em] text-[#b9f7d8]">Detalle de campaña · Datos ficticios</p>
              <h1 className="mt-2 max-w-3xl text-3xl font-black tracking-[-0.045em] sm:text-4xl">{campaign.name}</h1>
              <p className="mt-2 text-sm text-white/60">{campaign.objective} · {campaign.periodLabel} · {campaign.ownerLabel}</p>
            </div>
            <div className="w-full max-w-xs rounded-2xl border border-white/10 bg-white/8 p-4"><CoverageMeter value={campaign.dataCoverage} /></div>
          </div>
        </div>
        <div className="grid grid-cols-2 divide-x divide-y divide-[#e5ece9] sm:grid-cols-4 sm:divide-y-0">
          <HeroMetric label="Inversión" value={formatCurrency(campaign.spend)} />
          <HeroMetric label="Ingreso neto" value={formatCurrency(campaign.netRevenue)} />
          <HeroMetric label="Leads reales" value={`${formatNumber(campaign.verifiedLeads)} / ${formatNumber(campaign.reportedLeads)}`} />
          <HeroMetric label="Ventas" value={formatNumber(campaign.sales)} />
        </div>
      </section>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,.6fr)]">
        <SectionCard eyebrow="Recorrido" title="Embudo de campaña" description="Clics, entradas y validaciones permanecen como señales distintas."><FunnelOverview stages={detail.funnel} /></SectionCard>
        <SectionCard eyebrow="Balance" title="Venta bruta vs. neta">
          <div className="space-y-4">
            <MoneyRow label="Venta bruta" value={campaign.grossRevenue} />
            <MoneyRow label="Reembolsos" value={-campaign.refundAmount} warning />
            <div className="border-t border-[#dfe7e3] pt-4"><MoneyRow label="Ingreso neto" value={campaign.netRevenue} strong /></div>
          </div>
          <p className="mt-5 rounded-xl bg-[#eef5f2] p-3 text-xs leading-5 text-[#586b64]">Los reembolsos demo se conservan separados de la venta original.</p>
        </SectionCard>
      </div>

      <SectionCard className="mt-5" eyebrow="Creatividad y negocio" title="Lectura por anuncio" description="Se muestran CPL, calidad y ventas en conjunto. No existe una etiqueta automática de ganador.">
        <AdPerformanceTable ads={detail.ads} />
      </SectionCard>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <SectionCard eyebrow="Memoria inicial" title="Aprendizajes registrados">
          <div className="space-y-3">
            {detail.learnings.length ? detail.learnings.map((learning) => (
              <article key={learning.id} className="rounded-2xl border border-[#e1e8e5] bg-[#fbfcfb] p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.13em] text-[#5b897a]">{learning.category}</p>
                <h3 className="mt-1 text-sm font-black text-[#2a3e37]">{learning.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#67766f]">{learning.detail}</p>
                <p className="mt-2 text-[10px] font-semibold text-[#8a9691]">Evidencia: {learning.evidenceLabel}</p>
              </article>
            )) : <p className="text-sm text-[#74817c]">No hay aprendizajes mock para esta campaña.</p>}
          </div>
        </SectionCard>
        <SectionCard eyebrow="Siguiente conversación" title="Preguntas abiertas" description="No son acciones automáticas ni recomendaciones de IA.">
          <ol className="space-y-3">
            {detail.questions.map((question, index) => (
              <li key={question} className="flex gap-3 rounded-2xl bg-[#eef5f2] p-4 text-sm font-bold leading-6 text-[#395048]"><span className="text-[#55917d]">0{index + 1}</span>{question}</li>
            ))}
          </ol>
        </SectionCard>
      </div>
    </div>
  );
}

function HeroMetric({ label, value }: { label: string; value: string }) {
  return <div className="p-4 sm:p-5"><p className="text-[10px] font-black uppercase tracking-[0.13em] text-[#87938e]">{label}</p><p className="mt-1 text-lg font-black tracking-[-0.03em] text-[#263a33]">{value}</p></div>;
}

function MoneyRow({ label, value, warning = false, strong = false }: { label: string; value: number; warning?: boolean; strong?: boolean }) {
  return <div className="flex items-center justify-between"><span className={`text-sm ${strong ? "font-black text-[#283c35]" : "font-semibold text-[#64736d]"}`}>{label}</span><span className={`${strong ? "text-lg" : "text-sm"} font-black ${warning ? "text-[#b45e4a]" : "text-[#263a33]"}`}>{formatCurrency(value)}</span></div>;
}
