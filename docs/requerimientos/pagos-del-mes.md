# PA — Pagos del mes (tablero)

- **RF-PA-01** `[SI?]` La pantalla de Inicio tiene **arriba un tablero kanban** con los pagos del mes en
  curso, en tres columnas: **Pendientes**, **Vencidas** y **Pagadas**.
- **RF-PA-02** `[SI?]` Un pago **pendiente** puede pasar a **vencido** o a **pagado**; uno vencido, a pagado.
  Se mueve arrastrando la tarjeta o con su botón «Pasar a…». `[OK?]` Un pagado puede volver a
  pendiente (para corregir un error) y todo movimiento se puede deshacer. → Q-08
- **RF-PA-03** `[OK?]` Cada tarjeta muestra la cuenta, el monto y el vencimiento; las que vencen en
  3 días o menos se destacan. → Q-07
- **RF-PA-04** `[OK?]` Cada columna muestra su total; arriba, cuánto **falta pagar** en el mes.
- **RF-PA-05** `[OK?]` Botón **Cargar gasto** para sumar un pago al mes. → Q-06, Q-10
- **RF-PA-06** Los pagos del mes se generan a partir de las cuentas. → Q-05, Q-06
