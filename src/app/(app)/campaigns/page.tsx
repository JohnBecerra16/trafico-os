import { CampaignCard } from "@/components/campaigns/campaign-card";
import { CampaignTable } from "@/components/campaigns/campaign-table";
import { PageHeading } from "@/components/ui/page-heading";
import { SectionCard } from "@/components/ui/section-card";
import { campaigns } from "@/lib/mock-data";

export const metadata = { title: "Campañas" };

export default function CampaignsPage() {
  return (
    <div className="enter">
      <PageHeading
        eyebrow="Campaign intelligence · Mock"
        title="Campañas con resultado de negocio visible."
        description="La lectura combina inversión, registros, validación, ventas y reembolsos ficticios. El CPL nunca se usa solo para declarar un ganador."
      />

      <div className="mb-5 flex flex-wrap gap-2" aria-label="Filtros visuales no operativos">
        {[
          ["Todas", "3"],
          ["Activas", "1"],
          ["Pausadas", "1"],
          ["Cerradas", "1"],
        ].map(([label, count], index) => (
          <span key={label} className={`rounded-full px-3 py-2 text-xs font-extrabold ${index === 0 ? "bg-[#163f35] text-white" : "border border-[#d8e2de] bg-white text-[#63736d]"}`}>{label} <span className="ml-1 opacity-60">{count}</span></span>
        ))}
      </div>

      <div className="grid gap-4 lg:hidden">
        {campaigns.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />)}
      </div>
      <SectionCard className="hidden lg:block" eyebrow="Portafolio demo" title="Lectura comparativa" description="Filtros y acciones son únicamente visuales durante la Fase 1A.">
        <CampaignTable campaigns={campaigns} />
      </SectionCard>
    </div>
  );
}
