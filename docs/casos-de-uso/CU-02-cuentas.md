# CU-02 — Cuentas (columnas)

**Objetivo:** mantener las cosas que se pagan cada mes: las columnas de la grilla.
**Actores:** el usuario.
**Requisitos:** RF-HI-02, RF-HI-03, RF-PA-03, RF-PA-03.2.
**Dependencias:** CU-01 (dura: la planilla).

## Datos de una cuenta
Nombre, asunto del correo de su factura, día del mes desde el que se busca la factura, medio de pago
recomendado (texto libre), orden y visible u oculta. Valen para todos los meses.

## Flujos
- **Agregar:** desde el «+» de la grilla, con sus datos. Su tarjeta aparece en el tablero **ya en el
  mes en curso**.
- **Editar los datos:** desde la tarjeta del tablero o el encabezado de su columna.
- **Renombrar** y **mover** la columna. El nombre nuevo se ve en **todos los meses**, también los
  anteriores: es la misma cuenta.
- **Ocultar:** deja de verse; sus datos siguen en la planilla. Si tiene un pago sin pagar, esa tarjeta
  **sigue en el tablero hasta pagarse**; desde el mes siguiente ya no se crea. **Mostrar** otra vez una
  oculta.
