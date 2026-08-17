import { PageHeading } from "@/components/ui/page-heading";
import { SectionCard } from "@/components/ui/section-card";
import { ads, campaigns, dailyMetrics, leads, learnings, refunds, sales } from "@/lib/mock-data";

export const metadata = { title: "Datos demo" };

const fixtureGroups = [
  { label: "Campañas", count: campaigns.length, note: "Activa, pausada y cerrada" },
  { label: "Anuncios", count: ads.length, note: "Video, imagen y carrusel" },
  { label: "Métricas diarias", count: dailyMetrics.length, note: "Series ficticias por campaña" },
  { label: "Leads de muestra", count: leads.length, note: "Incluye reportado, real y descartado" },
  { label: "Ventas", count: sales.length, note: "Cinco niveles de atribución" },
  { label: "Reembolsos", count: refunds.length, note: "Parcial y total" },
  { label: "Aprendizajes", count: learnings.length, note: "Repetir, detener, probar y documentar" },
];

export default function MockDataPage() {
  return (
    <div className="enter">
      <PageHeading
        eyebrow="Transparencia del prototipo"
        title="Nada de lo que ves aquí pertenece a una persona o campaña real."
        description="Los fixtures existen para validar navegación, jerarquía visual y lenguaje de negocio. No anticipan el esquema definitivo que se resolverá en “01 — Modelo de Datos y Atribución”."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {fixtureGroups.map((group) => (
          <article key={group.label} className="surface p-5">
            <p className="text-3xl font-black tracking-[-0.05em] text-[#183f34]">{group.count}</p>
            <h2 className="mt-2 text-sm font-black text-[#30443d]">{group.label}</h2>
            <p className="mt-1 text-xs leading-5 text-[#76837e]">{group.note}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <SectionCard eyebrow="Garantías de Fase 1A" title="Qué sí representan">
          <ul className="space-y-3 text-sm leading-6 text-[#53665e]">
            <Check>Necesidades visuales de dashboard, campañas y reportes.</Check>
            <Check>Diferencias semánticas importantes del funnel.</Check>
            <Check>Casos límite ficticios para revisar la experiencia.</Check>
            <Check>View models consumibles por componentes de UI.</Check>
          </ul>
        </SectionCard>
        <SectionCard eyebrow="Límite explícito" title="Qué no representan">
          <ul className="space-y-3 text-sm leading-6 text-[#53665e]">
            <Cross>Tablas, columnas o relaciones definitivas.</Cross>
            <Cross>Datos reales de CEFIN, clientes o campañas.</Cross>
            <Cross>Resultados que justifiquen mover presupuesto.</Cross>
            <Cross>Una conexión operativa con Supabase o plataformas externas.</Cross>
          </ul>
        </SectionCard>
      </div>
      <SectionCard className="mt-5 fine-grid" eyebrow="Principio del producto" title="Observar → Recomendar → Aprobar → Automatizar">
        <p className="max-w-3xl text-sm leading-7 text-[#65756f]">Este prototipo está únicamente en el primer paso: observar cómo debería organizarse la información. No recomienda, aprueba ni automatiza nada.</p>
      </SectionCard>
    </div>
  );
}

function Check({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-3"><span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#dff7ea] text-[10px] font-black text-[#347359]">✓</span>{children}</li>;
}

function Cross({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-3"><span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#ffe8e1] text-[10px] font-black text-[#a95b47]">×</span>{children}</li>;
}
