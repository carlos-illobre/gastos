# ADR-0003 — UI con Preact, Signals y TypeScript, reutilizando ferreteria

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0006 y ADR-0013 de ferreteria.
- **Requerimientos relacionados:** RNF-01, RNF-04, RNF-05; Constitución 2.1.1, art. 10 y 11.

## Contexto
La construcción del frontend tiene que reproducir la maqueta de computadora al 100 %, con datos de
prueba y sin conexión con Google (2.1.1). ferreteria ya tiene una biblioteca de componentes, temas y marco hechos
sobre la misma maqueta (el mismo kit), escrita para que la lean y cambien agentes.

## Decisión
- **Las mismas tecnologías que ferreteria:** Preact 11 con `@preact/signals`, TypeScript 6 estricto,
  Vite 8 con `@preact/preset-vite`, `preact-iso` para las rutas y pnpm. Un solo paquete.
- **Íconos:** los SVG de la maqueta (Lucide, ISC) en `lib/ui/Icon/iconPaths.ts`, como ferreteria
  (su ADR-0013): con `lucide-preact` los dibujos no son iguales a la maqueta.
- **Se copia de ferreteria** lo que la maqueta de Gastos usa, sin cambios salvo lo mínimo (art. 11):
  `lib/theme`, `lib/format`, `lib/motion`, `lib/storage`, `lib/router`, `lib/dev`, los componentes de
  `lib/ui` que aparecen en la maqueta (Board, Bars, Table, Card, Button, Field, Input, Segmented,
  Menu, Overlay, Toast, Notice, Pill, Facts, Hero, Icon, ThemeToggle, PalettePicker, useViewport…),
  el marco (`app/frame`, sin menú lateral) y el botón de Google del ingreso. No se copia lo propio de
  la ferretería (cámara, productos, proveedores, marca). Cada copia se anota en `TERCEROS.md` con el
  commit de origen.
- **Copia, no paquete compartido** (decisión del responsable, Q-53): cada proyecto evoluciona su copia.
- Presupuesto: primera carga (marco + entrada) **< 60 KB gzip** de JS, como ferreteria.

## Alternativas consideradas
| Alternativa | Pros | Contras |
|---|---|---|
| Paquete compartido con ferreteria | Un arreglo llega a los dos proyectos | Hay que cambiar y publicar desde otro repositorio; un cambio para Gastos puede romper ferreteria |
| Otra tecnología (Svelte, Solid, React) | — | Se pierde todo lo hecho en ferreteria (art. 11) |

## Consecuencias
- Gran parte de la construcción es copiar y adaptar, no escribir de cero.
- Una mejora hecha en una copia no llega sola a la otra: se copia a mano si hace falta.
