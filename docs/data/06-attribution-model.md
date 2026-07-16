# 06 — Modelo de Atribución

> Define cómo TRÁFICO OS conecta una venta (o cualquier conversión) con la campaña, conjunto de anuncios o anuncio que más probablemente la originó. Es un diseño conceptual para el MVP 1; no se implementa automatización de atribución todavía (la atribución en el MVP 1 es manual y asistida, no algorítmica).

## Principios de atribución

1. **Ninguna venta se atribuye sin evidencia.** Toda atribución debe apoyarse en al menos un dato verificable (nombre del lead, campaña mencionada por el cliente, fecha de contacto, registro previo en el sistema).
2. **Es mejor marcar "no atribuida" que atribuir mal.** Una atribución incorrecta genera decisiones de inversión equivocadas; una venta sin atribuir simplemente queda pendiente de revisión.
3. **La atribución tiene niveles de confianza, no es binaria.** No todo es "sí" o "no"; existe un rango de certeza (ver estados más abajo).
4. **La atribución es trazable.** Siempre debe poder consultarse quién la registró, cuándo y con qué evidencia.
5. **El modelo evoluciona.** El MVP 1 usa atribución manual; en integraciones futuras (Meta, ActiveCampaign, Hotmart) se podrá calcular con mayor automatismo, sin cambiar los principios.

## Origen del lead

El origen del lead es el primer punto de contacto conocido de una persona con una campaña (ej. un anuncio específico, o "registro manual" si no hay dato de origen digital). En el MVP 1, el origen se registra manualmente al crear el lead.

## Último touch pagado conocido

Cuando existan varias interacciones de una persona con distintas campañas o anuncios, el modelo de atribución del MVP 1 prioriza el **último punto de contacto pagado conocido** antes de la conversión (ej. el anuncio que la persona vio o clicó más recientemente antes de comprar), siempre que haya evidencia de ese contacto. Este es un modelo simple e intencional para el MVP; modelos más sofisticados (multi-touch, ponderados) quedan para fases futuras del Decision Engine.

## Relación entre lead, campaña, anuncio, venta y reembolso

- Un **Lead** se origina en una **Campaña** (y opcionalmente en un **Anuncio** específico).
- Una **Venta** debe intentar vincularse a un **Lead** existente; si no hay lead previo, se registra la venta como "manual sin lead previo" y se marca su nivel de atribución en consecuencia.
- Un **Reembolso** siempre hereda la atribución de su **Venta** original; no se vuelve a atribuir de forma independiente.

## Jerarquía de coincidencia (para decidir el nivel de atribución)

Al registrar una venta, se evalúa en este orden:

1. **Coincidencia exacta:** el lead ya existe en el sistema, validado, con campaña y anuncio de origen conocido → **confirmada**.
2. **Coincidencia fuerte:** el lead existe en el sistema con campaña conocida, pero sin anuncio específico, o el dato de contacto coincide con alta certeza → **alta confianza**.
3. **Coincidencia parcial:** hay indicios razonables (ej. la persona mencionó la campaña, o la fecha y el canal son coherentes) pero no un registro exacto previo → **probable**.
4. **Coincidencia débil:** solo hay una suposición razonable basada en el periodo o el contexto general de la campaña, sin dato directo → **estimada**.
5. **Sin coincidencia:** no hay ningún dato que permita vincular la venta a una campaña → **no atribuida**.

## Estados de atribución

| Estado | Significado |
|---|---|
| **Confirmada** | Existe un vínculo directo y verificado entre el lead/venta y la campaña/anuncio de origen. |
| **Alta confianza** | El vínculo es muy probable, con evidencia sólida pero no 100% verificada al detalle de anuncio. |
| **Probable** | Hay indicios razonables, pero requeriría más evidencia para confirmarse. |
| **Estimada** | Es una suposición basada en contexto (periodo, canal), sin evidencia directa. |
| **No atribuida** | No hay ninguna evidencia que permita vincular la venta a una campaña específica. |

Toda venta en el sistema debe tener un estado de atribución explícito; no puede quedar indefinido.

## Reglas para no duplicar ventas

- Una venta se identifica de forma única por una combinación de datos del comprador, fecha y monto (o un identificador externo cuando exista, en integraciones futuras con Hotmart).
- Antes de registrar una venta manual nueva, se debe verificar que no exista ya una venta con esos mismos datos en el sistema.
- Ninguna venta puede reportarse en más de una campaña simultáneamente. Si existe ambigüedad real entre dos campañas, se registra en la más reciente y se deja nota explicando la ambigüedad, o se marca como "no atribuida" si no hay forma razonable de decidir.

## Reglas para reembolsos

- Un reembolso solo puede registrarse contra una venta ya existente en el sistema.
- El reembolso hereda automáticamente la atribución (campaña, anuncio, nivel de confianza) de la venta original.
- Un reembolso parcial se registra con su monto específico, sin alterar el registro original de la venta (la venta permanece, el reembolso queda vinculado a ella).
- El reporte de cierre de campaña debe mostrar tanto las ventas brutas como el neto después de reembolsos.

## Limitaciones del MVP 1

- La atribución en el MVP 1 es **manual y asistida**, no algorítmica: una persona decide y registra el nivel de atribución con base en la evidencia disponible, apoyada por las coincidencias que el sistema pueda mostrarle (ej. leads existentes con datos similares).
- No existe todavía atribución multi-touch (considerar varios anuncios/campañas que tocaron a la misma persona antes de comprar); se prioriza el último touch pagado conocido.
- No hay deduplicación automática avanzada de leads o ventas entre distintas fuentes; depende de la revisión manual.
- Estas limitaciones son aceptables para el MVP 1 porque el volumen de datos es manejable manualmente y porque construyen la base de reglas que luego alimentará un modelo de atribución más automático dentro del Decision Engine.
