# Matriz de acceso, PII y retención

## Alcance

TRÁFICO OS será single-tenant para CEFIN durante el MVP 1. No se implementará aislamiento entre organizaciones.

`service_role` es una capacidad técnica del backend, no un rol de usuario.

## Matriz inicial de acceso

| Rol | Puede ver | Puede editar |
|---|---|---|
| `admin` | Configuración, usuarios, operación, reportes y PII justificada | Roles, configuración y datos operativos autorizados |
| `manager` | Campañas, métricas, reportes, atribución y PII necesaria para gestión | Campañas, reportes, decisiones y revisiones autorizadas |
| `analyst` | Métricas, eventos pseudonimizados, atribuciones y vistas enmascaradas | Análisis, notas y borradores autorizados |
| `operator` | Datos necesarios para registros y validaciones operativas | Leads, ventas manuales, reembolsos y notas según permisos |
| `viewer` | Dashboards y reportes no sensibles | Sin edición |

Las reglas de campo específicas para cada rol quedan **PENDIENTES**.

Ningún rol debe modificar directamente:

- Raw payloads.
- Eventos históricos.
- Auditoría.
- Atribuciones ya sustituidas.
- Reportes finales sin un flujo de reapertura.

## Datos considerados PII

- Nombre y apellidos.
- Email.
- Teléfono y WhatsApp.
- Identificadores de compradores o contactos externos.
- Email de transacción.
- Dirección IP.
- Identificadores persistentes de sesión o dispositivo.
- Datos de asistencia asociados a una persona.
- Contenido libre que pueda revelar información personal.
- Payloads que incluyan cualquiera de los anteriores.

`fbclid`, cookies y session IDs son identificadores pseudónimos, pero deben protegerse como datos potencialmente vinculables.

## Datos privados

Como mínimo deben permanecer en el esquema `private`:

- `contact_identifiers`.
- `raw_platform_events`.
- `sync_batches`.
- `audit_log`.
- Historial de merges, si en una fase posterior se implementa como tabla propia.
- Secretos o configuración de integraciones futuras.
- Datos internos de procesamiento y errores sensibles.

`contacts` debe contener la menor cantidad posible de PII directa.

## Superficie `api`

El esquema `api` puede exponer vistas o funciones controladas para:

- Resúmenes de campañas.
- Métricas agregadas de Meta.
- Contactos enmascarados.
- Leads sin identificadores innecesarios.
- Compras y reembolsos sin PII.
- Atribuciones vigentes.
- Reportes de campaña.
- Colas operativas limitadas por rol.
- Notas autorizadas.

No se exponen tablas raw ni identificadores completos al frontend.

## Datos prohibidos en `event_log.properties`

- Nombre completo.
- Email.
- Teléfono o WhatsApp.
- Dirección física.
- Datos de pago.
- Tokens, secretos o credenciales.
- Headers de autorización.
- Firmas de webhooks.
- Payloads completos de plataformas.
- Links privados de grupos.
- Notas libres sin sanitizar.
- Mensajes de error con PII.
- IDs externos sensibles que ya tengan una columna o relación dedicada.

Debe utilizarse `contact_id` y otras claves foráneas en lugar de duplicar PII.

## Retención de raw data

- La retención provisional de raw data real será de 180 días.
- Antes de operar en producción con datos reales, la política debe validarse desde las perspectivas legal, operativa y de seguridad.
- Raw data real no debe conservarse indefinidamente.
- Al terminar el periodo aprobado, los datos deben eliminarse o anonimizarse conforme a la política validada.

Antes de producción real también debe definirse:

- Tratamiento de backups.
- Procedimiento de supresión y anonimización.
- Excepciones legales o contables.
- Retención de errores y payloads fallidos.
- Responsables de aprobar excepciones.

## Reglas para `service_role`

- No forma parte de `admin`, `manager`, `analyst`, `operator` o `viewer`.
- Nunca se entrega al navegador.
- Nunca se incluye en variables `NEXT_PUBLIC_*`.
- Solo puede utilizarse en procesos confiables de servidor.
- Debe mantenerse fuera del repositorio.
- Su uso debe ser mínimo y auditable.
- No debe utilizarse para evitar diseñar políticas RLS.
- Debe rotarse si existe sospecha de exposición.
- No es requisito operativo de la Fase 1A.

## Riesgos de seguridad

- Exposición accidental de PII mediante JSON.
- Uso de `service_role` en frontend.
- Políticas RLS incompletas.
- Vistas que ejecuten con permisos excesivos.
- Exportaciones sin enmascaramiento.
- Logs con payloads o credenciales.
- Merges de contactos incorrectos.
- Roles almacenados en metadatos modificables por el usuario.
- Acceso excesivo de operadores o analistas.
- Retención de raw data más allá de 180 días sin autorización.
- Notas libres con información sensible.
- Datos reales incluidos accidentalmente en fixtures o mocks.
