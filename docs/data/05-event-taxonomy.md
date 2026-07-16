# 05 — Taxonomía de Eventos

> Este documento define los eventos que TRÁFICO OS reconoce a lo largo del recorrido de una persona y del ciclo de vida de una campaña. Sirve como referencia común para producto, datos e integraciones futuras. **No se crean migraciones ni tablas todavía**; esto es diseño.

## Cómo leer este documento

Cada evento define:

- **Nombre**: identificador técnico del evento.
- **Descripción**: qué representa.
- **Fuente**: de dónde viene el dato (manual, Meta, ActiveCampaign, Hotmart, WhatsApp, sistema interno).
- **Entidad relacionada**: a qué entidad del modelo de datos se conecta (ver [07-data-model.md](../architecture/07-data-model.md)).
- **Datos mínimos**: información indispensable que debe traer el evento.
- **Nivel de confianza**: qué tan seguro es que el evento representa la realidad (alto, medio, bajo — ver también [06-attribution-model.md](06-attribution-model.md)).
- **Fase**: si pertenece al MVP 1 o a una fase futura.

## Eventos de campaña

### `campaign_created`
- **Descripción:** se creó una nueva campaña en el sistema.
- **Fuente:** manual (usuario interno).
- **Entidad relacionada:** Campaign.
- **Datos mínimos:** nombre, objetivo, fecha de inicio.
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

### `campaign_updated`
- **Descripción:** se modificaron datos de una campaña existente.
- **Fuente:** manual.
- **Entidad relacionada:** Campaign.
- **Datos mínimos:** campos modificados.
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

### `campaign_closed`
- **Descripción:** una campaña se marcó como cerrada, disparando el reporte de cierre.
- **Fuente:** manual.
- **Entidad relacionada:** Campaign.
- **Datos mínimos:** fecha de cierre.
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

## Eventos de anuncios y métricas

### `ad_created`
- **Descripción:** se creó un anuncio dentro de un conjunto de anuncios.
- **Fuente:** manual (fase futura: Meta Ads API).
- **Entidad relacionada:** Ad.
- **Datos mínimos:** nombre, formato, conjunto de anuncios asociado.
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

### `ad_metric_recorded`
- **Descripción:** se registró una métrica diaria de un anuncio (gasto, impresiones, clics, registros).
- **Fuente:** manual o CSV (fase futura: Meta Ads API).
- **Entidad relacionada:** DailyMetric.
- **Datos mínimos:** anuncio, fecha, gasto, impresiones, clics.
- **Nivel de confianza:** alto (manual) / alto (API futura).
- **Fase:** MVP 1.

## Eventos de funnel / landing

### `landing_viewed`
- **Descripción:** una persona visualizó la landing page del funnel.
- **Fuente:** futura integración (pixel/analytics).
- **Entidad relacionada:** Funnel.
- **Datos mínimos:** campaña/funnel, timestamp, identificador anónimo de sesión.
- **Nivel de confianza:** medio.
- **Fase:** futura.

### `form_submitted`
- **Descripción:** una persona completó un formulario de registro en la landing.
- **Fuente:** futura integración (landing/ActiveCampaign).
- **Entidad relacionada:** Lead.
- **Datos mínimos:** nombre, contacto, campaña/funnel de origen.
- **Nivel de confianza:** medio.
- **Fase:** futura.

### `lead_validated`
- **Descripción:** un lead fue revisado y confirmado como registro real (no duplicado, no spam, contacto válido).
- **Fuente:** manual.
- **Entidad relacionada:** Lead.
- **Datos mínimos:** lead, usuario que valida, fecha.
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

## Eventos de WhatsApp

### `whatsapp_clicked`
- **Descripción:** una persona hizo clic en un enlace/botón hacia WhatsApp.
- **Fuente:** manual en MVP 1 (fase futura: tracking de enlace).
- **Entidad relacionada:** WhatsAppMetric.
- **Datos mínimos:** campaña, fecha, cantidad de clics (o lead individual si aplica).
- **Nivel de confianza:** medio.
- **Fase:** MVP 1 (registro agregado manual).

### `whatsapp_group_clicked`
- **Descripción:** una persona hizo clic específicamente hacia un grupo de WhatsApp (comunidad).
- **Fuente:** futura integración.
- **Entidad relacionada:** WhatsAppMetric.
- **Datos mínimos:** campaña, grupo, fecha, cantidad de clics.
- **Nivel de confianza:** medio.
- **Fase:** futura.

## Eventos de webinar

### `webinar_registered`
- **Descripción:** una persona se inscribió a un webinar.
- **Fuente:** futura integración (Zoom/ActiveCampaign) o manual.
- **Entidad relacionada:** WebinarAttendance.
- **Datos mínimos:** lead, webinar, fecha de inscripción.
- **Nivel de confianza:** medio.
- **Fase:** futura (registro agregado manual disponible en MVP 1).

### `webinar_attended`
- **Descripción:** una persona asistió efectivamente al webinar.
- **Fuente:** manual en MVP 1 (fase futura: Zoom/Meet API).
- **Entidad relacionada:** WebinarAttendance.
- **Datos mínimos:** campaña/webinar, cantidad de asistentes (o lead individual si aplica), fecha.
- **Nivel de confianza:** alto (manual verificado).
- **Fase:** MVP 1 (registro agregado manual).

## Eventos de checkout y venta

### `checkout_clicked`
- **Descripción:** una persona hizo clic hacia la página de checkout.
- **Fuente:** futura integración.
- **Entidad relacionada:** Funnel.
- **Datos mínimos:** campaña, fecha, cantidad de clics.
- **Nivel de confianza:** bajo-medio.
- **Fase:** futura.

### `checkout_started`
- **Descripción:** una persona inició el proceso de pago (llegó al formulario de pago).
- **Fuente:** futura integración (Hotmart).
- **Entidad relacionada:** Order.
- **Datos mínimos:** lead, oferta, fecha.
- **Nivel de confianza:** medio.
- **Fase:** futura.

### `order_paid`
- **Descripción:** una compra fue pagada y confirmada.
- **Fuente:** manual en MVP 1 (fase futura: Hotmart).
- **Entidad relacionada:** Order.
- **Datos mínimos:** monto, oferta, fecha, campaña de origen (con evidencia de atribución).
- **Nivel de confianza:** alto.
- **Fase:** MVP 1 (registro manual vía `manual_sale_created`).

### `order_refunded`
- **Descripción:** una compra fue reembolsada total o parcialmente.
- **Fuente:** manual en MVP 1 (fase futura: Hotmart).
- **Entidad relacionada:** Refund.
- **Datos mínimos:** venta original, monto reembolsado, fecha, motivo (opcional).
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

### `manual_sale_created`
- **Descripción:** se registró manualmente una venta en el sistema (equivalente MVP de `order_paid`).
- **Fuente:** manual.
- **Entidad relacionada:** ManualSale / Order.
- **Datos mínimos:** monto, oferta, fecha, campaña de origen, justificación de atribución.
- **Nivel de confianza:** alto (dato confirmado por una persona), pero la atribución a campaña puede variar (ver [06-attribution-model.md](06-attribution-model.md)).
- **Fase:** MVP 1.

## Eventos de conocimiento y aprendizaje

### `campaign_note_created`
- **Descripción:** se agregó una nota o aprendizaje a una campaña.
- **Fuente:** manual.
- **Entidad relacionada:** CampaignNote / CampaignLearning.
- **Datos mínimos:** campaña, texto, categoría (repetir / detener / probar / objeción / error, opcional).
- **Nivel de confianza:** alto.
- **Fase:** MVP 1.

## Eventos de inteligencia y automatización (fase futura)

### `recommendation_created`
- **Descripción:** el Decision Engine o un agente generó una recomendación.
- **Fuente:** sistema (Decision Engine / Agente).
- **Entidad relacionada:** Recommendation.
- **Datos mínimos:** entidad afectada, evidencia, regla o modelo origen.
- **Nivel de confianza:** variable (declarado explícitamente en la recomendación).
- **Fase:** futura.

### `alert_created`
- **Descripción:** el sistema generó una alerta sobre una condición relevante.
- **Fuente:** sistema.
- **Entidad relacionada:** Alert.
- **Datos mínimos:** entidad afectada, condición detectada, severidad.
- **Nivel de confianza:** variable.
- **Fase:** futura.

### `approval_requested`
- **Descripción:** se solicitó aprobación humana para una acción sugerida.
- **Fuente:** sistema.
- **Entidad relacionada:** ApprovalRequest.
- **Datos mínimos:** acción sugerida, recomendación origen, usuario solicitado a aprobar.
- **Nivel de confianza:** N/A (es un paso de proceso, no un dato observado).
- **Fase:** futura.

### `automation_executed`
- **Descripción:** una automatización aprobada se ejecutó de forma autónoma.
- **Fuente:** sistema (Automation Layer).
- **Entidad relacionada:** AutomationExecution.
- **Datos mínimos:** regla ejecutada, acción tomada, resultado, timestamp, registro de auditoría.
- **Nivel de confianza:** N/A (es un hecho del sistema, debe quedar 100% auditado).
- **Fase:** futura.

## Resumen por fase

| Fase | Eventos |
|---|---|
| **MVP 1** | campaign_created, campaign_updated, campaign_closed, ad_created, ad_metric_recorded, lead_validated, whatsapp_clicked (agregado manual), webinar_attended (agregado manual), manual_sale_created, order_refunded, campaign_note_created |
| **Futura — Integraciones** | landing_viewed, form_submitted, whatsapp_group_clicked, webinar_registered, checkout_clicked, checkout_started, order_paid (automático vía Hotmart) |
| **Futura — Inteligencia** | recommendation_created, alert_created, approval_requested, automation_executed |
