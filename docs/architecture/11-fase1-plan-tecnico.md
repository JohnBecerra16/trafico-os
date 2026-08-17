# 11 — Plan Técnico de la Fase 1A

> Plan para construir el esqueleto técnico de TRÁFICO OS con datos mock. Este documento no autoriza instalaciones ni cambios por sí mismo: cada ejecución requiere aprobación explícita. La Fase 1A no crea persistencia definitiva ni convierte las propuestas conceptuales actuales en un esquema de base de datos.

## 1. Estado y propósito

La Fase 0 dejó una base documental útil, pero [07-data-model.md](07-data-model.md), la [taxonomía de eventos](../data/05-event-taxonomy.md) y el [modelo de atribución](../data/06-attribution-model.md) continúan siendo propuestas conceptuales.

El modelo definitivo se resolverá y aprobará por separado en el chat/documento **“01 — Modelo de Datos y Atribución”**. Hasta entonces, ninguna estructura visual, fixture o tipo de TypeScript debe interpretarse como una entidad persistente aprobada.

El propósito de la Fase 1A es validar la base técnica, la navegación y la comunicación visual del producto sin comprometer el modelo de la Fase 1B.

## 2. Resultado esperado

Al terminar la Fase 1A deberá existir:

- Proyecto base con Next.js, TypeScript, App Router y Tailwind CSS.
- Estructura modular y fácil de extender.
- Layout interno responsive con navegación principal.
- Dashboard inicial con datos ficticios claramente marcados.
- Módulo visual de campañas con listado y detalle mock.
- Módulo visual de reporte de cierre con datos mock.
- Estados de carga, vacío, error y no encontrado.
- Contrato mínimo de configuración pública mediante **.env.example**.
- Preparación conceptual para Supabase Auth SSR, sin tabla **profiles** definitiva.
- Documentación de límites y preparación para integraciones futuras.
- Verificaciones de lint, tipos, pruebas del esqueleto y build.

## 3. Fuera de alcance

La Fase 1A no incluye:

- Persistencia real, migraciones, tablas, SQL, seeds o tipos generados desde Supabase.
- CRUD funcional o formularios que guarden información.
- Importación CSV operativa.
- Proyecto Supabase con datos reales.
- Tabla **profiles**, roles definitivos o políticas RLS del dominio.
- Uso de **SUPABASE_SERVICE_ROLE_KEY**.
- Integraciones con Meta Ads, ActiveCampaign, Hotmart, WhatsApp o plataformas de webinar.
- Decision Engine, recomendaciones, alertas, agentes o automatizaciones.
- Datos personales o comerciales reales.
- Reglas definitivas de atribución.

Todo lo anterior queda reservado para la Fase 1B o fases posteriores, según [backlog.md](../backlog.md).

## 4. Base técnica propuesta

| Tecnología | Línea recomendada | Criterio |
|---|---|---|
| Next.js | **16.2.x** | App Router y Turbopack estable. El patch exacto se verificará y fijará antes de instalar. |
| React / React DOM | **19.2.x** | Línea compatible con Next.js 16; se fijará el patch compatible al instalar. |
| TypeScript | **5.x** | Tipado estricto para código y view models. |
| Tailwind CSS | **4.x** | Estilos del esqueleto visual. |
| Node.js | LTS compatible con Next.js 16 | Se verificará antes del scaffolding; Next.js 16 requiere Node.js 20.9 o superior. |

No se utilizará una versión flotante sin revisar lo que resuelve el package manager. El manifiesto y el lockfile deberán conservar versiones reproducibles.

## 5. Estructura propuesta

~~~text
trafico-os/
├── docs/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/
│   │   ├── (internal)/
│   │   │   ├── dashboard/
│   │   │   ├── campaigns/
│   │   │   │   └── [campaignId]/
│   │   │   ├── closing-report/
│   │   │   └── layout.tsx
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── charts/
│   │   └── feedback/
│   ├── features/
│   │   ├── dashboard/
│   │   ├── campaigns/
│   │   └── closing-report/
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── browser.ts
│   │   │   └── server.ts
│   │   ├── env.ts
│   │   └── utils.ts
│   ├── mocks/
│   │   ├── dashboard.ts
│   │   ├── campaigns.ts
│   │   └── closing-report.ts
│   ├── types/
│   │   └── view-models.ts
│   └── proxy.ts
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
└── README.md
~~~

Esta es una propuesta de scaffolding, no una lista de archivos ya creados. Si se mantiene Next.js 16, la convención será **proxy.ts**, no **middleware.ts**.

Durante la Fase 1A solo existirán tipos de presentación. No se creará un archivo de tipos derivados de una base de datos.

## 6. Dependencias previstas

Ninguna dependencia se instala durante esta reconciliación. Para el scaffolding posterior se prevé el conjunto mínimo:

| Paquete | Propósito en Fase 1A |
|---|---|
| next, react, react-dom | Framework y renderizado. |
| typescript y tipos asociados | Tipado estático. |
| tailwindcss, @tailwindcss/postcss | Estilos. |
| eslint, eslint-config-next | Calidad estática. |
| zod | Validar configuración y entradas mock cuando sea útil. |
| @supabase/supabase-js | Cliente público base para la preparación de Auth. |
| @supabase/ssr | Preparación del manejo SSR de sesiones mediante cookies. |

Los paquetes de Supabase no autorizan acceso a datos del dominio. Su incorporación se revisará al preparar Auth y podrá posponerse si el esqueleto visual todavía no la necesita.

No se incorporarán SDKs de integraciones, ORM, automatización ni estado global por anticipación.

## 7. Variables de entorno de referencia

La Fase 1A solo contempla un **.env.example** con placeholders:

~~~dotenv
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_placeholder
~~~

Reglas:

- No se crea ni modifica **.env.local** sin autorización específica.
- No se versionan credenciales reales.
- No se incluye **SUPABASE_SERVICE_ROLE_KEY** en el contrato de la Fase 1A.
- La publishable key no reemplaza las políticas de autorización que deberán diseñarse en la Fase 1B.
- La interfaz mock debe poder desarrollarse sin conexión externa.

## 8. Preparación conceptual de autenticación

La estructura reservará **/login**, el grupo de rutas **(internal)** y **proxy.ts** para un flujo SSR futuro:

1. Usuario interno sin registro público.
2. Inicio de sesión mediante Supabase Auth.
3. Sesión almacenada y renovada mediante cookies SSR.
4. Verificación de identidad en servidor antes de mostrar rutas internas.
5. Cierre de sesión y retorno a **/login**.

En Fase 1A no se define una tabla **profiles**, un sistema definitivo de roles ni permisos de dominio. Tampoco se debe crear un bypass de autenticación que pueda llegar accidentalmente a producción.

Mientras Auth no sea operativa, el esqueleto no se considera apto para producción ni para datos reales.

## 9. View models y datos mock

Los mocks describen lo que cada pantalla necesita mostrar, no cómo se guardarán los datos.

Reglas obligatorias:

- Los tipos tendrán nombres de presentación, no nombres de tablas.
- Los fixtures estarán separados de componentes y adaptadores de Supabase.
- Todos los nombres, contactos, importes y campañas serán ficticios.
- La UI indicará visiblemente que los datos son mock.
- No se inferirá que un registro de Meta es un lead real.
- No se inferirá que un clic a WhatsApp es una entrada real.
- No se declarará ganador un anuncio únicamente por CPL.
- Dato observado, interpretación y recomendación se mostrarán como conceptos diferentes.
- Cuando se apruebe el modelo definitivo, una capa de adaptación traducirá las entidades persistentes a view models sin obligar a rediseñar la UI.

## 10. Pantallas mínimas de Fase 1A

| Ruta propuesta | Alcance visual |
|---|---|
| /login | Estructura visual de acceso; Auth operativa requiere una tarea aprobada por separado. |
| /dashboard | KPIs, embudo, tendencias y cobertura de datos mock. |
| /campaigns | Listado y filtros visuales de campañas mock. |
| /campaigns/[campaignId] | Detalle visual con anuncios, métricas y señales del funnel mock. |
| /closing-report | Reporte ficticio con resultados, cobertura y aprendizajes. |

No se incluyen altas, ediciones, borrados, importaciones ni otros flujos que aparenten guardar información.

## 11. Orden de implementación de Fase 1A

Este orden comienza únicamente después de aprobar el scaffolding:

1. Verificar instrucciones locales, estado de Git, Node.js y package manager.
2. Confirmar versiones exactas y crear el proyecto base.
3. Configurar TypeScript estricto, Tailwind, ESLint y scripts de calidad.
4. Crear **.gitignore**, **.env.example** y validación segura de configuración.
5. Crear la estructura modular y los grupos de rutas.
6. Definir view models de UI sin semántica de persistencia.
7. Crear fixtures ficticios y etiquetados como mock.
8. Construir componentes base y layout interno.
9. Construir dashboard, campañas, detalle y reporte de cierre con mocks.
10. Preparar el contrato de Auth SSR y **proxy.ts** en una tarea explícitamente aprobada, sin **profiles** ni datos del dominio.
11. Añadir estados de error, vacío, carga y no encontrado.
12. Documentar límites de fase y decisiones pendientes.
13. Ejecutar lint, typecheck, pruebas y build.
14. Revisar el diff y detenerse antes de cualquier persistencia o integración.

Cada bloque debe revisarse antes de avanzar. No se desplegará ni conectará un servicio externo sin autorización específica.

## 12. Criterios de aceptación

La Fase 1A estará lista cuando:

- La aplicación compile y pase lint, typecheck y pruebas acordadas.
- Las rutas visuales puedan recorrerse con datos mock.
- Los mocks estén identificados y aislados de la infraestructura.
- No existan artefactos de base de datos ni tipos generados desde ella.
- No existan secretos ni datos reales.
- No existan integraciones, automatizaciones, agentes o recomendaciones operativas.
- La estructura pueda adaptarse al modelo definitivo sin tratar los view models como entidades persistentes.
- Las limitaciones de Auth estén documentadas mientras el acceso no sea operativo.

## 13. Compuerta para iniciar Fase 1B

Antes de implementar persistencia deberán aprobarse en **“01 — Modelo de Datos y Atribución”**, como mínimo:

- Granularidad individual, agregada o híbrida del recorrido.
- Identidad y deduplicación de personas, eventos y ventas.
- Cardinalidad entre campañas, funnels, ofertas, anuncios y personas.
- Modelo y estados de atribución, incluida la evidencia exigida.
- Propósito de EventLog: auditoría, integración o fuente de verdad.
- Ciclo de vida y versionado del reporte de cierre.
- Moneda, precisión monetaria, zona horaria y definición de periodos.
- Estrategia de usuarios internos, perfiles, roles y RLS.
- Tratamiento de PII, retención, borrado y ambientes de prueba.
- Idempotencia para futuras importaciones y webhooks.

Solo después de esa aprobación se redactará un plan separado para la Fase 1B.

## 14. Riesgos abiertos

- Los mocks pueden influir indebidamente en el futuro modelo si no se mantienen como view models.
- La trazabilidad individual no será posible si el modelo definitivo conserva únicamente métricas agregadas.
- La atribución puede producir falsa certeza si se presenta una hipótesis como hecho.
- Un esqueleto sin Auth operativa no es apto para producción ni datos reales.
- Una configuración SSR incorrecta puede exponer sesiones mediante caché compartida.
- La incorporación prematura de privilegios elevados aumentaría innecesariamente el riesgo de seguridad.
- Versiones y APIs del stack deben revalidarse justo antes de instalar.

## 15. Commits sugeridos

Para esta reconciliación documental:

~~~text
docs: alinear Fase 1A con modelo de datos pendiente
~~~

Para el futuro scaffolding, después de aprobación explícita:

~~~text
chore: inicializar esqueleto técnico de TRÁFICO OS
~~~

## Fuentes técnicas de referencia

- [Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16)
- [Instalación de Next.js](https://nextjs.org/docs/app/getting-started/installation)
- [Supabase Auth con Next.js](https://supabase.com/docs/guides/auth/quickstarts/nextjs)
- [Selección de paquetes de Supabase](https://supabase.com/docs/guides/auth/choosing-a-server-package)
