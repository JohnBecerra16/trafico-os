import type { ClosingReportViewModel } from "@/lib/types/view-models";

export const closingReports: ClosingReportViewModel[] = [
  {
    id: "report-demo-preliminary",
    campaignId: "lanzamiento-certificacion-demo",
    campaignName: "[DEMO] Certificación Financiera",
    status: "preliminary",
    periodLabel: "01–21 jul 2026",
    generatedLabel: "Corte ficticio: 17 jul 2026",
    dataCoverage: 86,
    spend: 58420,
    grossRevenue: 826400,
    refundAmount: 54900,
    netRevenue: 771500,
    reportedLeads: 1680,
    verifiedLeads: 1048,
    sales: 84,
    observations: [
      "Los registros reportados y los leads verificados se muestran por separado.",
      "El video concentra ventas verificadas, pero el efecto de remarketing sigue abierto.",
      "El neto ya descuenta reembolsos ficticios registrados hasta el corte.",
    ],
    risks: [
      "Cobertura incompleta de asistencia y checkout.",
      "El periodo aún está activo; los indicadores pueden cambiar.",
    ],
    nextQuestions: [
      "¿Qué parte de las ventas tuvo contacto previo con otra campaña?",
      "¿La diferencia entre clic y entrada a WhatsApp cambia por creativo?",
    ],
  },
  {
    id: "report-demo-final",
    campaignId: "bootcamp-historico-demo",
    campaignName: "[DEMO] Bootcamp Planeación 2026",
    status: "final",
    periodLabel: "03–16 jun 2026",
    generatedLabel: "Cierre ficticio: 20 jun 2026",
    dataCoverage: 98,
    spend: 30360,
    grossRevenue: 492800,
    refundAmount: 60800,
    netRevenue: 432000,
    reportedLeads: 750,
    verifiedLeads: 606,
    sales: 82,
    observations: [
      "La cobertura ficticia permite leer el embudo casi completo.",
      "Los reembolsos se conservan separados de las ventas originales.",
      "El reporte final consolida observaciones, no genera recomendaciones automáticas.",
    ],
    risks: [
      "La atribución histórica continúa dependiendo de evidencia manual ficticia.",
    ],
    nextQuestions: [
      "¿Qué aprendizaje debe convertirse en hipótesis para la siguiente campaña?",
      "¿Qué campos faltaron en la carga histórica y deben exigirse en el futuro?",
    ],
  },
];
