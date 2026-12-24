# Preguntas pendientes

> Documento vivo: cuando una pregunta se responde, se pasa al requerimiento correspondiente y se
> **borra de aquí**. Responder por ID con **SI / OK / NO** o con texto. Entre paréntesis, la
> propuesta del analista. Nada se da por aceptado sin respuesta (Constitución, art. 4).
> Los IDs no se reutilizan (último usado: Q-54).

- **Q-53.** Los componentes de Ferrebress (tablero, gráfico, tablas, temas, marco, ingreso con
  Google), ¿se **copian** a Gastos o se **comparten** como un paquete entre los dos proyectos?
  (Propuesta: copiarlos, ADR-0003). *Para qué:* compartirlos hace que un arreglo llegue a los dos, pero
  obliga a cambiar y publicar desde el repositorio de Ferrebress, y un cambio pedido para Gastos puede
  romper Ferrebress. Copiados, cada uno cambia el suyo sin riesgo para el otro.
- **Q-54.** ¿Dónde se publica la aplicación para que la revises navegando? (Propuesta: Cloudflare
  Pages, gratis, con una versión por rama y el repositorio sigue privado; hay que crear una cuenta y
  conectarla al repositorio). Otras opciones: GitHub Pages pagando GitHub Pro (unos US$ 4 por mes),
  hacer público el repositorio, o no publicar y revisar con capturas en cada PR. *Para qué:* el
  repositorio es privado y GitHub Pages es pago para repositorios privados (RNF-05: costo casi cero).
