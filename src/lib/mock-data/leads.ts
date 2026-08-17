import type { LeadViewModel } from "@/lib/types/view-models";

export const leads: LeadViewModel[] = [
  {
    id: "lead-demo-001",
    campaignId: "lanzamiento-certificacion-demo",
    displayName: "Persona ficticia 01",
    contactHint: "lead.demo+01@example.invalid",
    sourceLabel: "Registro reportado por Meta",
    stage: "reported",
    evidenceLabel: "Pendiente de validación; no cuenta como lead real.",
  },
  {
    id: "lead-demo-002",
    campaignId: "lanzamiento-certificacion-demo",
    displayName: "Persona ficticia 02",
    contactHint: "lead.demo+02@example.invalid",
    sourceLabel: "Landing demo",
    stage: "verified",
    evidenceLabel: "Contacto ficticio validado manualmente.",
  },
  {
    id: "lead-demo-003",
    campaignId: "lanzamiento-certificacion-demo",
    displayName: "Persona ficticia 03",
    contactHint: "lead.demo+03@example.invalid",
    sourceLabel: "Landing demo",
    stage: "prospect",
    evidenceLabel: "Entrada a WhatsApp ficticia confirmada por separado.",
  },
  {
    id: "lead-demo-004",
    campaignId: "lanzamiento-certificacion-demo",
    displayName: "Persona ficticia 04",
    contactHint: "lead.demo+04@example.invalid",
    sourceLabel: "Landing demo",
    stage: "customer",
    evidenceLabel: "Venta demo vinculada con evidencia ficticia.",
  },
  {
    id: "lead-demo-005",
    campaignId: "webinar-emprendimiento-demo",
    displayName: "Persona ficticia 05",
    contactHint: "lead.demo+05@example.invalid",
    sourceLabel: "Formulario demo",
    stage: "discarded",
    evidenceLabel: "Registro ficticio descartado como duplicado.",
  },
];
