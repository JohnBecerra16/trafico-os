# Backlog Priorizado — TRÁFICO OS

> Backlog organizado por fases. Cada fase depende de que la anterior esté validada. No se debe avanzar de fase sin aprobación explícita.

## Fase 0 — Base documental y preparación

- [x] Documentación de producto (visión, filosofía, dominio, alcance, PRD).
- [x] Documentación de datos (taxonomía de eventos, modelo de atribución).
- [x] Documentación de arquitectura (modelo de datos, arquitectura del sistema).
- [x] Documentación de seguridad (línea base de seguridad).
- [x] Backlog priorizado (este documento).
- [x] Resolución de la estructura de repositorio/git detectada (se eliminó el `.git` accidental de nivel `DEV` y se aplanó `trafico-os/trafico-os` a `trafico-os/`, repo único conectado a `github.com/JohnBecerra16/trafico-os`).
- [x] Aprobación explícita del stack técnico propuesto (Next.js + TypeScript + Tailwind + Supabase + Vercel) — aprobado tal cual el 2026-07-16.
- [x] Definición de datos de prueba (dataset ficticio) antes de iniciar desarrollo — ver [data/10-test-data-plan.md](data/10-test-data-plan.md).
- [x] Plan de implementación aprobado para pasar a Fase 1 — Fase 0 cerrada, lista para iniciar Fase 1 (ver detalle de tareas en la sección "Fase 1 — MVP manual" de este documento).

## Fase 1 — MVP manual (sistema nervioso)

- [ ] Configuración base del proyecto (Next.js, TypeScript, Tailwind, Supabase) — requiere aprobación antes de instalar dependencias.
- [ ] Autenticación interna (Supabase Auth — login).
- [ ] Modelo de datos base en Supabase (Campaign, AdSet, Ad, DailyMetric, Lead, WhatsAppMetric, WebinarAttendance, Order/ManualSale, Refund, CampaignNote, CampaignLearning, EventLog).
- [ ] Dashboard básico.
- [ ] CRUD de Campañas.
- [ ] CRUD de Conjuntos de anuncios.
- [ ] CRUD de Anuncios.
- [ ] Registro de métricas diarias (manual).
- [ ] Importación CSV de campañas históricas.
- [ ] Detalle de campaña (vista consolidada).
- [ ] Registro manual de leads reales.
- [ ] Registro manual de clics a WhatsApp.
- [ ] Registro manual de asistencia a webinars.
- [ ] Registro manual de ventas.
- [ ] Registro manual de reembolsos.
- [ ] Reporte automático de cierre de campaña.
- [ ] Notas y aprendizajes por campaña.
- [ ] Carga de datos de prueba.
- [ ] Validación de criterios de aceptación del MVP (ver [product/03-mvp-scope.md](product/03-mvp-scope.md) y [product/04-prd-funcional-mvp.md](product/04-prd-funcional-mvp.md)).

## Fase 2 — Integraciones

- [ ] Integración con Meta Ads (métricas y registros automáticos).
- [ ] Integración con ActiveCampaign (sincronización de leads y estados de CRM).
- [ ] Integración con Hotmart (ventas y reembolsos automáticos).
- [ ] Integración con WhatsApp (clics y entradas reales, vía herramienta de tracking o API disponible).
- [ ] Integración con plataformas de Webinar (Zoom/Meet — registro e inscripción/asistencia automática).
- [ ] Migración progresiva de registros manuales a registros automáticos, manteniendo compatibilidad con datos ya cargados manualmente.

## Fase 3 — Intelligence Layer

- [ ] Campaign Memory: consolidación y consulta estructurada de aprendizajes entre campañas.
- [ ] Decision Engine: diseño funcional detallado y primera implementación de reglas simples.
- [ ] Motor de recomendaciones (basado en reglas + memoria organizacional).
- [ ] Sistema de alertas (fatiga creativa, CPA en aumento, baja asistencia, etc.).
- [ ] Motor de reglas de decisión (`DecisionRule`) configurable.
- [ ] Panel de recomendaciones y alertas para el equipo.

## Fase 4 — Agents & Automation

- [ ] Traffic Agent (análisis y recomendaciones de campañas/anuncios).
- [ ] CRM Agent (análisis de leads y seguimiento comercial).
- [ ] Sales Agent (análisis de ventas y rentabilidad).
- [ ] Webinar Agent (análisis de asistencia y engagement).
- [ ] WhatsApp Agent (análisis de conversación y señales de intención).
- [ ] Community Intelligence Agent (patrones de comunidad/grupos).
- [ ] Analytics Agent (consolidación y reporting inteligente).
- [ ] Flujo de acciones sugeridas (`AgentAction`).
- [ ] Flujo de aprobación de acciones (`ApprovalRequest`).
- [ ] Automatizaciones auditables (`AutomationRule`, `AutomationExecution`), con permisos, límites y reversibilidad.

---

## Notas de priorización

- Ninguna tarea de una fase posterior debe iniciarse antes de completar y validar los criterios de aceptación de la fase anterior.
- La Fase 1 es intencionalmente manual: prioriza la calidad y consistencia del modelo de datos sobre la automatización, para que las fases 2, 3 y 4 se construyan sobre una base sólida.
- Cualquier cambio de prioridad dentro de una fase debe documentarse aquí para mantener este backlog como fuente de verdad.
