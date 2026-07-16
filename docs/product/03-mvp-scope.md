# 03 — Alcance del MVP 1

## Objetivo del MVP 1

Construir el **sistema nervioso** de TRÁFICO OS: el lugar único donde se registra y organiza toda la información de campañas, leads, WhatsApp, webinars, ventas y reembolsos — de forma manual por ahora — para dejar de depender de hojas de cálculo dispersas, y dejar la base lista para automatizar la captura de datos más adelante.

## Qué incluye el MVP 1

- **Login interno** para el equipo de CEFIN (acceso controlado, no público).
- **Dashboard básico** con visión general de campañas activas y sus métricas principales.
- **Campañas**: creación y gestión de campañas.
- **Conjuntos de anuncios**: agrupación intermedia entre campaña y anuncio.
- **Anuncios**: unidad más específica de creatividad/pieza publicitaria.
- **Métricas diarias**: gasto, impresiones, clics, registros, etc., por anuncio/día.
- **Importación manual o CSV** de campañas históricas, para no perder el historial previo.
- **Detalle de campaña**: vista consolidada de todo lo relacionado a una campaña.
- **Registro manual de leads reales**.
- **Registro manual de clics a WhatsApp**.
- **Registro manual de asistencia** (webinars).
- **Registro manual de ventas**.
- **Registro manual de reembolsos**.
- **Reporte automático de cierre de campaña**, generado a partir de los datos registrados.
- **Notas y aprendizajes** por campaña (la base inicial de la Campaign Memory).
- **Datos de prueba** para validar el sistema antes de usarlo con datos reales.
- **Estructura de datos preparada** para integrar en el futuro Meta Ads, ActiveCampaign, Hotmart y WhatsApp, sin necesidad de rediseñar el sistema.

## Qué queda fuera del MVP 1

- Integraciones automáticas con Meta Ads, ActiveCampaign, Hotmart, WhatsApp, WhatsApp Groups, Zoom o Meet.
- Cualquier forma de inteligencia artificial, recomendación automática o agente.
- Decision Engine funcional (solo se deja diseñado conceptualmente).
- Automatizaciones de cualquier tipo.
- Roles y permisos avanzados más allá de acceso interno básico.
- Reportes avanzados de rentabilidad multi-campaña o comparativos históricos automatizados.

## Flujo principal (MVP 1)

1. Un usuario interno inicia sesión.
2. Crea o importa una campaña, con sus conjuntos de anuncios y anuncios.
3. Registra las métricas diarias de cada anuncio (manual o vía CSV).
4. A medida que la campaña avanza, registra manualmente: leads reales, clics a WhatsApp, asistencia a webinars, ventas y reembolsos.
5. Agrega notas y aprendizajes durante o al finalizar la campaña.
6. Al cerrar la campaña, el sistema genera automáticamente un reporte de cierre con lo registrado.
7. Ese reporte y esas notas quedan disponibles como referencia para futuras campañas.

## Usuarios internos del MVP 1

- **Equipo de tráfico**: crea y gestiona campañas, anuncios y métricas.
- **Equipo comercial / CRM**: registra leads, WhatsApp, asistencia y ventas.
- **Dirección**: consulta dashboard y reportes de cierre para tomar decisiones.

*(La definición detallada de roles y permisos se resuelve en [09-security-baseline.md](../security/09-security-baseline.md); en el MVP 1 puede tratarse como un único rol interno con acceso completo, dejando la estructura preparada para roles diferenciados después.)*

## Módulos incluidos en el MVP 1

Campañas · Conjuntos de anuncios · Anuncios · Métricas diarias · Leads · WhatsApp (manual) · Webinars/Asistencia (manual) · Ventas (manual) · Reembolsos (manual) · Notas y Aprendizajes · Reporte de cierre · Dashboard · Login interno.

## Módulos futuros (fuera del MVP 1)

Integraciones (Meta, ActiveCampaign, Hotmart, WhatsApp, Webinars) · Campaign Memory avanzada · Decision Engine funcional · Recomendaciones y Alertas · Agentes especializados · Automation Layer.

## Criterios para considerar el MVP 1 listo

- Un usuario interno puede iniciar sesión de forma segura.
- Se puede crear una campaña completa (con conjuntos de anuncios, anuncios y métricas) desde cero o importarla por CSV.
- Se puede registrar manualmente cada tipo de evento clave del funnel (lead, WhatsApp, asistencia, venta, reembolso) y asociarlo a una campaña.
- El reporte de cierre de campaña se genera automáticamente y refleja correctamente los datos registrados.
- Existen notas y aprendizajes asociados a al menos una campaña de prueba.
- El sistema fue probado con datos de prueba de principio a fin (flujo completo) sin errores.
- El modelo de datos soporta, sin cambios estructurales mayores, la incorporación futura de integraciones automáticas.
