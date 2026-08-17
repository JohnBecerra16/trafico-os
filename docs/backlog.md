# Backlog Priorizado — TRÁFICO OS

> Backlog organizado por fases. Cada fase depende de que la anterior esté validada. No se debe avanzar de fase sin aprobación explícita.

## Fase 0 — Base documental y preparación

La base documental existe y permite avanzar con el esqueleto técnico. Sin embargo, la taxonomía de eventos, el modelo de atribución y el modelo de datos siguen siendo **propuestas conceptuales**: no representan todavía un esquema definitivo ni autorizan la creación de persistencia.

- [x] Documentación de producto (visión, filosofía, dominio, alcance, PRD).
- [x] Documentación conceptual de datos (taxonomía de eventos y propuesta inicial de atribución).
- [x] Documentación conceptual de arquitectura (modelo de datos de alto nivel y arquitectura del sistema).
- [x] Documentación de seguridad (línea base de seguridad).
- [x] Backlog priorizado (este documento).
- [x] Resolución de la estructura de repositorio/git detectada (se eliminó el `.git` accidental de nivel `DEV` y se aplanó `trafico-os/trafico-os` a `trafico-os/`, repo único conectado a `github.com/JohnBecerra16/trafico-os`).
- [x] Aprobación explícita del stack técnico propuesto (Next.js + TypeScript + Tailwind + Supabase + Vercel) — aprobado tal cual el 2026-07-16.
- [x] Definición de datos de prueba (dataset ficticio) antes de iniciar desarrollo — ver [data/10-test-data-plan.md](data/10-test-data-plan.md).
- [x] Reconciliación del alcance técnico en dos etapas: Fase 1A sin persistencia definitiva y Fase 1B condicionada a la aprobación del modelo de datos.
- [ ] Aprobar el modelo de datos y atribución definitivo en el chat/documento **“01 — Modelo de Datos y Atribución”**. Este pendiente no bloquea la Fase 1A, pero sí bloquea la Fase 1B.

## Fase 1A — Esqueleto técnico con mocks

- [ ] Configuración base del proyecto (Next.js, TypeScript, App Router, Tailwind y calidad estática) — requiere aprobación antes de instalar dependencias.
- [ ] Estructura limpia por rutas, componentes y funcionalidades, sin tipos derivados de una base de datos.
- [ ] Contrato de variables públicas en `.env.example`, sin secretos ni `SUPABASE_SERVICE_ROLE_KEY`.
- [ ] Preparación conceptual de Supabase Auth para SSR, usando `proxy.ts` si se mantiene Next.js 16 y sin tabla `profiles` definitiva.
- [ ] Layout interno y navegación base.
- [ ] Dashboard inicial con datos mock claramente identificados.
- [ ] Módulo visual de campañas con datos mock, sin CRUD persistente.
- [ ] Vista visual de detalle de campaña con datos mock.
- [ ] Módulo visual de reporte de cierre con datos mock.
- [ ] View models de UI y fixtures ficticios separados del futuro modelo de persistencia.
- [ ] Estados visuales mínimos: carga, vacío, error y no encontrado.
- [ ] Documentación técnica inicial y límites de la Fase 1A.
- [ ] Validación de lint, tipos, pruebas del esqueleto y build.

**Fuera de la Fase 1A:** persistencia real, migraciones, tablas, SQL, seeds, CRUD funcional, importación CSV, autenticación operativa, datos reales, integraciones, recomendaciones, agentes y automatizaciones.

## Fase 1B — MVP manual persistente

> Esta fase solo puede comenzar después de aprobar el modelo definitivo en **“01 — Modelo de Datos y Atribución”** y documentar las decisiones pendientes de seguridad, granularidad, auditoría y atribución.

- [ ] Traducir el modelo aprobado a un esquema persistente y revisable.
- [ ] Configurar Supabase para desarrollo y producción con separación de entornos.
- [ ] Implementar autenticación interna con Supabase Auth, sin registro público.
- [ ] Definir perfiles, roles y políticas RLS solo si el modelo aprobado los requiere.
- [ ] Crear y revisar migraciones del modelo aprobado.
- [ ] Implementar CRUD de Campañas, Conjuntos de anuncios y Anuncios.
- [ ] Implementar métricas diarias e importación CSV con validación previa.
- [ ] Implementar registros manuales de leads reales, WhatsApp, asistencia, ventas y reembolsos.
- [ ] Implementar notas y aprendizajes por campaña.
- [ ] Conectar el dashboard y el detalle de campaña a datos persistentes.
- [ ] Implementar el reporte de cierre de campaña con reglas aprobadas de cálculo y versionado.
- [ ] Cargar datos ficticios en un entorno no productivo mediante un mecanismo aprobado y repetible.
- [ ] Validar los criterios de aceptación del MVP (ver [product/03-mvp-scope.md](product/03-mvp-scope.md) y [product/04-prd-funcional-mvp.md](product/04-prd-funcional-mvp.md)).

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

- La Fase 1A puede avanzar con mocks sin resolver todavía la persistencia; sus view models no deben convertirse por defecto en entidades de base de datos.
- La Fase 1B no puede comenzar hasta aprobar el modelo definitivo en **“01 — Modelo de Datos y Atribución”**.
- La Fase 1B es intencionalmente manual: prioriza la calidad y consistencia del modelo de datos sobre la automatización, para que las fases 2, 3 y 4 se construyan sobre una base sólida.
- Integraciones reales, Decision Engine, recomendaciones, agentes y automatizaciones permanecen fuera de las Fases 1A y 1B.
- Cualquier cambio de prioridad dentro de una fase debe documentarse aquí para mantener este backlog como fuente de verdad.
