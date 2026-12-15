# Preguntas pendientes

> Documento vivo: cuando una pregunta se responde, se pasa al requerimiento correspondiente y se
> **borra de aquí**. Responder por ID con **SI / OK / NO** o con texto. Entre paréntesis, la
> propuesta del analista. Nada se da por aceptado sin respuesta (Constitución, art. 4).
> Los IDs no se reutilizan (último usado: Q-50).

- **Q-49.** ¿De qué tipo son los tres pedidos nuevos? (Propuesta: `OK` los tres).
  - RF-DA-05: la pantalla de Configuración con el nombre de la planilla.
  - RNF-06: el menú de abajo con íconos en el celular.
  - RF-HI-09: que la grilla muestre la mayor cantidad de columnas (columnas angostas y panel plegable).
  *Para qué:* `SI` entra sí o sí en la primera versión; `OK` se puede postergar si complica.
- **Q-50.** Al **cambiar el nombre** en Configuración, ¿qué querés que pase? (Propuesta, como en la
  maqueta: si es una planilla que ya creó Gastos, se usa esa; si no existe, se crea una nueva vacía,
  con las mismas cuentas, y la anterior queda como está. Debajo del nombre se listan las planillas de
  Gastos que hay en tu Drive). *Para qué:* con el permiso que pedimos (ADR-0001) la aplicación solo ve
  las planillas que ella misma creó. Si querés poder usar **cualquier** planilla de tu Drive, hay que
  elegirla con el selector de archivos de Google en lugar de escribir el nombre, o pedir un permiso
  más amplio que Google exige verificar. Otra opción es que cambiar el nombre solo **renombre** la
  planilla actual.
