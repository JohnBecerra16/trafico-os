# Preparación conceptual de Supabase

Esta carpeta reserva el lugar de los futuros adaptadores de Supabase Auth para navegador y servidor.

En la Fase 1A:

- No existe cliente operativo de Supabase.
- No se consulta ni escribe información externa.
- No existe proxy de sesión.
- No existe una tabla de perfiles ni un modelo de roles.
- No se instala el SDK hasta aprobar la tarea específica de Auth.
- El contrato público se limita a los placeholders de `.env.example`.
- `SUPABASE_SERVICE_ROLE_KEY` no forma parte del contrato.

Cuando se autorice Auth, deberán revisarse la documentación vigente de `@supabase/ssr`, las cookies, la protección de caché y la validación de identidad en servidor antes de crear `src/proxy.ts`.
