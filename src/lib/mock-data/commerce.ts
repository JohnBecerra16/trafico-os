import type { RefundViewModel, SaleViewModel } from "@/lib/types/view-models";

export const sales: SaleViewModel[] = [
  { id: "sale-demo-001", campaignId: "lanzamiento-certificacion-demo", leadId: "lead-demo-004", amount: 12800, dateLabel: "12 jul 2026", confidence: "confirmed", evidenceLabel: "Lead y campaña ficticios coinciden." },
  { id: "sale-demo-002", campaignId: "lanzamiento-certificacion-demo", leadId: "lead-demo-003", amount: 12800, dateLabel: "13 jul 2026", confidence: "high", evidenceLabel: "Campaña conocida; anuncio sin confirmar." },
  { id: "sale-demo-003", campaignId: "webinar-emprendimiento-demo", leadId: null, amount: 10700, dateLabel: "16 jul 2026", confidence: "probable", evidenceLabel: "Mención ficticia del webinar, sin lead exacto." },
  { id: "sale-demo-004", campaignId: "bootcamp-historico-demo", leadId: null, amount: 15200, dateLabel: "15 jun 2026", confidence: "estimated", evidenceLabel: "Solo coincide el periodo demo." },
  { id: "sale-demo-005", campaignId: null, leadId: null, amount: 9800, dateLabel: "18 jul 2026", confidence: "unattributed", evidenceLabel: "Sin evidencia ficticia suficiente; no se fuerza atribución." },
];

export const refunds: RefundViewModel[] = [
  { id: "refund-demo-001", saleId: "sale-demo-001", amount: 3200, dateLabel: "15 jul 2026", kind: "partial" },
  { id: "refund-demo-002", saleId: "sale-demo-004", amount: 15200, dateLabel: "21 jun 2026", kind: "total" },
];
