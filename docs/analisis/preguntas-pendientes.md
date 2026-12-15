# Preguntas pendientes

> Documento vivo: cuando una pregunta se responde, se pasa al requerimiento correspondiente y se
> **borra de aquí**. Responder por ID con **SI / OK / NO** o con texto. Entre paréntesis, la
> propuesta del analista. Nada se da por aceptado sin respuesta (Constitución, art. 4).
> Los IDs no se reutilizan (último usado: Q-30).

## Acceso y permisos de Google
- **Q-17.** Cada cuenta de Google con su planilla (RF-US-03) contradice mi propuesta (solo tu cuenta).
  Desventaja (art. 5): la aplicación queda abierta a cualquiera con Gmail. En la práctica, mientras la
  aplicación de Google esté en **modo prueba**, solo pueden entrar las cuentas que agregues a mano
  (hasta 100). ¿Queda así? (Propuesta: sí, con modo prueba).
- **Q-29.** La Constitución (art. 11.1) dice que solo entra tu cuenta. Para cumplir RF-US-03 hay que
  cambiarla a «cada cuenta ve solo su planilla». ¿Aprobás el cambio? (Propuesta: sí).

## Lectura del correo
- **Q-23.** Leer el Gmail (RF-CO-01) es el punto más delicado. Desventajas (art. 5):
  - Google considera **restringido** el permiso para leer correos: si la aplicación se publicara,
    exigiría una auditoría de seguridad paga. En **modo prueba** no hace falta, pero Google pide volver
    a entrar **cada 7 días**.
  - Cada empresa manda la factura con otro formato (en el cuerpo o en un PDF adjunto).
  (Propuesta: modo prueba; los correos se leen **al abrir la aplicación**, desde el navegador, sin
  servidor; un lector por remitente, generado con IA como en Ferrebress, y la IA solo para un formato
  desconocido).
- **Q-24.** ¿Qué cuentas mandan la factura por correo? Probablemente no todas (Contador, UADE,
  expensas, AFIP). Para cada una necesito el remitente y si el importe viene en el cuerpo o en un PDF.
  (Propuesta: me pasás un correo de ejemplo de cada una; no se suben al repositorio, art. 11).
- **Q-22.** Si una factura no llega por correo o no se puede leer, ¿se carga a mano como excepción
  justificada (art. 6.2)? (Propuesta: sí, con «Cargar gasto»).
- **Q-18.** Al empezar el mes todos los pagos van a Pendientes, pero muchas facturas llegan después.
  ¿El pendiente se crea el 1.º **sin monto** («esperando la factura») y se completa cuando llega el
  correo, o aparece recién cuando llega la factura? (Propuesta: el 1.º, sin monto).

## Vencimientos y recargos
- **Q-19.** Un pendiente pasa solo a Vencidas: ¿el día **siguiente** a su vencimiento? (Propuesta: sí).
- **Q-21.** Las alertas de vencimiento: ¿cuántos días antes y dónde (en la aplicación, una notificación
  en la computadora, un correo, un evento en Google Calendar)? (Propuesta: 3 días antes, en la
  aplicación y con una notificación en la computadora).
- **Q-20.** El recargo por intereses al pagar una vencida: ¿lo ingresás a mano o sale del correo (la
  próxima factura o el comprobante)? Y, de la pregunta anterior sin responder: una vencida de un mes
  ¿sigue en el tablero del mes siguiente hasta pagarse, y su pago y su recargo cuentan en el mes en que
  venció? (Propuesta: a mano; sí; sí).

## Qué es un gasto
- **Q-25.** Supermercado se calcula de los resúmenes de las tarjetas, pero esas compras **ya están
  dentro** del pago de la tarjeta: si se suma al total, se cuenta dos veces. ¿Supermercado es una
  columna **informativa** que no suma al total? ¿Y cómo se reconoce una compra de supermercado
  (Coto, Carrefour, Día…)? (Propuesta: informativa; una lista de comercios que se puede editar).
- **Q-26.** Celular es Claro. ¿Qué es entonces **Personal** en la planilla (internet, TV)? ¿La columna
  se llama «Celular» o «Claro»? (Propuesta: se llama «Claro (celular)»).

## Meses pasados
- **Q-27.** Meses pasados sin corrección (RF-HI-07). Desventaja (art. 5): si se leyó mal un importe o
  algo se movió por error y el mes ya cambió, queda mal para siempre, y la planilla tampoco se edita a
  mano. (Propuesta: el mes **anterior** se puede corregir durante los primeros 10 días del mes
  siguiente; después, solo lectura).

## Celular
- **Q-28.** La vas a usar más en la computadora. La Constitución (art. 2.1.3) pide que el celular tenga
  todo lo de la computadora. ¿Hace falta la versión de celular? (Propuesta: sí, la misma pantalla
  adaptada, sin funciones propias).

## Repositorio
- **Q-30.** Ya reemplacé en la maqueta los montos reales por montos inventados (Q-16), pero los reales
  siguen en el **historial de git** de la rama. El repositorio es privado. ¿Reescribo el historial
  para borrarlos? (Propuesta: no hace falta mientras sea privado).
