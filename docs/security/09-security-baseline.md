# 09 — Línea Base de Seguridad

> Principios de seguridad que deben respetarse desde el MVP 1, incluso siendo un producto de uso interno. Ninguna implementación de código debe contradecir este documento.

## No exponer secretos

- Ninguna clave, token o credencial (Supabase, futuras integraciones con Meta, ActiveCampaign, Hotmart, WhatsApp) debe aparecer en código del frontend, en componentes de cliente, ni en el repositorio de git.
- Las claves con privilegios elevados (ej. `service_role` de Supabase) se usan exclusivamente en el backend.

## Variables de entorno

- Todas las credenciales y configuraciones sensibles se gestionan mediante variables de entorno (`.env.local` en desarrollo, variables de entorno del proveedor en producción).
- Ningún archivo `.env*` con valores reales se sube al repositorio. Debe existir un `.env.example` de referencia con nombres de variables, sin valores reales.
- Si en algún momento se detecta un archivo `.env` con secretos dentro del repositorio o a punto de subirse, debe excluirse inmediatamente vía `.gitignore` y notificarse, sin mostrar su contenido.

## Supabase Auth

- El acceso al sistema se controla mediante Supabase Auth (correo y contraseña en el MVP 1).
- No existe registro público de usuarios; las cuentas se crean y gestionan internamente por un administrador.
- Se recomienda forzar buenas prácticas de contraseña y, cuando sea posible, habilitar verificación adicional (ej. enlaces mágicos o MFA) en fases posteriores.

## Roles internos

- El MVP 1 puede operar con un rol interno único, pero el modelo de datos y la autenticación deben dejarse preparados para diferenciar roles en el futuro (ej. Tráfico, Comercial/CRM, Dirección, Administrador).
- La diferenciación de roles debe apoyarse en Row Level Security (RLS) de Supabase, no solo en lógica de la interfaz (la interfaz puede ocultar botones, pero la base de datos debe aplicar el control real).

## Permisos

- Todo acceso de escritura a datos sensibles (ventas, reembolsos, cierre de campañas) debe quedar asociado a un usuario autenticado identificable — nunca anónimo.
- Las acciones irreversibles o de alto impacto (ej. cerrar una campaña, registrar un reembolso) deben quedar registradas con el usuario que las ejecutó y la fecha.

## Protección de datos personales

- Los datos de leads y clientes (nombre, correo, teléfono) son información personal y deben tratarse con cuidado: acceso limitado al equipo interno autorizado, sin exponerse en URLs públicas ni en logs de error.
- No se debe compartir información de leads/clientes con servicios externos sin una justificación de negocio y, cuando aplique, sin cumplir los requisitos legales correspondientes (esto se revisará con más detalle cuando se definan integraciones reales).

## Auditoría de acciones

- El `EventLog` (ver [07-data-model.md](../architecture/07-data-model.md)) actúa como registro base de auditoría: qué pasó, cuándo y quién lo originó.
- Las acciones críticas (cierre de campaña, registro de venta, registro de reembolso, edición de datos ya cerrados) deben quedar trazadas de forma que se pueda reconstruir el historial si es necesario.

## Control de automatizaciones futuras

- Ninguna automatización (Fase 4 del backlog) se activa sin: una regla explícita y visible, permisos definidos sobre quién puede activarla/desactivarla, y un registro de auditoría (`AutomationExecution`) de cada ejecución.
- Toda automatización debe ser reversible o, al menos, debe permitir intervención humana inmediata si algo sale mal (ej. pausar la regla).

## Human-in-the-loop para acciones sensibles

- Cualquier acción con impacto económico directo (mover presupuesto publicitario, pausar campañas, ejecutar reembolsos) requiere aprobación humana explícita antes de automatizarse por completo, siguiendo el flujo **Observar → Recomendar → Aprobar → Automatizar** definido en [01-product-philosophy.md](../product/01-product-philosophy.md).
- Incluso cuando una acción llegue a automatizarse, debe existir la posibilidad de que una persona la revise, pause o revierta.

## Riesgos de automatización

- **Ejecutar una acción incorrecta a escala:** una automatización mal calibrada puede pausar campañas rentables o gastar presupuesto de forma equivocada mucho más rápido que un error manual. Mitigación: aprobación humana previa y reglas con límites claros (ej. topes de presupuesto, frecuencia máxima de ejecución).
- **Falta de trazabilidad:** si una automatización actúa sin dejar registro, se pierde la capacidad de entender o corregir el error. Mitigación: `AutomationExecution` como registro obligatorio y auditable de cada ejecución.
- **Confianza prematura:** activar automatización antes de validar suficientes recomendaciones aprobadas manualmente. Mitigación: seguir estrictamente la progresión Observar → Recomendar → Aprobar → Automatizar.

## Recomendaciones para producción

- Activar copias de seguridad automáticas de la base de datos (Supabase ofrece backups gestionados).
- Restringir el acceso a variables de entorno de producción solo a quienes administran el despliegue.
- Revisar periódicamente los usuarios con acceso al sistema y desactivar cuentas que ya no correspondan.
- Antes de conectar integraciones externas reales (Meta, ActiveCampaign, Hotmart, WhatsApp), definir explícitamente qué datos se comparten y confirmar que cumplen con los términos de cada plataforma.
- Revisar este documento de seguridad cada vez que se agregue una integración externa o se avance de fase en el backlog (ver [backlog.md](../backlog.md)).
