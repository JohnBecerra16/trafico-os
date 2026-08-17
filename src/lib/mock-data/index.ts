import type {
  CampaignDetailViewModel,
  FunnelStageViewModel,
  KpiViewModel,
} from "@/lib/types/view-models";
import { ads } from "./ads";
import { campaigns, getCampaignById } from "./campaigns";
import { refunds, sales } from "./commerce";
import { dailyMetrics } from "./metrics";
import { leads } from "./leads";
import { learnings } from "./learnings";
import { closingReports } from "./reports";

export { ads, campaigns, closingReports, dailyMetrics, leads, learnings, refunds, sales };

export const dashboardKpis: KpiViewModel[] = [
  { label: "Inversión demo", value: "$128,460", context: "3 campañas ficticias", change: "+8.4% vs. corte anterior", tone: "neutral" },
  { label: "Leads reales", value: "2,476", context: "de 3,842 reportados", change: "64.4% verificados", tone: "warning" },
  { label: "Ventas registradas", value: "186", context: "con distintos niveles de atribución", change: "No todas son confirmadas", tone: "neutral" },
  { label: "Ingreso neto demo", value: "$1,417,500", context: "$115,700 en reembolsos", change: "Neto, no ingreso bruto", tone: "positive" },
];

export const aggregateFunnel: FunnelStageViewModel[] = [
  { label: "Impresiones", value: 2250900, context: "Reportadas por plataforma", confidence: "observed" },
  { label: "Clics", value: 40760, context: "Clic publicitario", confidence: "observed" },
  { label: "Registros", value: 3842, context: "Aún no equivalen a leads reales", confidence: "observed" },
  { label: "Leads reales", value: 2476, context: "Validados en el escenario demo", confidence: "verified" },
  { label: "Clics a WhatsApp", value: 1627, context: "No equivalen a entradas", confidence: "observed" },
  { label: "Entradas a WhatsApp", value: 1156, context: "Confirmación separada", confidence: "verified" },
  { label: "Asistentes", value: 611, context: "Asistencia verificada", confidence: "verified" },
  { label: "Checkout iniciado", value: 284, context: "Cobertura parcial", confidence: "estimated" },
  { label: "Ventas", value: 186, context: "Atribución con confianza variable", confidence: "verified" },
];

export function getCampaignDetail(id: string): CampaignDetailViewModel | undefined {
  const campaign = getCampaignById(id);
  if (!campaign) return undefined;

  return {
    campaign,
    funnel: [
      { label: "Registros reportados", value: campaign.reportedLeads, context: "Dato de plataforma", confidence: "observed" },
      { label: "Leads reales", value: campaign.verifiedLeads, context: "Validación ficticia", confidence: "verified" },
      { label: "Clics a WhatsApp", value: campaign.whatsappClicks, context: "No equivalen a entradas", confidence: "observed" },
      { label: "Entradas a WhatsApp", value: campaign.whatsappEntries, context: "Confirmadas por separado", confidence: "verified" },
      { label: "Asistentes", value: campaign.attendees, context: "Asistencia ficticia", confidence: "verified" },
      { label: "Checkout iniciado", value: campaign.checkoutStarts, context: "Cobertura parcial demo", confidence: "estimated" },
      { label: "Ventas", value: campaign.sales, context: "Confianza de atribución variable", confidence: "verified" },
    ],
    ads: ads.filter((ad) => ad.campaignId === id),
    learnings: learnings.filter((learning) => learning.campaignId === id),
    questions: [
      "¿Qué evidencia falta para elevar la confianza de atribución?",
      "¿Dónde se pierde más intención entre registro y venta?",
      "¿Qué aprendizaje merece convertirse en una nueva prueba?",
    ],
  };
}
