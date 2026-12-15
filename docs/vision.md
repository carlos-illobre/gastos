# Visión del producto

**Gastos**: aplicación web personal para llevar las cuentas y servicios que se pagan cada mes.

## Problema
Las cuentas del mes (servicios, impuestos, tarjetas, suscripciones, expensas…) se anotan en una
planilla de Excel con un mes por fila y una cuenta por columna. La planilla no dice qué falta pagar,
qué venció ni qué vence pronto, y compararlas mes contra mes es manual.

## Objetivo
- Saber en todo momento qué cuentas del mes están **pendientes**, **vencidas** y **pagadas**.
- Tener el **historial** de lo pagado cada mes, como la planilla actual.
- Ver cuáles son los **gastos más grandes** y si cada mes se gasta **más o menos** que el anterior.
- Que sea **más fácil y más rápido que la planilla**, y que los importes salgan solos de las facturas
  que llegan por correo.

## Usuario
Pensada para el responsable del proyecto, que entra con su Gmail. Cualquier otra cuenta de Google
puede usarla con su propia planilla.

## Alcance del MVP
Una única pantalla (Inicio) con el tablero del mes, la grilla del historial, el gráfico por mes y los
mayores gastos; el detalle de un mes se abre desde la grilla. Los datos viven en una Google Sheet de
la cuenta del usuario (ADR-0001).

## Glosario
| Término | Significado |
|---|---|
| Cuenta | Algo que se paga (Edesur, OSDE, expensas…). Es una **columna** de la grilla y tiene el asunto del correo de su factura. |
| Pago | Lo que corresponde pagar de una cuenta en un mes: monto, vencimiento y estado. |
| Estado | Pendiente, Vencido o Pagado: las columnas del tablero. |
| Mes en curso | El mes calendario actual: sus pagos son los del tablero. |
