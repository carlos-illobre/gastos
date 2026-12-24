# ADR-0006 — Un componente para celular y computadora

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0009 de ferreteria.
- **Requerimientos relacionados:** RNF-01, RNF-02, RNF-06; Constitución 2.1.3.

## Decisión
- **Un solo componente por pantalla y por pieza.** La distribución cambia con CSS: hasta **899 px**
  es celular; desde **900 px**, computadora.
- Donde cambia la **interacción**, el componente elige con `useViewport()`: ventana o hoja de abajo,
  opciones en la cabecera (computadora) o **menú de abajo con íconos** (celular, RNF-06), tablero en
  columnas o en pestañas (Pendientes, Vencidas, Pagadas).
- El panel plegable de indicadores (RF-HI-09) existe solo en la computadora; en el celular el panel
  va debajo de la grilla.
- El panel «Estados» y el selector Computadora/Celular de la maqueta **no existen** en la aplicación.

## Consecuencias
- Las diferencias del celular con su maqueta se aceptan si salen de usar el mismo componente.
