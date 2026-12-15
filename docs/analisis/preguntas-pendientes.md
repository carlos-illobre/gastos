# Preguntas pendientes

> Documento vivo: cuando una pregunta se responde, se pasa al requerimiento correspondiente y se
> **borra de aquí**. Responder por ID con **SI / OK / NO** o con texto. Entre paréntesis, la
> propuesta del analista. Nada se da por aceptado sin respuesta (Constitución, art. 4).
> Los IDs no se reutilizan (último usado: Q-16).

## Tipos de las decisiones ya tomadas
- **Q-01.** Guardar los datos en una Google Sheet de la cuenta logueada (RF-DA-01): ¿**SI** o **OK**?
  (Propuesta: SI. Desventajas en ADR-0001: si la planilla se edita a mano se puede romper, la API
  tiene cuotas y sin conexión no se guarda).
- **Q-02.** Los requisitos marcados `[SI?]` y `[OK?]` en `requerimientos/`: ¿confirmás esos tipos?
  (Propuesta: sí, todos como están).

## Cuentas y columnas
- **Q-03.** Quitar una columna: ¿solo deja de aparecer en los meses que vienen (lo pagado queda en
  los meses anteriores) o borra toda la historia de esa cuenta? (Propuesta: lo primero).
- **Q-04.** Si entra otra cuenta de Google, ¿se le niega el acceso, o cada cuenta tiene su propia
  planilla y sus propios datos? (Propuesta: se niega; solo tu Gmail).
- **Q-05.** ¿Toda cuenta (columna) genera sola un pago **pendiente** al empezar cada mes? (Propuesta:
  sí, salvo las marcadas como «variables»; ver Q-10).
- **Q-06.** ¿El monto se conoce al crear el pendiente o recién al pagar? (Propuesta: el pendiente
  arranca con el monto del mes anterior como **estimado** y se confirma o corrige al pasarlo a
  Pagado).
- **Q-07.** ¿Cada cuenta tiene un **día de vencimiento** fijo? (Propuesta: sí, opcional; las que no lo
  tienen nunca pasan solas a Vencidas).
- **Q-08.** ¿Un pendiente pasa **solo** a Vencidas al día siguiente de su vencimiento, o solo a mano?
  (Propuesta: solo, y también a mano).

## Qué es un gasto
- **Q-09.** Historial de enero a junio de tu planilla: no habrá importación (RF-DA-02), ¿pero se
  carga **una sola vez** al crear la Google Sheet? (Propuesta: sí, lo cargo yo al armarla; no es una
  función de la aplicación).
- **Q-10.** **Mercado Pago** y **Ualá**: ¿son gastos (el resumen de la tarjeta o billetera) o medios
  con los que pagás las otras cuentas? Si son medios de pago, se contaría dos veces. Y
  **Supermercado** y **Celular**, que no tienen vencimiento: ¿van al tablero o son gastos
  «variables» que solo se anotan? (Propuesta: Mercado Pago y Ualá son gastos, el resumen de cada
  una; Supermercado y Celular, variables: se anotan con «Cargar gasto» y no van a Vencidas).
- **Q-11.** El gráfico y los mayores gastos: ¿de cuántos meses? (Propuesta: gráfico de los últimos
  12 meses; mayores gastos con selector «Este mes / Últimos 6 meses / Año»).

## Mes y detalle
- **Q-12.** En el detalle de un mes pasado, ¿se pueden **corregir** montos o estados? (Propuesta: sí).
- **Q-13.** Si cambiás algo **a mano en la Google Sheet**, ¿la aplicación lo tiene que tomar?
  (Propuesta: sí, la lee al abrir; si la forma de la planilla se rompe, avisa qué fila o columna
  revisar).
- **Q-14.** ¿La vas a usar más en la computadora o en el celular? ¿Querés que se pueda instalar en el
  celular como una app? (Propuesta: las dos, y que se pueda instalar).
- **Q-15.** Pagos vencidos que no se pagaron al terminar el mes: ¿pasan al tablero del mes siguiente
  (siguen en Vencidas) y cuentan en el mes en que vencieron? (Propuesta: sí, las dos cosas).

## Datos de prueba
- **Q-16.** La maqueta usa los montos reales de tu planilla y ya están en el repositorio (contra el
  art. 11.2): ¿los reemplazo por montos inventados o queda aprobado como excepción? (Propuesta:
  reemplazarlos).
