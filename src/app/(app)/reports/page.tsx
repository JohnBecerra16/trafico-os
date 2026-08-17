import { ReportCard } from "@/components/reports/report-card";
import { PageHeading } from "@/components/ui/page-heading";
import { SectionCard } from "@/components/ui/section-card";
import { closingReports } from "@/lib/mock-data";

export const metadata = { title: "Reportes de cierre" };

export default function ReportsPage() {
  return (
    <div className="enter">
      <PageHeading
        eyebrow="Cierre de campaña · Mock"
        title="Cerrar no es resumir: es conservar lo aprendido."
        description="Los reportes ficticios separan resultados, cobertura, riesgos y preguntas. No se calculan desde una base de datos ni generan acciones automáticas."
      />
      <div className="grid gap-5 xl:grid-cols-2">
        {closingReports.map((report) => <ReportCard key={report.id} report={report} />)}
      </div>
      <SectionCard className="mt-5 fine-grid" eyebrow="Lectura responsable" title="Cómo interpretar estos reportes">
        <div className="grid gap-3 md:grid-cols-3">
          <Principle number="01" title="Dato" text="Describe lo observado o registrado, con fuente y cobertura visibles." />
          <Principle number="02" title="Interpretación" text="Conecta señales, pero conserva incertidumbre y contexto." />
          <Principle number="03" title="Decisión" text="Pertenece al equipo. La Fase 1A no recomienda ni ejecuta acciones." />
        </div>
      </SectionCard>
    </div>
  );
}

function Principle({ number, title, text }: { number: string; title: string; text: string }) {
  return <article className="rounded-2xl border border-[#dde7e3] bg-white/85 p-5"><span className="text-[10px] font-black tracking-[0.16em] text-[#59917e]">{number}</span><h3 className="mt-3 font-black text-[#293e36]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#697871]">{text}</p></article>;
}
