# Diccionario canónico de eventos

## Propósito

Este documento define los hechos canónicos que puede registrar `event_log`. Los eventos describen hechos observados; no sustituyen las entidades `leads`, `purchases` o `refunds`.

Todo evento debe incluir como mínimo:

- `event_name`.
- `source`.
- `occurred_at`.
- `received_at`.
- `schema_version`.
- Una llave de deduplicación o identificador externo, cuando exista.
- Referencias a las entidades conocidas, sin copiar PII en `properties`.

## Eventos de MVP 1

| `event_name` | Nombre en español | Definición | Fuente esperada | ¿Puede crear touchpoint? | Puede crear |
|---|---|---|---|---|---|
| `landing_view` | Vista de landing | La landing fue cargada correctamente. | Landing propia | Solo con procedencia identificable | Ninguna entidad comercial |
| `form_submit` | Formulario enviado | El usuario envió un formulario. | Landing o formulario | Sí | Lead candidato |
| `thank_you_view` | Vista de agradecimiento | Se cargó la página posterior al registro. | Landing propia | Sí | No crea lead por sí solo |
| `whatsapp_click` | Clic a WhatsApp | Se activó un enlace controlado hacia WhatsApp. | Landing o activo propio | Sí | No confirma entrada a grupo |
| `activecampaign_contact_created` | Contacto creado en ActiveCampaign | ActiveCampaign confirmó la existencia de un contacto. | ActiveCampaign | No necesariamente | Lead confirmado |
| `checkout_started` | Checkout iniciado | Se abrió o inició un checkout identificable. | Hotmart o checkout propio | Sí | No crea compra |
| `purchase_approved` | Compra aprobada | La plataforma comercial confirmó el pago. | Hotmart | No | Purchase |
| `purchase_refunded` | Compra reembolsada | La plataforma confirmó un reembolso total o parcial. | Hotmart | No | Refund |
| `manual_sale_created` | Venta manual creada | Un operador registró una venta manual válida. | TRÁFICO OS | No | Purchase |
| `note_created` | Nota creada | Un usuario registró una nota o aprendizaje. | TRÁFICO OS | No | Note |

## Eventos para fases posteriores

| `event_name` | Nombre en español | Definición | Fuente esperada | ¿Puede crear touchpoint? | Puede crear |
|---|---|---|---|---|---|
| `ad_impression` | Impresión individual | Una impresión individual verificable fue observada. | Plataforma publicitaria | Sí | Ninguna entidad comercial |
| `ad_click` | Clic en anuncio | Un clic individual verificable fue observado. | Plataforma o tracking propio | Sí | Ninguna entidad comercial |
| `form_start` | Formulario iniciado | El usuario comenzó a completar un formulario. | Landing propia | Sí | Ninguna entidad comercial |
| `whatsapp_group_join_requested` | Entrada solicitada | Se observó una solicitud de entrada al grupo. | WhatsApp o proceso controlado | Sí | Membresía solicitada |
| `whatsapp_group_join_confirmed` | Entrada confirmada | Se confirmó que el contacto ingresó al grupo. | Fuente verificable | Sí | Membresía confirmada |
| `webinar_registered` | Registro a webinar | La plataforma confirmó el registro. | Zoom, Meet o webinar | Sí | Registro a webinar |
| `webinar_attended` | Asistencia a webinar | La plataforma confirmó asistencia efectiva. | Zoom, Meet o webinar | Sí | Asistencia |
| `offer_viewed` | Oferta vista | Una oferta identificable fue mostrada. | Página de oferta | Sí | Ninguna entidad comercial |
| `purchase_pending` | Compra pendiente | La plataforma informó una transacción aún no aprobada. | Hotmart | No | Purchase pendiente |

## Datos mínimos y riesgos de duplicado

| Evento | Datos mínimos adicionales | Riesgo principal de duplicado |
|---|---|---|
| `landing_view` | `landing_id`, sesión y procedencia cuando exista | Recargas, bots y reintentos del navegador |
| `form_submit` | `landing_id`, `form_id` e identificador del envío | Doble clic y reenvío del formulario |
| `thank_you_view` | `landing_id` o ruta y sesión | Recargas y acceso directo a la URL |
| `whatsapp_click` | URL o destino lógico y campaña si se conoce | Clics repetidos; no equivale a conversación o ingreso |
| `activecampaign_contact_created` | ID de contacto y cuenta o proveedor | Reenvío de webhook o sincronización repetida |
| `checkout_started` | Checkout, oferta y sesión o transacción provisional | Recargas y múltiples intentos de pago |
| `purchase_approved` | ID de transacción, importe, moneda y fecha | Webhook más sincronización por API |
| `purchase_refunded` | ID del reembolso, ID de compra, importe y moneda | Notificaciones repetidas o estados acumulados |
| `manual_sale_created` | Llave de idempotencia, importe, moneda y operador | Captura manual repetida |
| `note_created` | Autor, cuerpo y entidad relacionada | Reenvío accidental de la solicitud |

## Regla especial para `landing_view`

`landing_view` solo puede crear un touchpoint cuando conserva al menos una procedencia identificable y verificable, como:

- Fuente de tráfico identificada.
- UTMs válidas.
- `click_id`.
- Relación clara con una campaña.

Una vista directa, sin procedencia identificable, puede conservarse como evento observado, pero no debe atribuir una venta por sí sola.

## Reglas generales

- Los eventos son append-only.
- Una corrección genera un evento nuevo y referencia al evento sustituido.
- `purchase_approved` solo crea o actualiza una compra cuando la fuente comercial lo confirma.
- `purchase_refunded` requiere una compra identificada.
- `activecampaign_contact_created` no debe duplicar un lead ya confirmado con el mismo ID externo.
- Los eventos agregados de Meta no deben convertirse en eventos individuales ficticios.
- `event_log.properties` no debe contener PII directa.
- La definición exacta de bots, sesiones y tiempos de deduplicación queda **PENDIENTE**.
