# 10 — Plan de Datos de Prueba

> Cierra la Fase 0 del backlog. Define, en detalle y sin código, el conjunto de datos ficticios que se usará para probar el MVP 1 de punta a punta antes de usar información real. Sirve como referencia directa para cuando se implemente la carga de datos de prueba en la Fase 1 (ver [backlog.md](../backlog.md)).

## Objetivo

Contar con un conjunto de datos ficticios, pero realista, que permita:

- Probar el flujo completo (Flujo A del [PRD](../product/04-prd-funcional-mvp.md)): alta de campaña → métricas → leads → WhatsApp → asistencia → ventas → reembolsos → notas → cierre → reporte.
- Probar el flujo de importación CSV de campañas históricas.
- Cubrir explícitamente los casos límite del modelo de dominio y del modelo de atribución, no solo el camino feliz.
- Validar los criterios de aceptación del MVP sin usar datos reales de leads o clientes de CEFIN.

## Principios

1. **Nada de datos reales.** Nombres, correos y teléfonos deben ser claramente ficticios (ej. `Ana Prueba`, `prueba+ana@ejemplo.com`).
2. **El dataset debe cubrir casos normales y casos límite**, no solo el escenario ideal — de lo contrario no sirve para validar las reglas de negocio del [PRD](../product/04-prd-funcional-mvp.md) y del [modelo de atribución](06-attribution-model.md).
3. **El dataset es reutilizable.** Debe poder recargarse (borrar y volver a crear) para repetir pruebas sin dejar residuos de intentos anteriores.
4. **El dataset no reemplaza pruebas automatizadas.** Es una base común para pruebas manuales y demos, no un sustituto de tests técnicos (esos se definen en la fase de implementación).

## Campañas de prueba

### Campaña 1 — "Lanzamiento Curso Prueba A" (camino feliz)
- **Objetivo:** venta directa de un curso.
- **Estado a lo largo de la prueba:** borrador → activa → cerrada.
- **Presupuesto planeado:** un monto ficticio razonable (ej. equivalente a una campaña real pequeña).
- **Propósito:** validar el flujo completo sin fricciones — debe terminar con ventas atribuidas con confianza alta o confirmada, y un reporte de cierre limpio.

### Campaña 2 — "Webinar Prueba B" (caso de bajo rendimiento)
- **Objetivo:** registro a webinar con oferta al final.
- **Estado:** activa → cerrada.
- **Propósito:** validar el caso de una campaña con métricas normales pero **baja asistencia** y **cero ventas** — debe poder cerrarse igualmente (la única condición para cerrar es tener al menos una métrica diaria) y el reporte de cierre debe reflejar honestamente el mal resultado, no ocultarlo.

### Campaña 3 — "Campaña Histórica Prueba C" (importación CSV)
- **Objetivo:** cualquiera, no es relevante para la prueba.
- **Estado:** importada directamente como cerrada (simulando una campaña de meses atrás).
- **Propósito:** validar el flujo de importación CSV (conjuntos, anuncios y métricas cargados desde archivo) y la posibilidad de completar después, a mano, los registros que el CSV no trae (ventas, reembolsos, notas).

## Conjuntos de anuncios y anuncios

Para las Campañas 1 y 2:

- 2 conjuntos de anuncios por campaña (ej. "Público frío" y "Público remarketing").
- 2 anuncios por conjunto, con formatos distintos (ej. un video y una imagen) y copies/hooks de ejemplo claramente marcados como ficticios.

## Métricas diarias

- Rango sugerido: 10 a 14 días de métricas por anuncio, con variación día a día (no valores idénticos, para que los totales del dashboard se vean realistas).
- Incluir al menos un día con gasto pero cero clics (para probar que el sistema no falla con proporciones extremas).
- Incluir, en la Campaña 2, una tendencia de aumento de costo por resultado a lo largo del tiempo (para futuras pruebas de alertas, aunque en el MVP 1 solo se muestre el dato).

## Leads de prueba

Cubrir explícitamente los distintos estados definidos en el [modelo de dominio](../product/02-domain-model.md):

| Caso | Estado del lead | Propósito de la prueba |
|---|---|---|
| Lead 1 | Registrado (Meta), sin validar | Probar que un "registro de Meta" no cuenta como lead real hasta validarse |
| Lead 2 | Registrado (Meta) → marcado como inválido/spam | Probar que un lead puede descartarse sin convertirse en real |
| Lead 3 | Validado (real) | Caso estándar |
| Lead 4 | Validado → Prospecto (mostró interés real, ej. entró a WhatsApp) | Probar la transición de estado |
| Lead 5 | Validado → Prospecto → Cliente (compró) | Probar el recorrido completo hasta venta |

## WhatsApp (registro manual agregado)

- Al menos un registro de clics a WhatsApp por campaña activa, con una cifra de clics mayor a la cifra de entradas reales (para reflejar que no todos los que hacen clic entran).

## Asistencia a webinar

- Solo aplica a la Campaña 2: registrar inscritos vs. asistentes reales, con una tasa de asistencia baja intencionalmente (ej. menos de la mitad de los inscritos), para probar el caso de "problema de asistencia" mencionado en la visión del producto.

## Ventas de prueba

Cubrir los estados de atribución definidos en el [modelo de atribución](06-attribution-model.md):

| Caso | Estado de atribución | Detalle |
|---|---|---|
| Venta 1 | Confirmada | Vinculada al Lead 5 (recorrido completo, con anuncio de origen conocido) |
| Venta 2 | Alta confianza | Lead conocido y campaña conocida, pero sin anuncio específico registrado |
| Venta 3 | Probable | Indicios razonables (la persona mencionó la campaña) sin lead previo exacto |
| Venta 4 | Estimada | Solo hay una suposición por periodo/canal, sin dato directo |
| Venta 5 | No atribuida | Venta registrada sin ninguna evidencia de campaña de origen — debe quedar así explícitamente, no forzarse a otra categoría |

## Reembolsos de prueba

- Un reembolso **total** sobre la Venta 2 (para probar que el reporte de cierre reste correctamente del neto).
- Un reembolso **parcial** sobre la Venta 1 (para probar que la venta original permanece y el reembolso queda como un registro vinculado, no como una edición de la venta).

## Notas y aprendizajes de prueba

Al menos una nota por categoría sugerida, distribuidas entre las Campañas 1 y 2:

- Qué repetir (ej. un hook que funcionó en la Campaña 1).
- Qué detener (ej. un formato que no funcionó en la Campaña 2).
- Qué probar después (ej. una idea de nuevo copy).
- Una objeción detectada (texto libre, ejemplo ficticio de objeción de un prospecto).
- Un error operativo (ej. "faltó registrar la asistencia el segundo día del webinar").

## Casos límite que el dataset debe cubrir (checklist)

- [ ] Registro de Meta que nunca se valida como real.
- [ ] Lead descartado por spam/duplicado.
- [ ] Campaña cerrada sin ninguna venta.
- [ ] Venta sin lead previo registrado.
- [ ] Venta marcada explícitamente como "no atribuida".
- [ ] Reembolso total y reembolso parcial.
- [ ] Campaña importada por CSV y luego completada a mano.
- [ ] Al menos un día de métricas con gasto y cero resultados.
- [ ] Asistencia a webinar notablemente baja frente a los inscritos.

## Qué NO debe incluir el dataset de prueba

- Nombres, correos o teléfonos de personas reales (leads o clientes reales de CEFIN).
- Montos de venta que coincidan con transacciones reales.
- Cualquier credencial, clave o token (el dataset es solo contenido de negocio, nunca configuración técnica).

## Uso del dataset

- El dataset se define aquí como documentación; su carga real (mediante seed/fixtures) se implementa en la Fase 1, como parte de la tarea "Carga de datos de prueba" del [backlog](../backlog.md).
- Debe poder recargarse por completo sin dejar datos huérfanos, para poder repetir la validación de los [criterios de aceptación del MVP](../product/03-mvp-scope.md) cuantas veces sea necesario durante el desarrollo.
