# Bitácora del proceso

- **Inicio.** El responsable pidió ver una imagen de la pantalla antes de desarrollar. Se hizo una
  maqueta antes del análisis; el responsable cambió la organización (tablero arriba, grilla por mes
  abajo, gráfico al costado) y pidió reutilizar los componentes y la constitución de otro proyecto.
- **Paso a SDD.** El responsable pidió seguir SDD y que el agente pregunte como analista funcional.
  Se escribió la especificación con lo dicho hasta ahí (tipos propuestos, a confirmar) y una primera
  ronda de preguntas. La maqueta queda como borrador hasta cerrar el análisis.
- **Primera ronda de respuestas.** El responsable respondió las 16 preguntas en un solo mensaje,
  numeradas. Varias respuestas abrieron temas nuevos (leer el correo, recargos, alertas) y tres
  contradijeron la propuesta del analista: se registraron con sus desventajas y se volvieron a
  preguntar (art. 5). Lo que quedó sin responder de una pregunta volvió a la ronda siguiente (art. 4).
- **Segunda ronda.** El responsable pidió que la constitución tome del otro proyecto solo el proceso de
  desarrollo, no sus reglas de negocio: se quitaron y se renumeró. También cuestionó dos preguntas
  («¿para qué querés saber eso?»): el detalle que pedía el analista correspondía a la construcción, no
  al análisis.
- **Tercera ronda.** El responsable aclaró que una pregunta que había cuestionado era válida: le
  interesaba saber si había una mejora detrás. Las respuestas cerraron casi todo el análisis.
- **Cierre de requerimientos.** El responsable aceptó las propuestas pendientes y dio por cerrada la
  etapa. Se escribieron los casos de uso con su cobertura, dependencias y olas en paralelo; al
  escribirlos aparecieron casos borde que se preguntan antes de cerrarlos.
- **Etapa UI/UX.** El responsable cerró los casos de uso (Q-46). Se rehízo la maqueta con todo lo
  especificado: tablero con alertas, medio recomendado y diálogo de pago con recargo y descuento;
  grilla con columnas editables, ocultas y Supermercado informativo; detalle del mes con importe,
  recargo, descuento y la corrección del mes anterior. Mientras se rehacía, el responsable pidió que
  el panel del costado se pueda plegar para ver más columnas (RF-HI-09).
- **Configuración y menú del celular.** El responsable pidió una pantalla de Configuración (el nombre
  de la planilla), el menú abajo con íconos en el celular, y aclaró que el panel plegable era un medio:
  lo que quiere es ver la mayor cantidad de columnas. Se agregó además una grilla más angosta.
- **Cierre de UI/UX.** El responsable dio por cerrada la maqueta (Q-52): la de computadora pasa a ser
  la fuente de verdad visual. Empieza el diseño arquitectónico de UI: ADR-0003 a 0007, adaptados de los
  de ferreteria, en estado propuesto. El responsable pidió una pausa en medio y después retomó.
- **Nombre de la base y sin base de datos.** El responsable pidió nombrar como base al proyecto
  ferreteria (no por el nombre de su producto) y aclaró que no hace falta base de datos: los datos van
  en Google Sheets. Se cambió en la constitución y los ADR, y se quitó la palabra «backend».
- **Copia y publicación.** El responsable eligió copiar los componentes de ferreteria (Q-53) y
  publicar en GitHub Pages (Q-54). Se avisó que, con el repositorio privado, Pages necesita una cuenta
  paga.
