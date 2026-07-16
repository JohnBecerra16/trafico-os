# 04 — PRD Funcional del MVP 1

> Documento de requerimientos funcionales. No contiene código ni detalles técnicos de implementación.

## Objetivo del MVP

Entregar una plataforma interna donde CEFIN pueda registrar, organizar y consultar toda la información operativa de sus campañas de tráfico (anuncios, métricas, leads, WhatsApp, webinars, ventas, reembolsos y aprendizajes), de forma manual, con una estructura de datos ya preparada para automatizar la captura en el futuro.

## Usuarios internos

| Usuario | Necesidad principal |
|---|---|
| Equipo de tráfico | Registrar campañas, conjuntos de anuncios, anuncios y métricas diarias |
| Equipo comercial / CRM | Registrar leads, clics a WhatsApp, asistencia, ventas y reembolsos |
| Dirección | Consultar dashboard y reportes de cierre para decidir |

*(En el MVP 1 todos los usuarios comparten un mismo nivel de acceso interno. La diferenciación de roles y permisos se prepara conceptualmente en [09-security-baseline.md](../security/09-security-baseline.md) pero no se implementa todavía.)*

## Problemas que resuelve

1. La información de campañas vive en hojas de cálculo distintas, sin estructura común.
2. No hay un lugar único para ver el recorrido completo de una campaña (de anuncio a venta).
3. Los aprendizajes de campañas pasadas no quedan documentados en ningún lado consultable.
4. No existe un reporte de cierre estandarizado; cada quien arma el suyo.

## Módulos funcionales

### 1. Autenticación (Login interno)
Acceso restringido al equipo interno de CEFIN mediante correo y contraseña. No hay registro público de usuarios; las cuentas se crean internamente.

### 2. Dashboard
Vista general con: campañas activas, gasto total del periodo, número de leads registrados, número de ventas registradas, y acceso rápido al detalle de cada campaña.

### 3. Campañas
Creación, edición y listado de campañas. Cada campaña tiene: nombre, objetivo, funnel asociado, oferta, fecha de inicio, fecha de cierre (opcional), estado (activa, pausada, cerrada) y presupuesto planeado.

### 4. Conjuntos de anuncios (Ad Sets)
Agrupación intermedia dentro de una campaña. Cada conjunto tiene nombre, público objetivo (descripción libre en el MVP) y estado.

### 5. Anuncios
Unidad más específica dentro de un conjunto. Cada anuncio tiene nombre, formato (imagen, video, carrusel, etc.), hook/copy (texto libre) y estado.

### 6. Métricas diarias
Registro de métricas por anuncio y por día: gasto, impresiones, clics, registros (leads reportados por Meta). Puede cargarse manualmente o mediante importación CSV.

### 7. Importación de campañas históricas
Permite subir un archivo CSV con datos de campañas, conjuntos, anuncios y métricas pasadas, para no perder el historial previo al usar TRÁFICO OS.

### 8. Detalle de campaña
Vista consolidada de una campaña específica: sus conjuntos, anuncios, métricas acumuladas, leads, WhatsApp, asistencia, ventas, reembolsos y notas.

### 9. Registro manual de leads reales
Formulario para registrar un lead validado como real, vinculado a una campaña (y opcionalmente a un anuncio específico).

### 10. Registro manual de clics a WhatsApp
Formulario para registrar cuántas personas hicieron clic hacia WhatsApp desde una campaña, en un periodo determinado.

### 11. Registro manual de asistencia (webinars)
Formulario para registrar cuántos inscritos asistieron efectivamente a un webinar asociado a una campaña.

### 12. Registro manual de ventas
Formulario para registrar una venta: monto, oferta, fecha, y campaña de origen (con nota o evidencia de por qué se atribuye a esa campaña, ver [06-attribution-model.md](../data/06-attribution-model.md)).

### 13. Registro manual de reembolsos
Formulario para registrar un reembolso, siempre vinculado a una venta previamente registrada.

### 14. Reporte automático de cierre de campaña
Al marcar una campaña como cerrada, el sistema genera automáticamente un resumen con: gasto total, leads, clics a WhatsApp, asistentes, ventas, reembolsos, y las notas/aprendizajes registrados durante la campaña.

### 15. Notas y aprendizajes
Espacio de texto libre asociado a una campaña para documentar qué funcionó, qué no, y qué probar después. Es la base inicial de la Campaign Memory.

### 16. Datos de prueba
Un conjunto de campañas, anuncios, métricas, leads y ventas ficticias para poder probar el sistema de punta a punta antes de usar datos reales.

## Flujos principales

**Flujo A — Alta y seguimiento de campaña nueva**
Login → Crear campaña → Crear conjuntos y anuncios → Registrar métricas diarias → Registrar leads/WhatsApp/asistencia/ventas conforme ocurren → Agregar notas → Cerrar campaña → Revisar reporte de cierre.

**Flujo B — Importación de campaña histórica**
Login → Importar CSV de campaña histórica → Revisar datos importados → Completar registros manuales faltantes (ventas, reembolsos, notas) → Cerrar campaña → Revisar reporte de cierre.

**Flujo C — Consulta directiva**
Login → Dashboard → Seleccionar campaña → Revisar detalle y reporte de cierre → Revisar notas y aprendizajes.

## Reglas de negocio

- Una campaña no puede cerrarse sin al menos una métrica diaria registrada (evita cierres vacíos).
- Un reembolso solo puede registrarse si existe una venta previa asociada.
- Una venta manual debe incluir una campaña de origen y una justificación mínima (nota de atribución); no puede quedar "sin origen" salvo que se marque explícitamente como "no atribuida" (ver [06-attribution-model.md](../data/06-attribution-model.md)).
- Un registro de Meta (lead reportado por la plataforma) no se cuenta como lead real hasta que alguien lo valide manualmente.
- Las métricas diarias son únicas por anuncio y día (no se pueden duplicar registros del mismo anuncio en la misma fecha).
- El reporte de cierre se genera automáticamente al cerrar la campaña y no se recalcula salvo que se reabra la campaña.

## Estados del sistema

**Estado de campaña:** `borrador` → `activa` → `pausada` (opcional) → `cerrada`.

**Estado de lead:** `registrado (Meta)` → `validado (real)` → `prospecto` (si muestra interés real) → `cliente` (si compra).

**Estado de venta:** `registrada` → `reembolsada` (si aplica).

**Estado de atribución:** `confirmada` · `alta confianza` · `probable` · `estimada` · `no atribuida` (detalle completo en [06-attribution-model.md](../data/06-attribution-model.md)).

## Dashboard inicial (contenido esperado)

- Lista de campañas activas con su estado y gasto acumulado.
- Totales del periodo: leads, ventas, reembolsos.
- Acceso directo al detalle de cada campaña.
- Acceso directo a campañas recientemente cerradas y sus reportes.

## Reporte de cierre de campaña (contenido esperado)

- Resumen de inversión (gasto total).
- Leads totales y leads reales validados.
- Clics a WhatsApp y entradas reales registradas.
- Asistentes a webinar (si aplica).
- Ventas totales y monto vendido.
- Reembolsos totales y monto reembolsado.
- Notas y aprendizajes registrados durante la campaña.

## Notas y aprendizajes (contenido esperado)

Texto libre estructurado por categoría sugerida: qué repetir, qué detener, qué probar después, objeciones detectadas, errores operativos. No es obligatorio llenar todas las categorías, pero se sugieren como guía.

## Datos de prueba necesarios

Ver detalle completo en el resumen final de este análisis. En resumen: 2-3 campañas de prueba con conjuntos, anuncios, métricas diarias, leads, WhatsApp, asistencia, ventas y reembolsos ficticios, cubriendo casos normales y casos límite (campaña sin ventas, venta con reembolso parcial, lead de Meta no validado, etc.).

## Criterios de aceptación del MVP

1. Un usuario interno puede iniciar sesión y ver el dashboard.
2. Se puede crear una campaña completa manualmente o importarla por CSV.
3. Se pueden registrar todos los eventos manuales del funnel (lead, WhatsApp, asistencia, venta, reembolso) asociados correctamente a una campaña.
4. El reporte de cierre se genera automáticamente y refleja con exactitud los datos registrados.
5. Existen notas y aprendizajes visibles en al menos una campaña.
6. El flujo completo (Flujo A) se puede ejecutar de principio a fin usando los datos de prueba, sin errores ni datos inconsistentes.

## Backlog funcional priorizado (MVP 1)

1. Login interno.
2. Modelo de datos base (Campaign, AdSet, Ad, DailyMetric).
3. CRUD de Campañas, Conjuntos y Anuncios.
4. Registro de métricas diarias + importación CSV.
5. Registro manual de leads reales.
6. Registro manual de WhatsApp.
7. Registro manual de asistencia.
8. Registro manual de ventas.
9. Registro manual de reembolsos.
10. Notas y aprendizajes.
11. Detalle de campaña (vista consolidada).
12. Dashboard básico.
13. Reporte automático de cierre de campaña.
14. Carga de datos de prueba.

*(El backlog completo, incluyendo fases futuras, está en [backlog.md](../backlog.md).)*
