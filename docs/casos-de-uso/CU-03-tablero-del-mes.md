# CU-03 — Tablero del mes

**Objetivo:** saber qué falta pagar, qué venció y qué se pagó, y marcar los pagos.
**Actores:** el usuario.
**Requisitos:** RF-PA-01, 02, 03.1, 05 a 10.
**Dependencias:** CU-02 (dura: las cuentas); CU-04 (blanda: importes y vencimientos del correo).

## Flujos
- **Inicio de mes:** la primera vez que se abre la aplicación en un mes nuevo, se crea en Pendientes una
  tarjeta por cada cuenta visible, sin monto. Sin servidor, el «día 1» es el **primer ingreso del mes**
  (RF-CO-01.1): si se entra el día 10, las tarjetas se crean ese día con todo lo que llegó.
- **Llega la factura:** la tarjeta toma importe y vencimiento (CU-04). Si pasó el día de búsqueda y no
  llegó: «No llegó la factura», destacada.
- **Carga a mano:** si la factura no llega o no se puede leer, el usuario escribe el importe y el
  vencimiento en la tarjeta.
- **Alerta:** desde 2 días antes del vencimiento, la tarjeta se destaca (color o animación).
- **Vence:** el día siguiente al vencimiento, sin pagar, pasa sola a Vencidas. Sigue en el tablero de
  los meses siguientes hasta pagarse; cuenta en el mes en que venció. Un pago **sin factura no tiene
  vencimiento** y no vence solo: para que venza, el usuario carga la fecha a mano.
- **Pagar:** el usuario la pasa a Pagadas (arrastrando o «Pasar a…») y carga recargo y descuento.
  Lo pagado = importe + recargo − descuento. Se puede deshacer en el momento.
- **Totales:** de cada columna y lo que falta pagar del mes.
