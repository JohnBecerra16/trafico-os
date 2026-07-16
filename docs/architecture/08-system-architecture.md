# 08 — Arquitectura del Sistema (Conceptual)

> Diseño técnico conceptual. **No se implementa nada en este documento**, es la referencia para cuando se apruebe avanzar a desarrollo.

## Arquitectura por capas

TRÁFICO OS se organiza en capas, de abajo hacia arriba, tal como lo define la visión del producto:

```
Integraciones (futuras: Meta, ActiveCampaign, Hotmart, WhatsApp, Webinars)
        ↓
Eventos (EventLog — captura estandarizada de lo que ocurre)
        ↓
Modelo de Datos (entidades: Campaign, Lead, Order, etc.)
        ↓
Motor de Atribución (vincula eventos/ventas con campañas)
        ↓
Módulos de Dominio (Campañas, Leads, WhatsApp, Webinars, Ventas, Reembolsos, Notas)
        ↓
Campaign Memory / Memoria Organizacional (aprendizajes reutilizables)
        ↓
Decision Engine (reglas + memoria + IA → recomendaciones)
        ↓
Agentes (inteligencia especializada que usa el Decision Engine y los módulos)
        ↓
Automatizaciones (acciones ejecutadas bajo reglas, permisos y auditoría)
```

En el **MVP 1** solo se construyen las capas de **Modelo de Datos** y **Módulos de Dominio**, con **Eventos** capturándose desde ya (aunque generados manualmente) para que las capas superiores tengan datos históricos disponibles cuando se activen.

## Estructura sugerida del repositorio

```
trafico-os/
├── docs/                      # Documentación (este conjunto de documentos)
│   ├── product/
│   ├── data/
│   ├── architecture/
│   └── security/
├── app/                       # Next.js App Router
│   ├── (auth)/                 # Rutas de login/autenticación
│   ├── (dashboard)/             # Rutas internas protegidas
│   │   ├── campaigns/
│   │   ├── dashboard/
│   │   └── ...
│   └── api/                    # Rutas de API internas (route handlers)
├── components/                 # Componentes de interfaz reutilizables
├── lib/                        # Lógica compartida (clientes, utilidades, validaciones)
│   ├── supabase/               # Configuración de cliente Supabase
│   ├── domain/                 # Lógica de dominio (módulos: campañas, ventas, etc.)
│   └── events/                 # Utilidades para registrar EventLog
├── types/                      # Tipos de TypeScript compartidos
├── supabase/                   # Migraciones y configuración de Supabase (fase de implementación)
├── public/                     # Archivos estáticos
├── .env.local                  # Variables de entorno locales (nunca versionado)
└── package.json
```

Esta estructura es una propuesta; se ajustará al aprobar la fase de implementación.

## Separación frontend / backend

Next.js con App Router permite mantener frontend y backend dentro del mismo proyecto, separando responsabilidades así:

- **Frontend (componentes de servidor y cliente en `app/`):** interfaz de usuario, formularios, dashboard.
- **Backend (route handlers en `app/api/` y lógica en `lib/domain/`):** validaciones, reglas de negocio, acceso a datos.
- **Ningún acceso directo a la base de datos desde el navegador.** Todo pasa por el backend de Next.js o por las políticas de seguridad de Supabase (Row Level Security).

## Supabase como base de datos y autenticación

- **PostgreSQL (vía Supabase)** como base de datos relacional para todas las entidades del modelo de datos.
- **Supabase Auth** para el login interno del MVP 1 (correo/contraseña), evitando construir un sistema de autenticación propio.
- **Row Level Security (RLS)** de Supabase como mecanismo recomendado para controlar qué usuarios internos pueden ver o modificar qué datos, preparando el terreno para roles diferenciados en el futuro.

## Captura futura de eventos

El diseño contempla que `EventLog` sea el punto central de captura de eventos, ya sea que vengan de:

- Acciones manuales del equipo (MVP 1).
- Webhooks de integraciones futuras (Meta, ActiveCampaign, Hotmart, WhatsApp).
- Automatizaciones internas del propio sistema (fase futura).

Esto evita tener que rediseñar la forma de registrar eventos cuando se agreguen integraciones: solo cambia la fuente del evento, no su estructura.

## Preparación para integraciones externas

- El modelo de datos ya distingue entre datos "reportados por la plataforma" (ej. registro de Meta) y "datos validados" (ej. registro real), para que cuando lleguen las integraciones automáticas, el sistema ya sepa tratarlas con el nivel de confianza correcto.
- Se recomienda que cada integración futura se implemente como un módulo independiente que traduce los datos externos al formato de `EventLog` y a las entidades del modelo de datos, sin tocar la lógica de los módulos de dominio.

## Preparación para agentes futuros

- Los agentes (Traffic Agent, CRM Agent, Sales Agent, etc.) se diseñan, desde el inicio, como consumidores de los módulos de dominio y del Decision Engine — nunca como reemplazo de ellos (principio central de arquitectura, ver [02-domain-model.md](../product/02-domain-model.md)).
- La arquitectura deja espacio para que, en el futuro, cada agente opere como un servicio o proceso independiente que lee del modelo de datos y de la Campaign Memory, y escribe recomendaciones/alertas — sin acceso de escritura directo a los módulos operativos.

## Preparación para Automation Layer

- Ninguna automatización se ejecuta directamente sobre los módulos operativos. Toda automatización futura pasa por una capa explícita de reglas (`AutomationRule`) con registro de auditoría (`AutomationExecution`), permisos definidos y posibilidad de intervención humana.
- Esta capa se diseña, pero no se construye, en el MVP 1.

## Manejo de variables de entorno

- Ningún secreto (claves de Supabase, credenciales de integraciones futuras) se expone en el frontend.
- Las claves con privilegios elevados (ej. `service_role` de Supabase) solo se usan en el backend (route handlers o funciones de servidor), nunca en componentes de cliente.
- Variables de entorno se gestionan mediante `.env.local` en desarrollo y variables de entorno del proveedor (Vercel) en producción; nunca se versionan en git.

## Principios de modularidad

- Cada módulo de dominio (Campañas, Leads, WhatsApp, Webinars, Ventas, Reembolsos, Notas) debe poder evolucionar de forma independiente.
- La lógica de negocio vive en `lib/domain/`, separada de la interfaz, para que agentes o automatizaciones futuras puedan reutilizarla sin duplicar reglas.
- Ninguna integración futura debe requerir cambios estructurales en los módulos existentes; solo debe alimentar el modelo de datos y el `EventLog`.

## Estrategia de escalabilidad

- El MVP 1 no requiere alta escala (uso interno de un equipo reducido), por lo que Supabase (PostgreSQL gestionado) y Vercel son suficientes.
- El diseño modular permite, si el volumen de datos crece (por ejemplo, al integrar Meta Ads con métricas de muchos anuncios diarios), optimizar consultas o mover procesamiento pesado a funciones de servidor o jobs programados, sin rediseñar el modelo de datos.

## Estrategia de logs y auditoría

- `EventLog` es la fuente principal de trazabilidad de lo que ocurre en el sistema.
- Toda entidad crítica (Campaign, Order, Refund, CampaignLearning) registra autor y fecha de creación/modificación.
- Las capas futuras de automatización (`AutomationExecution`, `ApprovalRequest`) se diseñan como registros inmutables (append-only) para garantizar auditoría completa de cualquier acción automatizada.

## Riesgos técnicos identificados

- **Doble responsabilidad de Next.js (frontend + backend):** requiere disciplina para no filtrar lógica de negocio sensible al cliente. Mitigación: mantener toda la lógica de dominio en el backend (`lib/domain/`, route handlers) y usar RLS de Supabase como segunda capa de defensa.
- **Dependencia de registro manual en el MVP 1:** el sistema es tan bueno como los datos que el equipo registre a tiempo. Mitigación: diseño de formularios simples y el reporte de cierre como incentivo de uso constante.
- **Crecimiento futuro del modelo de datos (integraciones, agentes, automatización):** riesgo de sobre-diseñar el MVP 1. Mitigación: las entidades futuras se documentan pero no se implementan hasta que haya una necesidad real validada.
- **Repositorio git actual:** se detectó una configuración de control de versiones que requiere atención antes de iniciar el desarrollo (ver detalle y recomendación en el resumen final de este análisis).
