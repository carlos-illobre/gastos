# ADR-0004 — CSS: tokens, temas, CSS Modules y animaciones

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0007 y ADR-0014 de Ferrebress.
- **Requerimientos relacionados:** RNF-03, RF-PA-08 (animación de la alerta).

## Decisión
- **Tokens:** las variables CSS de la maqueta (`kit/kit.css`) son la única fuente de colores,
  espacios, radios, sombras, letras y duraciones. Ningún componente escribe un color o una medida fija.
- **Temas:** modo claro/oscuro y las cuatro paletas con atributos en `<html>`; se guardan en el
  navegador, como en la maqueta.
- **Capas** `@layer reset, tokens, base, components, utilities`: sin peleas de especificidad ni
  `!important`.
- **CSS Modules** por componente (`Board.module.css` al lado de `Board.tsx`).
- **Fuentes:** los woff2 de la maqueta (Kanit, Manrope), locales.
- **Animaciones:** cualquier propiedad, donde mejore la experiencia (la alerta de la tarjeta que vence
  en 2 días anima borde y sombra). Se apagan con `prefers-reduced-motion`.

## Alternativas consideradas
| Alternativa | Pros | Contras |
|---|---|---|
| Tailwind | Rápido para prototipar | Igualar la maqueta al píxel con clases sueltas es difícil de mantener |
| CSS-in-JS | Estilos junto al componente | Cuesta memoria y CPU en cada dibujo |

## Consecuencias
- Es lo mismo que Ferrebress: el CSS de los componentes copiados funciona sin cambios.
