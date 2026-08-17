# Especificación de atribución `last_known_click_30d_v1`

## Objetivo

Relacionar una compra real con el último clic conocido y elegible ocurrido durante los 30 días anteriores a su aprobación, conservando evidencia y nivel de confianza.

La atribución explica una compra; no determina si la compra existe.

## Referencia temporal y ventana oficial

- La atribución principal utiliza una ventana oficial de 30 días.
- La ventana finaliza en `approved_at` de la compra.
- Si una compra todavía no tiene `approved_at`, se utiliza `occurred_at` provisionalmente.
- Si Hotmart entrega posteriormente `approved_at`, la atribución se recalcula y el nuevo resultado se guarda como una versión nueva.
- El orden de eventos se calcula con `occurred_at`.
- `received_at` representa cuándo recibió TRÁFICO OS el evento y no reemplaza su hora de ocurrencia.

## Evidencia que debe guardarse

Cada resultado conserva:

- First touch histórico, sin limitarlo a la ventana de 30 días.
- Last touch conocido.
- Último registro válido.
- Touchpoint inmediatamente anterior a la compra.
- Último clic elegible dentro de 30 días.
- Campaña, conjunto y anuncio, cuando puedan identificarse.
- Versión del modelo.
- Evidencia utilizada.
- Nivel de confianza.
- Motivo del resultado.
- Fecha de cálculo.

## Clic conocido

Pueden ser candidatos:

- `ad_click`, cuando exista tracking individual verificable.
- `whatsapp_click`, si conserva campaña o procedencia identificable.
- `landing_view` con fuente identificable, UTMs válidas, `click_id` o relación clara con campaña puede aportar evidencia derivada, pero no debe tratarse automáticamente como clic explícito.

No cuentan como clic conocido:

- Métricas agregadas de Meta.
- Impresiones.
- Un lead reportado por Meta.
- Una vista sin procedencia identificable.
- Presencia en un grupo.
- Registro o asistencia por sí solos.

La validación exacta de `click_id` y la clasificación de evidencia derivada quedan **PENDIENTES**.

## Orden de prioridad

1. Localizar la compra y su contacto resuelto.
2. Determinar el instante de referencia: `approved_at` o, provisionalmente, `occurred_at`.
3. Obtener los touchpoints elegibles anteriores a ese instante.
4. Identificar y conservar el first touch histórico.
5. Limitar los candidatos de atribución principal a los 30 días anteriores.
6. Seleccionar el último clic individual conocido dentro de la ventana.
7. Conservar por separado el last touch, el último registro válido y el touchpoint inmediatamente anterior a la compra.
8. Resolver campaña, conjunto y anuncio solo cuando la evidencia lo permita.
9. Si no existe un clic elegible, conservar la compra sin atribución.

No se asigna una campaña basándose únicamente en métricas agregadas, cercanía temporal o CPL.

## Niveles de confianza

| Nivel | Uso |
|---|---|
| `high` | Existe un clic individual elegible, identidad resuelta y relación directa con la campaña. |
| `medium` | Existe evidencia consistente, pero alguna relación se deriva de identificadores o mapeos indirectos. |
| `low` | Existe evidencia parcial o ambigua que se conserva para análisis, sin declararla concluyente. |
| `unknown` | La atribución no se ha calculado o faltan datos todavía. |
| `unattributed` | El modelo se ejecutó y no encontró evidencia elegible. |

Los umbrales exactos entre `medium` y `low` quedan **PENDIENTES**.

## Recalcular y versionar

Se crea una nueva versión cuando:

- Llega `approved_at` después de haber calculado provisionalmente con `occurred_at`.
- Llega un evento tardío dentro de la ventana.
- Se corrige la hora de un evento.
- Cambia la resolución de identidad.
- Se revierte un merge.
- Se corrige un mapeo entre landing, anuncio o campaña.
- Cambia el estado relevante de la compra.
- Se publica una nueva versión del modelo.

No se sobrescribe el cálculo anterior. Se marca como sustituido y se conserva para auditoría.

## Ventas sin atribución

- Permanecen en `purchases`.
- Conservan sus importes y estados.
- No se asignan artificialmente a una campaña.
- Son `unknown` antes de ejecutar el modelo.
- Son `unattributed` después de ejecutarlo sin encontrar evidencia.

## Reembolsos

- Todo reembolso se relaciona con una compra.
- Hereda la atribución vigente de la compra para análisis.
- No crea una atribución independiente.
- Los reportes descuentan el reembolso sin borrar la venta histórica.
- Si cambia la atribución de la compra, los análisis posteriores utilizan la nueva versión y preservan el historial anterior.
