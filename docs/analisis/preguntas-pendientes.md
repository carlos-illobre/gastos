# Preguntas pendientes

> Documento vivo: cuando una pregunta se responde, se pasa al requerimiento correspondiente y se
> **borra de aquí**. Responder por ID con **SI / OK / NO** o con texto. Entre paréntesis, la
> propuesta del analista. Nada se da por aceptado sin respuesta (Constitución, art. 4).
> Los IDs no se reutilizan (último usado: Q-45).

## Surgidas al escribir los casos de uso
- **Q-41.** Una cuenta agregada a mitad de mes, ¿tiene tarjeta en el tablero de **este** mes o recién
  desde el que viene? (Propuesta: desde este mes).
- **Q-42.** Al renombrar una cuenta, ¿los meses anteriores también muestran el nombre nuevo? (Propuesta:
  sí, es la misma cuenta).
- **Q-43.** Al ocultar una cuenta que tiene un pago **sin pagar** en el tablero, ¿esa tarjeta sigue
  hasta pagarse o desaparece? (Propuesta: sigue hasta pagarse; desde el mes siguiente ya no se crea).
- **Q-44.** El vencimiento sale de la factura: un pago **sin factura** no tiene vencimiento y, por lo
  tanto, nunca pasaría a Vencidas. ¿Queda así (se ve «No llegó la factura») o la cuenta tiene un día de
  vencimiento habitual para esos casos? (Propuesta: queda así; para que venza, cargás la fecha a mano).
- **Q-45.** Sin servidor, el «día 1» es el **primer ingreso** del mes: si no entrás hasta el día 10, las
  tarjetas se crean ese día (con todo lo que llegó en el medio). ¿Está bien? (Propuesta: sí).
