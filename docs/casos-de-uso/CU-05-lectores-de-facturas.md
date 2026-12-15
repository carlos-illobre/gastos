# CU-05 — Lectores de facturas

**Objetivo:** un lector (parser) por cada tipo de factura.
**Actores:** —
**Requisitos:** RF-CO-02, RF-CO-03, RF-CO-05.
**Dependencias:** CU-04 (dura: el contrato).

## Trabajo
- Un lector por tipo: luz, gas, agua, ABL, expensas, internet, celular (Claro), salud, educación,
  impuestos, servicios profesionales, suscripciones y el resumen de cada tarjeta (Mercado Pago, Ualá).
- Cada lector se arma con un correo real de ese tipo, que el responsable pasa al construirlo. El correo
  no se sube al repositorio (Constitución, art. 9); las pruebas usan un correo inventado con la misma
  forma.
- Cada lector es una tarea independiente: se pueden hacer todos en paralelo.
