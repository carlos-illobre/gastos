# CU-07 — Historial y detalle del mes

**Objetivo:** ver lo pagado mes a mes, como la planilla, y el detalle de cada mes.
**Actores:** el usuario.
**Requisitos:** RF-HI-01, RF-HI-04 a 08.
**Dependencias:** CU-02 (dura: las columnas); CU-03 (blanda: los pagos).

## Flujos
- **Grilla:** una fila por mes, una columna por cuenta visible y el total (lo pagado). Se desliza de
  costado con el mes y el total fijos; destaca el gasto más grande de cada mes y lo que falta pagar
  del mes en curso; muestra si el total subió o bajó contra el mes anterior.
- **Detalle del mes:** al tocar una fila. Cada pago con estado, importe, recargo, descuento, lo pagado,
  su parte del total y el cambio contra el mes anterior.
- **Corregir el mes anterior:** durante los primeros 10 días del mes siguiente, importe, recargo y
  descuento, y devolver a Vencidas un pago marcado como pagado por error. Después, solo lectura.
