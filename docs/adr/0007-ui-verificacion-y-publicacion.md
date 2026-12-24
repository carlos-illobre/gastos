# ADR-0007 — Verificación contra la maqueta, revisión automática y publicación

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0010 y ADR-0011 de Ferrebress.
- **Requerimientos relacionados:** Constitución 2.1.2 y 10.7; RNF-05.

## Decisión
1. **Comparación visual provisoria:** el script de Ferrebress (`tools/mockup-diff/`, Playwright)
   abre la pantalla de la aplicación y la de la maqueta en el mismo caso, claro y oscuro, a
   1366 × 768, y las compara píxel por píxel. Tolerancia: diferencia de color ≤ 2 por canal. En
   desarrollo, `?case=<id>` elige el mock (el mismo nombre de caso que el panel «Estados»). El
   resultado va en cada PR. Se borra con la maqueta cuando se aprueben los componentes.
2. **Revisión automática en cada PR:** una acción de GitHub corre lint (con los límites del art.
   10.7), tipos, formato (Prettier), build y tamaño del paquete. Si algo falla, el PR queda en rojo.
3. **Publicación para revisar:** cada rama se publica navegable, para revisarla como la maqueta.
   Dónde, ver Q-54: el repositorio es privado y GitHub Pages en repositorios privados es pago.

## Alternativas consideradas
| Alternativa | Pros | Contras |
|---|---|---|
| Revisión a ojo | Sin herramientas | Las diferencias chicas se acumulan |
| Solo capturas en el PR | No hay que publicar | No se puede navegar ni probar |

## Consecuencias
- «Idéntico a la maqueta» es un número verificable en cada PR.
