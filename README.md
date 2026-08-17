# TRÁFICO OS

Sistema Operativo de Inteligencia Comercial de CEFIN.

> TRÁFICO OS no existe para mostrar datos. Existe para mejorar decisiones.

## Estado actual

El repositorio está en **Fase 1A**: esqueleto técnico y visual con datos ficticios. No existe persistencia, conexión operativa con Supabase, integración externa ni automatización.

## Stack

- Next.js 16.3.1 con App Router y Turbopack.
- React 19.2.8.
- TypeScript 5.9.3 en modo estricto.
- Tailwind CSS 4.3.3.
- npm y `package-lock.json` para instalaciones reproducibles.

## Requisitos

- Node.js 20.9 o superior. El scaffolding se validó con Node.js 22.22.3.
- npm 10 o superior.

## Inicio local

La interfaz mock no necesita variables de entorno ni servicios externos:

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

No es necesario crear `.env.local`. El archivo `.env.example` documenta únicamente el contrato público reservado para una tarea futura de Supabase Auth.

## Scripts

| Comando | Propósito |
|---|---|
| `npm run dev` | Servidor de desarrollo. |
| `npm run lint` | Validación ESLint. |
| `npm run typecheck` | Validación TypeScript sin emitir archivos. |
| `npm run build` | Build optimizado de producción. |
| `npm start` | Servir un build ya generado. |

## Rutas de Fase 1A

- `/dashboard`: visión general ficticia.
- `/campaigns`: listado mock.
- `/campaigns/[id]`: detalle mock de campaña.
- `/reports`: reportes preliminar y final ficticios.
- `/mock-data`: alcance y límites de los fixtures.
- `/login`: estructura conceptual, sin Auth operativa.

## Límites

- Los tipos bajo `src/lib/types` son view models de UI, no entidades de base de datos.
- Los fixtures bajo `src/lib/mock-data` son totalmente ficticios.
- No hay tablas, migraciones, SQL, seeds ni datos reales.
- No hay SDK de Supabase instalado ni `src/proxy.ts` operativo.
- No hay integraciones, agentes, recomendaciones o automatizaciones.
- La Fase 1B está bloqueada hasta aprobar “01 — Modelo de Datos y Atribución”.

La arquitectura y el registro de implementación están en [`docs/architecture`](docs/architecture/).
