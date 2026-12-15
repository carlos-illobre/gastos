# PA — Pagos del mes (tablero)

- **RF-PA-01** `[SI]` La pantalla de Inicio tiene **arriba un tablero kanban** con los pagos del mes en
  curso, en tres columnas: **Pendientes**, **Vencidas** y **Pagadas**.
- **RF-PA-02** `[OK]` **Al empezar el mes, todos los pagos están en Pendientes.** Pasan a Pagadas
  solo cuando el usuario los mueve. → Q-18
- **RF-PA-03** `[OK]` Un pendiente **pasa solo a Vencidas** cuando llega su fecha de vencimiento sin
  haberse movido a Pagadas. → Q-19
- **RF-PA-04** `[SI]` Los pagos se mueven arrastrando la tarjeta o con su botón «Pasar a…».
  `[OK]` Todo movimiento se puede deshacer en el momento.
- **RF-PA-05** `[OK]` Al pasar una **vencida** a Pagadas se indica el **recargo por intereses**, que se
  suma a lo pagado ese mes. → Q-20
- **RF-PA-06** `[OK]` **Todo pago tiene fecha de vencimiento.** Cuando se acerca, aparece una
  **alerta**. → Q-21
- **RF-PA-07** `[OK]` Cada tarjeta muestra la cuenta, el monto y el vencimiento; cada columna, su total;
  arriba, cuánto **falta pagar** en el mes.
- **RF-PA-08** `[OK]` El monto de cada pago se conoce al crearse el pendiente: sale de la factura que
  llega por correo (módulo CO). → Q-22
