# 07 — Modelo de Datos (Alto Nivel)

> Propuesta conceptual de entidades y relaciones. **No se crean migraciones ni tablas todavía.** Este documento es la base para diseñar el esquema real cuando se apruebe avanzar a implementación.

## Cómo leer este documento

Cada entidad incluye: propósito, campos sugeridos a alto nivel, relaciones principales, y si pertenece al **MVP 1** o a una **fase futura**. Las entidades futuras se documentan ahora para que el modelo de datos del MVP 1 no tenga que rediseñarse cuando lleguen.

---

## Entidades del MVP 1

### `User`
Usuario interno de CEFIN con acceso al sistema.
- Campos: nombre, correo, rol (preparado para diferenciación futura), estado (activo/inactivo).
- Relaciones: crea/edita campañas, registra eventos manuales, escribe notas.

### `Campaign`
Campaña publicitaria con un objetivo comercial.
- Campos: nombre, objetivo, oferta asociada, funnel asociado, fecha de inicio, fecha de cierre, estado, presupuesto planeado.
- Relaciones: tiene muchos AdSet, Lead, WhatsAppMetric, WebinarAttendance, ManualSale/Order, Refund, CampaignNote, CampaignLearning.

### `Funnel`
Secuencia de pasos del recorrido del cliente para una campaña u oferta.
- Campos: nombre, descripción, pasos definidos (texto libre o lista simple en el MVP).
- Relaciones: pertenece a una o varias Campaign; asociado a una Offer.

### `Offer`
Oferta comercial (producto o servicio que se vende).
- Campos: nombre, precio, descripción.
- Relaciones: asociada a Campaign y Funnel; referenciada por Order/ManualSale.

### `AdSet`
Conjunto de anuncios dentro de una campaña.
- Campos: nombre, público objetivo (texto libre en el MVP), estado.
- Relaciones: pertenece a una Campaign; tiene muchos Ad.

### `Ad`
Anuncio individual.
- Campos: nombre, formato, hook/copy, estado.
- Relaciones: pertenece a un AdSet; tiene muchos DailyMetric; puede vincularse a un CreativeProfile.

### `CreativeProfile`
Perfil descriptivo de la pieza creativa (para análisis futuro de patrones creativos).
- Campos: tipo de hook, tono, formato, duración (si aplica).
- Relaciones: asociado 1 a 1 (o 1 a muchos) con Ad.
- Nota: en el MVP 1 puede quedar como estructura mínima/opcional; su explotación real es de fase futura (Campaign Memory).

### `DailyMetric`
Métrica diaria de un anuncio.
- Campos: fecha, gasto, impresiones, clics, registros (leads reportados por la plataforma).
- Relaciones: pertenece a un Ad.
- Restricción importante: única por combinación (Ad, fecha) — no se permite duplicar el mismo anuncio en la misma fecha.

### `Lead`
Persona que dejó datos de contacto.
- Campos: nombre, contacto (correo/teléfono), fuente, estado (registrado / validado / prospecto / cliente), campaña de origen, anuncio de origen (opcional).
- Relaciones: pertenece a una Campaign (y opcionalmente a un Ad); puede generar Order/ManualSale.

### `WhatsAppMetric`
Registro agregado (o individual) de clics/entradas a WhatsApp.
- Campos: campaña, fecha, cantidad de clics, cantidad de entradas reales (si se conoce).
- Relaciones: pertenece a una Campaign.

### `WebinarAttendance`
Registro de asistencia a un webinar asociado a una campaña.
- Campos: campaña, webinar (nombre/fecha), cantidad de inscritos (si se conoce), cantidad de asistentes.
- Relaciones: pertenece a una Campaign.

### `Order`
Venta confirmada (entidad general de venta, usada también por integraciones futuras como Hotmart).
- Campos: monto, oferta, fecha, lead asociado (opcional), campaña de origen, estado de atribución, fuente (manual / integración futura).
- Relaciones: pertenece a una Campaign; puede tener Refund asociados; puede vincularse a un Lead.

### `ManualSale`
Especialización de venta registrada manualmente en el MVP 1 (puede modelarse como el mismo `Order` con `fuente = manual`, documentado aquí como concepto separado por claridad funcional).
- Campos: los mismos que Order, más un campo de justificación/evidencia de atribución.
- Relaciones: igual que Order.

### `Refund`
Reembolso de una venta.
- Campos: venta original, monto reembolsado, fecha, motivo (opcional).
- Relaciones: pertenece a una Order/ManualSale. No existe sin una venta previa.

### `CampaignNote`
Nota libre asociada a una campaña.
- Campos: texto, autor, fecha, categoría (opcional).
- Relaciones: pertenece a una Campaign.

### `CampaignLearning`
Aprendizaje estructurado asociado a una campaña (base de la Campaign Memory).
- Campos: tipo de aprendizaje (qué repetir / qué detener / qué probar / objeción / error operativo), texto, autor, fecha.
- Relaciones: pertenece a una Campaign; en fase futura, se consulta de forma agregada entre campañas por el Decision Engine.

### `EventLog`
Registro histórico de eventos del sistema (ver [05-event-taxonomy.md](../data/05-event-taxonomy.md)).
- Campos: tipo de evento, entidad relacionada, datos del evento, fuente, nivel de confianza, timestamp, usuario (si aplica).
- Relaciones: puede referenciar a cualquier entidad del sistema (Campaign, Lead, Order, etc.).
- Consideración de auditoría: este es el registro base para trazabilidad; no debe editarse ni borrarse, solo agregarse (append-only).

---

## Entidades preparadas para fases futuras

### `AttributionTouch`
Registro de un punto de contacto individual entre un lead y una campaña/anuncio, para soportar modelos de atribución más avanzados (multi-touch).
- Campos: lead, campaña, anuncio, tipo de touch, timestamp, canal.
- Fase: futura (integraciones + Decision Engine).

### `Recommendation`
Sugerencia generada por el Decision Engine o un agente.
- Campos: entidad afectada, texto de recomendación, evidencia asociada, regla/modelo de origen, nivel de confianza, estado (nueva / revisada / descartada / convertida en acción).
- Fase: futura.

### `Alert`
Aviso generado por el sistema sobre una condición relevante.
- Campos: entidad afectada, condición detectada, severidad, estado (activa / atendida / descartada).
- Fase: futura.

### `DecisionRule`
Regla de negocio configurada que alimenta al Decision Engine (ej. criterios para sugerir escalar presupuesto).
- Campos: nombre, condición, acción sugerida asociada, activa/inactiva.
- Fase: futura.

### `ApprovalRequest`
Solicitud de aprobación humana sobre una acción sugerida.
- Campos: acción sugerida, recomendación de origen, usuario solicitado, estado (pendiente / aprobada / rechazada), fecha de resolución.
- Fase: futura.

### `AgentAction`
Acción propuesta o ejecutada por un agente de inteligencia.
- Campos: agente de origen, tipo de acción, entidad afectada, estado (sugerida / aprobada / ejecutada / rechazada).
- Fase: futura.

### `AutomationRule`
Regla de automatización aprobada que puede ejecutarse sin intervención humana directa.
- Campos: nombre, condición, acción, permisos requeridos, activa/inactiva, historial de cambios.
- Fase: futura (Fase 4 — Agents & Automation).

### `AutomationExecution`
Registro de cada ejecución de una AutomationRule.
- Campos: regla ejecutada, resultado, timestamp, entidad afectada, registro de auditoría completo.
- Fase: futura. Debe ser append-only por razones de auditoría.

---

## Relaciones principales (resumen)

```
Campaign 1—N AdSet 1—N Ad 1—N DailyMetric
Campaign 1—N Lead
Campaign 1—N WhatsAppMetric
Campaign 1—N WebinarAttendance
Campaign 1—N Order/ManualSale 1—N Refund
Campaign 1—N CampaignNote
Campaign 1—N CampaignLearning
Lead 1—N Order (opcional)
Ad 1—1 CreativeProfile (opcional)
* —N EventLog (cualquier entidad genera eventos)

[Fase futura]
Lead 1—N AttributionTouch
* —N Recommendation, Alert
Recommendation 1—1 ApprovalRequest (opcional)
ApprovalRequest 1—1 AgentAction (opcional)
AutomationRule 1—N AutomationExecution
```

## Índices y restricciones importantes (a considerar en el diseño real)

- `DailyMetric`: restricción única (Ad, fecha).
- `Lead`: índice por campaña y por estado, para consultas rápidas del dashboard.
- `Order`/`ManualSale`: índice por campaña y por estado de atribución.
- `Refund`: debe referenciar obligatoriamente una `Order` existente (integridad referencial).
- `EventLog`: índice por tipo de evento y por entidad relacionada; diseño append-only (sin actualizaciones ni borrados).
- `AutomationExecution` (futuro): append-only, con retención prolongada por motivos de auditoría.

## Consideraciones de auditoría

- Toda entidad relevante para decisiones de negocio (Campaign, Order, Refund, CampaignLearning) debe registrar quién la creó/modificó y cuándo.
- `EventLog` actúa como la bitácora central del sistema y es la referencia principal en caso de discrepancias.
- Las entidades de fase futura relacionadas con automatización (`AutomationExecution`, `ApprovalRequest`, `AgentAction`) deben diseñarse desde el inicio como auditables e inmutables una vez creadas, dado que representan decisiones con impacto real en el negocio.
