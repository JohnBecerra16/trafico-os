# 01 — Filosofía del Producto

> Este documento define los principios que deben respetarse en cualquier decisión de producto, diseño o desarrollo dentro de TRÁFICO OS. Ante cualquier duda de diseño, este documento tiene prioridad.

## Principio 1 — El sistema no reemplaza el criterio humano

TRÁFICO OS no decide por el equipo de CEFIN. El sistema organiza información, detecta patrones y sugiere caminos, pero la decisión final siempre es de una persona.

**Por qué:** las decisiones comerciales tienen contexto que no siempre está en los datos (relaciones, momento del negocio, matices que un número no captura). Quitarle la decisión a una persona es un riesgo, no una mejora.

## Principio 2 — El sistema aumenta la capacidad de decisión, no la sustituye

El objetivo de cada funcionalidad debe poder explicarse como: *"esto ayuda a alguien del equipo a decidir mejor o más rápido"*. Si una funcionalidad no cumple eso, no pertenece al producto todavía.

## Principio 3 — Primero observa

Antes de sugerir o actuar, el sistema debe ser capaz de **capturar y mostrar la realidad tal cual es**. Sin datos confiables, cualquier recomendación es una adivinanza. Esta es la razón por la que el MVP 1 se enfoca solo en registrar información correctamente, sin inteligencia todavía.

## Principio 4 — Después recomienda

Una vez que hay datos suficientes y confiables, el sistema puede empezar a sugerir acciones concretas ("esta campaña cumple criterios para escalar presupuesto", "este anuncio muestra fatiga creativa"). Una recomendación **no es una orden**: es una sugerencia con evidencia detrás.

## Principio 5 — Luego permite aprobar

Ninguna recomendación se convierte en acción automáticamente. Primero pasa por una persona que la revisa y decide si se aprueba, se ajusta o se descarta. Este paso construye la confianza necesaria antes de dar el siguiente salto.

## Principio 6 — Finalmente automatiza, bajo reglas claras

Solo cuando una recomendación se ha aprobado de forma repetida y consistente, se puede convertir en una regla automatizada. Y aun así, toda automatización debe tener:

- Una regla explícita y visible (qué condición la dispara).
- Permisos definidos (quién puede activarla o desactivarla).
- Registro de auditoría (qué se hizo, cuándo, y por qué regla).
- Posibilidad de que una persona intervenga o revierta la acción.

## Principio 7 — La IA no debe inventar información

Cualquier componente de inteligencia (reglas, modelos, agentes) debe basarse en datos reales del sistema. Nunca debe presentar como hecho algo que no está respaldado por un dato, evento o registro existente.

**Por qué:** en un negocio con dinero real de por medio (presupuesto publicitario, ventas, reembolsos), una recomendación basada en información inventada puede causar pérdidas reales y romper la confianza en el sistema.

## Principio 8 — Toda recomendación debe tener evidencia, fuente o regla

Cuando el sistema sugiera algo, debe poder responder tres preguntas:

1. **¿Qué datos respaldan esta sugerencia?** (evidencia)
2. **¿De dónde vienen esos datos?** (fuente: Meta, ActiveCampaign, registro manual, etc.)
3. **¿Qué regla o lógica llevó a esta conclusión?** (regla)

Si el sistema no puede responder esas tres preguntas, la recomendación no debería mostrarse todavía.

## Principio 9 — Los módulos representan el conocimiento del negocio; los agentes usan ese conocimiento

Los módulos (campañas, leads, ventas, webinars, etc.) son la fuente de verdad de cómo funciona el negocio. Los agentes de inteligencia futuros no van a "saltarse" los módulos ni a operar por su cuenta: van a **leer y actuar a través de ellos**. Ver más en [02-domain-model.md](02-domain-model.md).

## Principio 10 — La confianza se gana de forma incremental

No se le pide a nadie que confíe en una automatización desde el primer día. La confianza se construye en el orden **Observar → Recomendar → Aprobar → Automatizar**, y se puede retroceder un paso si algo no funciona como se esperaba.
