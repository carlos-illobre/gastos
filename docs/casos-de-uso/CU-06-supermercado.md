# CU-06 — Supermercado

**Objetivo:** saber cuánto se gasta en supermercado, sin contarlo dos veces.
**Actores:** la aplicación.
**Requisitos:** RF-CO-04.
**Dependencias:** CU-05 (dura: el lector del resumen de cada tarjeta).

## Flujos
- Con las compras del resumen de cada tarjeta, se suman las de los comercios cuyo nombre es el de una
  cadena de supermercado. El detalle se define al armar el lector del resumen.
- Se muestra como columna **informativa** de la grilla: no suma al total del mes ni tiene tarjeta.
