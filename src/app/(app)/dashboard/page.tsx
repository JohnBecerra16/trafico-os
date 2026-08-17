import Link from "next/link";
import { CampaignCard } from "@/components/campaigns/campaign-card";
import { FunnelOverview } from "@/components/dashboard/funnel-overview";
import { MetricCard } from "@/components/dashboard/metric-card";
import { TrendChart } from "@/components/dashboard/trend-chart";
import { PageHeading } from "@/components/ui/page-heading";
import { SectionCard } from "@/components/ui/section-card";
import { aggregateFunnel, campaigns, dailyMetrics, dashboardKpis } from "@/lib/mock-data";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const activeMetrics = dailyMetrics.filter((metric) => metric.campaignId === "lanzamiento-certificacion-demo");

  return (
    <div className="enter">
      <PageHeading
        eyebrow="Visión ejecutiva · Datos ficticios"
        title="Del tráfico a la decisión, sin perder el contexto."
        description="Una lectura inicial del negocio que separa volumen, evidencia y resultado. Ninguna tarjeta representa datos reales de CEFIN."
        action={<span className="w-fit rounded-full border border-[#cfe1da] bg-white px-3 py-2 text-xs font-bold text-[#41675a]">Periodo demo · 3 campañas</span>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardKpis.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,.7fr)]">
        <SectionCard eyebrow="Señal en el tiempo" title="Leads reales validados" description="La visualización usa fixtures diarios y no consulta una fuente externa.">
          <TrendChart metrics={activeMetrics} />
        </SectionCard>
        <SectionCard eyebrow="Calidad antes que volumen" title="Cobertura de datos">
          <div className="space-y-5">
            <CoverageRow label="Campañas" value="3 / 3" width={100} tone="green" />
            <CoverageRow label="Leads verificados" value="64.4%" width={64} tone="amber" />
            <CoverageRow label="Asistencia" value="78%" width={78} tone="amber" />
            <CoverageRow label="Ventas con evidencia" value="72%" width={72} tone="amber" />
          </div>
          <p className="mt-6 rounded-xl bg-[#fff7e7] p-3 text-xs leading-5 text-[#735d34]">La cobertura insuficiente debe reducir la confianza de una lectura, no ocultarse.</p>
        </SectionCard>
      </div>

      <SectionCard className="mt-5" eyebrow="Recorrido consolidado" title="Embudo comercial demostrativo" description="Cada etapa conserva su significado: registro no equivale a lead real y clic a WhatsApp no equivale a entrada.">
        <FunnelOverview stages={aggregateFunnel} />
      </SectionCard>

      <div className="mt-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.17em] text-[#5c8a7b]">Actividad</p>
          <h2 className="mt-1 text-2xl font-black tracking-[-0.04em] text-[#1a2c27]">Campañas en contexto</h2>
        </div>
        <Link href="/campaigns" className="text-sm font-black text-[#39715e] hover:underline">Ver todas →</Link>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        {campaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)}
      </div>

      <SectionCard className="mt-5 fine-grid" eyebrow="Criterio humano" title="Preguntas para la siguiente decisión" description="Son preguntas de análisis, no recomendaciones automáticas.">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            "¿Qué diferencia a los anuncios que convierten en venta, no solo en registro?",
            "¿Dónde se pierde intención entre WhatsApp, asistencia y checkout?",
            "¿Qué evidencia falta antes de mover presupuesto?",
          ].map((question, index) => (
            <div key={question} className="rounded-2xl border border-[#dfe8e4] bg-white/80 p-4">
              <span className="grid size-7 place-items-center rounded-lg bg-[#163f35] text-[11px] font-black text-white">0{index + 1}</span>
              <p className="mt-3 text-sm font-bold leading-6 text-[#30443d]">{question}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function CoverageRow({ label, value, width, tone }: { label: string; value: string; width: number; tone: "green" | "amber" }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs font-bold text-[#53645d]"><span>{label}</span><span>{value}</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-[#e8eeeb]"><div className={`h-full rounded-full ${tone === "green" ? "bg-[#3f8d70]" : "bg-[#d3a13e]"}`} style={{ width: `${width}%` }} /></div>
    </div>
  );
}
