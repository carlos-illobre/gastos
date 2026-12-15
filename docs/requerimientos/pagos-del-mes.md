# PA — Pagos del mes (tablero)

- **RF-PA-01** `[SI]` La pantalla de Inicio tiene **arriba un tablero kanban** con los pagos del mes en
  curso, en tres columnas: **Pendientes**, **Vencidas** y **Pagadas**.
- **RF-PA-02** `[OK]` **El día 1 de cada mes se crea en Pendientes una tarjeta por cada columna
  visible** de la grilla, sin monto («esperando la factura») hasta que llega el correo. Las columnas
  ocultas y Supermercado (informativa) no tienen tarjeta. Sin servidor, las tarjetas se crean en el
  **primer ingreso del mes**.
- **RF-PA-03** `[SI]` Cada tarjeta lleva el **nombre del servicio**, el **asunto del correo** de su
  factura y el **día del mes a partir del cual la aplicación busca** si llegó. `[OK]` Son datos de la
  **cuenta**: valen para todos los meses aunque se carguen desde la tarjeta (o al agregar la columna).
- **RF-PA-03.1** `[OK]` Si llega ese día y la factura no está, la tarjeta muestra **«No llegó la
  factura»** destacada y la aplicación sigue buscando.
- **RF-PA-03.2** `[OK]` La tarjeta muestra el **medio de pago recomendado**, un texto que el usuario
  edita a mano. Es dato de la **cuenta**, como el nombre y el asunto.
- **RF-PA-04** `[OK]` Cuando llega la factura, la tarjeta toma el **importe** y la **fecha de
  vencimiento** del correo (módulo CO).
- **RF-PA-05** `[OK]` Un pendiente **pasa solo a Vencidas el día siguiente a su vencimiento** si no se
  movió a Pagadas. Una vencida **sigue en el tablero, mes a mes, hasta pagarse**, y **cuenta en el mes
  en que venció**. Un pago **sin factura no tiene vencimiento** y no vence solo, salvo que el usuario
  cargue la fecha a mano.
- **RF-PA-06** `[SI]` Solo el usuario pasa un pago a Pagadas, arrastrando la tarjeta o con su botón
  «Pasar a…». `[OK]` Todo movimiento se puede deshacer en el momento.
- **RF-PA-07** `[OK]` Al pasar un pago a Pagadas se cargan a mano el **recargo por intereses** y el
  **descuento** que corresponda según el medio de pago. No se registra con qué medio se pagó.
  **Lo pagado** = importe + recargo − descuento.
- **RF-PA-08** `[OK]` **Alerta de vencimiento**: **2 días antes** de vencer, la tarjeta se destaca con un
  color o una animación. No hay otras notificaciones.
- **RF-PA-09** `[OK]` Cada columna muestra su total; arriba, cuánto **falta pagar** en el mes.
- **RF-PA-10** `[OK]` Si una factura no llega o no se puede leer, el importe se carga a mano en la
  tarjeta.
