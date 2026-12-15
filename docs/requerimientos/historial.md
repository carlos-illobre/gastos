# HI — Historial y detalle del mes

- **RF-HI-01** `[SI]` **Debajo del tablero**, una grilla con **una fila por mes** y **una columna por
  cuenta**, como la planilla actual, más el total del mes.
- **RF-HI-02** `[SI]` Desde la grilla se pueden **agregar** y **renombrar** columnas. `[OK]` También
  moverlas de lugar. Cada columna es una cuenta: agregar una columna crea su tarjeta en el tablero ya en el mes en curso.
  El nombre nuevo de una columna renombrada se ve en todos los meses.
- **RF-HI-03** `[OK]` **Quitar una columna la oculta**: deja de verse en pantalla pero sus datos siguen en
  la Google Sheet, y se puede **volver a mostrar**. Un pago sin pagar de una cuenta oculta sigue en el
  tablero hasta pagarse; desde el mes siguiente no se crea.
- **RF-HI-04** `[OK]` La grilla se desliza de costado cuando no entran las columnas; el mes y el total
  quedan fijos. En cada mes se destaca el gasto más grande y, en el mes en curso, lo que falta pagar.
- **RF-HI-05** `[OK]` Cada fila muestra si el total subió o bajó contra el mes anterior.
- **RF-HI-06** `[SI]` Al **tocar una fila** se abre el **detalle del mes**: cada pago con su estado, su
  monto, qué parte del total es y cuánto cambió contra el mes anterior.
- **RF-HI-07** `[OK]` **El mes anterior se puede corregir durante los primeros 10 días del mes
  siguiente**; después, los meses pasados son solo de lectura. Se corrigen el importe, el recargo y el
  descuento, y se puede devolver a Vencidas un pago marcado como pagado por error.
- **RF-HI-08** `[OK]` La grilla y los totales muestran **lo pagado** de cada cuenta (RF-PA-07); el detalle
  del mes muestra por separado el importe, el recargo y el descuento.
- **RF-HI-09** `[OK?]` En la computadora, la grilla muestra **la mayor cantidad de columnas posible**
  para desplazarse de costado lo menos posible (Q-47). Cómo se logra, en la maqueta:
  - columnas angostas, con el nombre de la cuenta en dos renglones;
  - el **panel del costado** (gráfico y mayores gastos) se puede **plegar** y deja una franja angosta
    para volver a abrirlo; la aplicación recuerda si quedó plegado.
  En el celular no aplica: el panel va debajo de la grilla.
- **RF-HI-10** `[OK]` La fila del **mes en curso** no se compara con el mes anterior: dice «a la fecha»,
  porque comparada mostraría una baja que no es tal (faltan pagos) (Q-48).
