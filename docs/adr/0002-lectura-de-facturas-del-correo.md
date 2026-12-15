# ADR-0002 — Lectura de facturas del correo de Gmail

- **Estado:** preliminar (OK): se revisa en el diseño arquitectónico. → Q-23, Q-24
- **Requisitos relacionados:** RF-CO-01..04, RF-PA-08

## Contexto
Las facturas y los resúmenes de tarjeta llegan al Gmail de la cuenta logueada. El importe y el
vencimiento de cada pago tienen que salir de ahí, sin carga manual (Constitución, art. 6).

## Decisión (propuesta)
- Permiso de solo lectura de Gmail (`gmail.readonly`), con la aplicación de Google en **modo prueba**.
- Los correos nuevos se leen **al abrir la aplicación**, desde el navegador, sin servidor propio.
- Un **lector por remitente** (cuerpo del correo o PDF adjunto) que devuelve cuenta, importe y
  vencimiento; los lectores los genera una IA, como los parsers de Ferrebress (su ADR-0005). Un formato
  desconocido se manda a un modelo de IA de bajo costo (su ADR-0004).

## Consecuencias
- En modo prueba, Google pide volver a entrar cada 7 días y solo pueden entrar las cuentas agregadas a
  mano. Publicarla exigiría una auditoría de seguridad paga.
- Si un correo no se puede leer, el pago se carga a mano (excepción del art. 6.2). → Q-22
- Los correos son datos personales: no se guardan fuera de la cuenta del usuario ni se suben al
  repositorio.
