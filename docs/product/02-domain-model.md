# 02 — Modelo de Dominio (Lenguaje Oficial)

> Este documento define el vocabulario oficial de TRÁFICO OS. Todo el equipo (producto, desarrollo, tráfico, ventas) debe usar estos términos con el mismo significado. Evita ambigüedades que luego se traducen en errores de datos o de atribución.

## Términos principales

### Campaña
Una iniciativa publicitaria con un objetivo comercial concreto (ej. vender un curso, promocionar un webinar). Agrupa conjuntos de anuncios, anuncios, métricas, leads, ventas y aprendizajes asociados a ese objetivo.

### Funnel (embudo)
La secuencia de pasos que sigue una persona desde que ve un anuncio hasta que compra: por ejemplo, anuncio → landing → registro → WhatsApp → webinar → checkout → venta. Una campaña se ejecuta sobre uno o varios funnels.

### Fuente
El origen de un dato o de un lead (ej. Meta Ads, formulario de landing, registro manual, ActiveCampaign). Toda información en el sistema debe poder rastrearse a una fuente.

### Lead
Una persona que dejó sus datos de contacto (nombre, correo, teléfono) en algún punto del funnel, sin que se haya confirmado todavía que es una persona real e interesada.

### Prospecto
Un lead que ya mostró una señal adicional de interés real (por ejemplo, entró al grupo de WhatsApp, asistió a un webinar, o interactuó con el equipo comercial). Un prospecto es un lead con evidencia de interés genuino.

### Cliente
Una persona que completó una compra confirmada dentro del sistema.

### Registro de Meta
Un lead reportado por Meta Ads (a través de un formulario nativo o evento de conversión). **No es lo mismo que un registro real** (ver más abajo).

### Registro real
Un lead que fue verificado por el equipo (dato válido, contacto real, no duplicado ni spam). Solo los registros reales cuentan para efectos de calidad de campaña y decisiones.

> ⚠️ **Aclaración importante:** un registro de Meta no siempre es un registro real. Meta puede reportar formularios incompletos, datos falsos o duplicados. El sistema debe distinguir siempre entre ambos y nunca tratarlos como sinónimos.

### Evento
Un hecho puntual que ocurre en el recorrido de una persona o en el sistema (ej. `lead_validated`, `whatsapp_clicked`, `order_paid`). Ver la taxonomía completa en [05-event-taxonomy.md](../data/05-event-taxonomy.md).

### Conversión
El cumplimiento de un objetivo definido dentro de un funnel (ej. registro completado, checkout iniciado, venta realizada). No toda conversión es una venta; depende del paso del funnel.

### WhatsApp click
El clic de una persona sobre un enlace o botón que la dirige a WhatsApp. **No garantiza que la persona haya entrado al grupo o chat.**

### Entrada real a WhatsApp
La confirmación de que la persona efectivamente ingresó al grupo o conversación de WhatsApp (verificada manualmente en el MVP 1).

> ⚠️ **Aclaración importante:** un clic a WhatsApp no siempre es una entrada real al grupo. Puede que la persona haga clic y luego no complete el ingreso. El sistema debe registrar ambos eventos por separado.

### Webinar
Una sesión en vivo o grabada donde se presenta la oferta comercial a los prospectos.

### Asistente
Una persona registrada a un webinar que efectivamente estuvo presente (verificado, no solo inscrito).

### Checkout
La pantalla o proceso de pago donde una persona puede completar una compra.

> ⚠️ **Aclaración importante:** un clic al checkout no siempre es un checkout iniciado, y un checkout iniciado no siempre termina en venta. Son tres eventos distintos: `checkout_clicked`, `checkout_started`, `order_paid`.

### Venta
Una transacción comercial confirmada, ya sea registrada automáticamente (integración futura con Hotmart u otra pasarela) o manualmente en el MVP 1.

> ⚠️ **Aclaración importante:** una venta manual no debe atribuirse automáticamente a una campaña sin evidencia (por ejemplo, el nombre del lead, la fecha, o una nota explícita de origen). Atribuir sin evidencia genera reportes falsos y decisiones equivocadas.

### Reembolso
La devolución total o parcial del dinero de una venta ya confirmada. Debe quedar vinculado a la venta original, nunca como un registro aislado.

### Atribución
El proceso de vincular una venta (o cualquier conversión) con la campaña, conjunto de anuncios o anuncio que más probablemente la originó. Ver el modelo completo en [06-attribution-model.md](../data/06-attribution-model.md).

### Reporte de cierre
Un resumen automático que se genera al finalizar una campaña, con sus métricas clave, ventas atribuidas, costos, y aprendizajes registrados.

### Campaign Memory / Memoria Organizacional
La capacidad del sistema de guardar y reutilizar aprendizajes de campañas anteriores: qué hook, copy, formato, público, landing u oferta funcionó, qué objeciones aparecieron, qué errores operativos ocurrieron y qué se debería repetir, detener o probar después. Es la "memoria" que evita que el equipo repita errores o pierda buenas ideas.

### Decision Engine (Motor de Decisiones)
La capa del sistema que traduce datos, reglas de negocio, memoria organizacional e inteligencia artificial en recomendaciones, alertas y decisiones que se pueden automatizar. En el MVP 1 se diseña conceptualmente, pero no ejecuta ninguna acción todavía.

### Recomendación
Una sugerencia concreta generada por el Decision Engine o por un agente, siempre respaldada por evidencia (ver [01-product-philosophy.md](01-product-philosophy.md), Principio 8).

### Alerta
Un aviso generado por el sistema sobre una condición que requiere atención (ej. fatiga creativa, CPA en aumento, baja asistencia a webinar). No implica una acción automática, solo una notificación.

### Acción sugerida
Una acción concreta que el sistema propone tomar como resultado de una recomendación (ej. "pausar este anuncio"), pendiente de revisión humana.

### Acción aprobada
Una acción sugerida que una persona autorizada revisó y aceptó ejecutar.

### Acción automatizada
Una acción que el sistema ejecuta sin intervención humana en el momento, porque cumple una regla de automatización previamente aprobada y auditable.

> ⚠️ **Aclaración importante:** una automatización avanzada no debe ejecutarse sin reglas explícitas, permisos definidos y auditoría. Ninguna acción automatizada debe ser una "caja negra".

### Agente
Un componente de inteligencia especializado (ej. Traffic Agent, CRM Agent, Sales Agent) que analiza información de uno o varios módulos y genera recomendaciones o alertas dentro de su área.

> ⚠️ **Aclaración importante:** un agente no reemplaza a un módulo. El módulo es la fuente de verdad y conocimiento operativo (ej. el módulo de Campañas sabe qué es una campaña y cómo se estructura); el agente es quien usa esa información para razonar y sugerir. Ver arquitectura conceptual en [08-system-architecture.md](../architecture/08-system-architecture.md).

### Automatización
Una regla configurada que, al cumplirse ciertas condiciones, dispara una acción automatizada. Siempre debe ser configurable, visible, auditable y reversible.

## Relaciones clave entre términos

- Un **Lead** puede convertirse en **Prospecto** si muestra una señal real de interés, y en **Cliente** si completa una compra.
- Un **Registro de Meta** debe validarse para convertirse en **Registro real**.
- Un **WhatsApp click** no es lo mismo que una **Entrada real a WhatsApp**; ambos se registran como eventos distintos.
- Una **Venta** se conecta a una **Campaña** a través de la **Atribución**, nunca de forma automática sin evidencia.
- Un **Reembolso** siempre depende de una **Venta** previa.
- Cada **Campaña**, al cerrarse, genera un **Reporte de cierre** y alimenta la **Campaign Memory**.
- La **Campaign Memory** alimenta al **Decision Engine**, que genera **Recomendaciones** y **Alertas**.
- Una **Recomendación** puede convertirse en **Acción sugerida** → **Acción aprobada** → (en el futuro) **Acción automatizada**, siempre dentro del marco de una **Automatización** con reglas y auditoría.
- Los **Agentes** consultan y operan sobre los **Módulos**, nunca los reemplazan.
