# ADR-0002 — Lectura de facturas del correo de Gmail

- **Estado:** preliminar (OK): se revisa en el diseño arquitectónico.
- **Requisitos relacionados:** RF-CO-01..04, RF-PA-08

## Contexto
Las facturas y los resúmenes de tarjeta llegan al Gmail de la cuenta logueada. El importe y el
vencimiento de cada pago tienen que salir de ahí (RF-CO-01).

## Decisión (propuesta)
- Permiso de solo lectura de Gmail (`gmail.readonly`), con la aplicación de Google en **modo prueba**.
- Los correos nuevos se leen **al abrir la aplicación**, desde el navegador, sin servidor propio.
- Cada cuenta guarda el **asunto** de su correo; la búsqueda usa ese asunto y empieza en la fecha que
  indica su tarjeta (RF-PA-03).
- **Un lector (parser) por tipo de factura** (cuerpo del correo o PDF adjunto) que devuelve importe y
  vencimiento. Se arma con un correo real de ese tipo al construirlo, generado con IA como los parsers de
  Ferrebress (su ADR-0005).

## Consecuencias
- En modo prueba, Google pide volver a entrar cada 7 días y solo pueden entrar las cuentas agregadas a
  mano; el responsable lo acepta (RF-US-05). Publicarla exigiría una auditoría de seguridad paga.
- Si un correo no llega o no se puede leer, el importe se carga a mano (RF-PA-10).
- Los correos son datos personales: no se guardan fuera de la cuenta del usuario ni se suben al
  repositorio.
