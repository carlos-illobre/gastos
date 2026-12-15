# CO — Lectura de facturas del correo

- **RF-CO-01** `[OK]` **Todas** las facturas llegan al Gmail de la cuenta logueada. La aplicación busca el
  correo de cada pago **por su asunto** (RF-PA-03) y saca el **importe** y la **fecha de vencimiento**.
- **RF-CO-01.1** `[OK]` Los correos se buscan **solo al abrir la aplicación e iniciar sesión**. No hay
  búsqueda con la aplicación cerrada ni servidor para eso.
- **RF-CO-02** `[OK]` Hay **un lector (parser) por cada tipo de factura** (luz, gas, expensas, tarjeta…).
  Cada lector se especifica y se arma con su correo real cuando se construye (ADR-0002).
- **RF-CO-03** `[OK]` Las tarjetas de crédito (**Mercado Pago** y **Ualá**) son el **pago del resumen**
  de cada tarjeta, que también llega por correo.
- **RF-CO-04** `[OK]` **Supermercado** es un **dato informativo** calculado con las compras de los
  resúmenes de las tarjetas: no suma al total del mes. Las compras se reconocen por el **nombre de la
  cadena de supermercado**. El detalle se resuelve al armar el lector del resumen.
- **RF-CO-05** `[OK]` **Celular** es la factura de **Claro**; **Personal** es internet por cable.
