import type { LearningViewModel } from "@/lib/types/view-models";

export const learnings: LearningViewModel[] = [
  { id: "learning-demo-001", campaignId: "lanzamiento-certificacion-demo", category: "repeat", title: "Repetir claridad del primer hook", detail: "El video explica el problema antes de presentar la oferta.", evidenceLabel: "Lectura demo basada en ventas verificadas y feedback ficticio." },
  { id: "learning-demo-002", campaignId: "lanzamiento-certificacion-demo", category: "test", title: "Probar una variante para público frío", detail: "Separar el mensaje de control financiero del mensaje de crecimiento.", evidenceLabel: "Hipótesis demo; todavía no es recomendación automática." },
  { id: "learning-demo-003", campaignId: "webinar-emprendimiento-demo", category: "stop", title: "Detener expansión hasta revisar asistencia", detail: "El volumen de registro no se traduce proporcionalmente en asistentes.", evidenceLabel: "Cruce demo de registros, entradas y asistencia." },
  { id: "learning-demo-004", campaignId: "webinar-emprendimiento-demo", category: "objection", title: "Objeción: falta de tiempo", detail: "Participantes ficticios mencionaron dificultad para asistir en vivo.", evidenceLabel: "Notas cualitativas ficticias del equipo CRM." },
  { id: "learning-demo-005", campaignId: "bootcamp-historico-demo", category: "operation", title: "Documentar reembolsos parciales", detail: "El reporte debe separar venta bruta, devolución y neto.", evidenceLabel: "Caso límite incluido en el dataset demo." },
];
