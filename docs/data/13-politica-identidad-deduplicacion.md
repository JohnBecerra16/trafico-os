# Política de identidad y deduplicación

## Objetivo

Mantener una identidad central sin mezclar personas distintas ni depender de un único proveedor.

- `contacts` representa a una persona o identidad comercial.
- `contact_identifiers` conserva los identificadores asociados.
- Un contacto puede tener varios emails, teléfonos, IDs externos y sesiones.
- Un identificador puede cambiar de estado sin borrar su historial.

## Clasificación de identificadores

### Fuertes

Pueden permitir merge automático cuando coinciden exactamente, están verificados, pertenecen al mismo ámbito y no contradicen otro identificador fuerte:

- `activecampaign_contact_id`, dentro de la misma cuenta.
- `hotmart_buyer_id`, dentro del mismo proveedor o cuenta.
- Otros IDs externos cuya unicidad esté documentada.
- Un email verificado por la fuente autoritativa, sujeto a las reglas de normalización aprobadas.

### Medios

Sirven para encontrar candidatos, pero normalmente necesitan evidencia adicional:

- Email normalizado no verificado.
- Teléfono o WhatsApp normalizado.
- `hotmart_transaction_email`.
- `external_id` cuya semántica o ámbito no esté completamente documentado.

### Débiles

Nunca deben fusionar contactos por sí solos:

- `fbclid`.
- `session_id`.
- Cookies.
- UTM.
- Dirección IP.
- User agent.
- Nombre o apellidos.
- Similitud textual.
- Campaña, landing o grupo compartido.
- Coincidencia aproximada de fecha, producto o importe.

## Normalización de email

Para comparación:

1. Eliminar espacios exteriores.
2. Aplicar normalización Unicode consistente.
3. Convertir a minúsculas para la llave normalizada.
4. Validar la estructura básica.
5. Conservar el valor original protegido cuando sea necesario para operación.
6. No eliminar puntos ni sufijos como `+tag`.
7. No aplicar reglas específicas de Gmail u otros proveedores.

El tratamiento de dominios internacionalizados y emails técnicamente sensibles a mayúsculas queda **PENDIENTE**.

## Normalización de teléfono y WhatsApp en México

- El formato objetivo es E.164.
- Un número de México se normaliza como `+52` seguido de diez dígitos.
- Se eliminan espacios, guiones y paréntesis antes de validar.
- Un número nacional de diez dígitos solo recibe `+52` cuando el contexto de país es México.
- Si llega en el formato histórico `+521` seguido de diez dígitos, se elimina el `1` histórico y se normaliza como `+52` seguido de esos diez dígitos.
- No se infiere México cuando el país es ambiguo.
- WhatsApp reutiliza el teléfono normalizado, pero conserva el tipo de identificador y proveedor.
- El valor original se conserva protegido para trazabilidad.

## Merge automático

Solo se permite cuando:

- Coincide exactamente un identificador fuerte normalizado.
- El proveedor y su ámbito coinciden.
- El identificador está verificado o procede de una fuente autoritativa.
- No existe contradicción con otro identificador fuerte.
- El proceso utiliza una llave de idempotencia.
- El merge queda registrado en auditoría.

Una coincidencia de teléfono o email no verificado no debe ser suficiente si existen señales contradictorias.

## Revisión manual

Se requiere cuando:

- Un identificador apunta a más de un contacto.
- Coinciden emails, pero difieren identificadores fuertes.
- Coincide un teléfono compartido por varias personas.
- Hotmart y ActiveCampaign ofrecen identidades incompatibles.
- Hay múltiples candidatos con evidencia similar.
- Se pretende dividir o revertir un merge anterior.
- El ámbito de un ID externo no está claro.

## Prevención de mezclas incorrectas

- No sobrescribir identificadores anteriores.
- Mantener procedencia, ámbito, verificación y fechas.
- No promover un identificador débil a fuerte por frecuencia.
- No fusionar por nombre, navegación o comportamiento.
- No hacer merges transitivos sin revisar conflictos.
- Bloquear el merge automático ante identificadores fuertes contradictorios.
- Mantener un contacto maestro y trazabilidad de contactos fusionados.
- Permitir reversión lógica; no borrar el contacto absorbido.

## Auditoría de merges

Durante el MVP 1, cada merge se registrará en `audit_log`. Una tabla dedicada `contact_merges` queda reservada para una fase posterior si el volumen o las necesidades de reversión lo requieren.

Cada registro debe conservar:

- Contacto principal.
- Contacto absorbido.
- Identificadores antes y después.
- Regla o evidencia utilizada.
- Usuario o proceso responsable.
- Fecha y hora.
- Resultado automático o manual.
- Conflictos detectados.
- Motivo de una reversión.
