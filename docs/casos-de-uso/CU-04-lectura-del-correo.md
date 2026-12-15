# CU-04 — Lectura del correo

**Objetivo:** que el importe y el vencimiento de cada pago salgan solos del correo.
**Actores:** la aplicación, al iniciar sesión.
**Requisitos:** RF-CO-01, RF-CO-01.1, RF-PA-04.
**Dependencias:** CU-01 (dura: permiso de lectura); CU-02 (dura: asunto y día de búsqueda).

## Flujos
- **Al abrir la aplicación e iniciar sesión:** para cada pago del tablero sin factura cuyo día de
  búsqueda ya llegó, se busca en el Gmail el correo con su asunto y se le pasa a su lector (CU-05).
- **Lector encontrado:** se completan importe y vencimiento.
- **Sin correo o sin lector que lo entienda:** el pago queda «esperando la factura» (CU-03).

## Contrato de un lector
Recibe el correo (asunto, cuerpo, adjuntos) y devuelve importe y vencimiento, o «no lo entiendo».
Para el resumen de una tarjeta devuelve también sus compras (comercio y monto), que usa CU-06.
