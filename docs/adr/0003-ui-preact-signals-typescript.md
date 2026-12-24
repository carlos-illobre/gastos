# ADR-0003 — UI con Preact, Signals y TypeScript, reutilizando Ferrebress

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0006 y ADR-0013 de Ferrebress.
- **Requerimientos relacionados:** RNF-01, RNF-04, RNF-05; Constitución 2.1.1, art. 10 y 11.

## Contexto
La construcción del frontend tiene que reproducir la maqueta de computadora al 100 %, con datos de
prueba y sin backend (2.1.1). Ferrebress ya tiene una biblioteca de componentes, temas y marco hechos
sobre la misma maqueta (el mismo kit), escrita para que la lean y cambien agentes.

## Decisión
- **Las mismas tecnologías que Ferrebress:** Preact 11 con `@preact/signals`, TypeScript 6 estricto,
  Vite 8 con `@preact/preset-vite`, `preact-iso` para las rutas y pnpm. Un solo paquete.
- **Íconos:** los SVG de la maqueta (Lucide, ISC) en `lib/ui/Icon/iconPaths.ts`, como Ferrebress
  (su ADR-0013): con `lucide-preact` los dibujos no son iguales a la maqueta.
- **Se copia de Ferrebress** lo que la maqueta de Gastos usa, sin cambios salvo lo mínimo (art. 11):
  `lib/theme`, `lib/format`, `lib/motion`, `lib/storage`, `lib/router`, `lib/dev`, los componentes de
  `lib/ui` que aparecen en la maqueta (Board, Bars, Table, Card, Button, Field, Input, Segmented,
  Menu, Overlay, Toast, Notice, Pill, Facts, Hero, Icon, ThemeToggle, PalettePicker, useViewport…),
  el marco (`app/frame`, sin menú lateral) y el botón de Google del ingreso. No se copia lo propio de
  la ferretería (cámara, productos, proveedores, marca). Cada copia se anota en `TERCEROS.md` con el
  commit de origen.
- **Copia, no paquete compartido** (ver Q-53): cada proyecto evoluciona su copia.
- Presupuesto: primera carga (marco + entrada) **< 60 KB gzip** de JS, como Ferrebress.

## Alternativas consideradas
| Alternativa | Pros | Contras |
|---|---|---|
| Paquete compartido con Ferrebress | Un arreglo llega a los dos proyectos | Hay que cambiar y publicar desde otro repositorio; un cambio para Gastos puede romper Ferrebress |
| Otra tecnología (Svelte, Solid, React) | — | Se pierde todo lo hecho en Ferrebress (art. 11) |

## Consecuencias
- Gran parte de la construcción es copiar y adaptar, no escribir de cero.
- Una mejora hecha en una copia no llega sola a la otra: se copia a mano si hace falta.
