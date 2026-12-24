# ADR-0007 — Verificación contra la maqueta, revisión automática y publicación

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0010 y ADR-0011 de ferreteria.
- **Requerimientos relacionados:** Constitución 2.1.2 y 10.7; RNF-05.

## Decisión
1. **Comparación visual provisoria:** el script de ferreteria (`tools/mockup-diff/`, Playwright)
   abre la pantalla de la aplicación y la de la maqueta en el mismo caso, claro y oscuro, a
   1366 × 768, y las compara píxel por píxel. Tolerancia: diferencia de color ≤ 2 por canal. En
   desarrollo, `?case=<id>` elige el mock (el mismo nombre de caso que el panel «Estados»). El
   resultado va en cada PR. Se borra con la maqueta cuando se aprueben los componentes.
2. **Revisión automática en cada PR:** una acción de GitHub corre lint (con los límites del art.
   10.7), tipos, formato (Prettier), build y tamaño del paquete. Si algo falla, el PR queda en rojo.
3. **Publicación en GitHub Pages** (decisión del responsable, Q-54): cada push publica la
   aplicación navegable con la acción de GitHub de ferreteria (`frontend-pages.yml`), al lado de la
   maqueta: la maqueta en la raíz, `main` en `app/` y cada rama en `ramas/<rama>/`. Así se revisa
   navegando y se compara con la maqueta en el navegador. Al recargar una pantalla interna se vuelve
   a la misma pantalla (el `404.html` de ferreteria).
   - El repositorio es **privado**: GitHub Pages en un repositorio privado necesita una cuenta paga
     (GitHub Pro, unos US$ 4 por mes); con la cuenta gratis hay que hacer público el repositorio.
     El responsable activa Pages en *Settings → Pages* (origen: la rama `gh-pages`).
   - Lo publicado lo puede ver cualquiera que tenga el link, aunque el repositorio sea privado: solo
     se publican la maqueta y la aplicación con datos inventados (Constitución 9.2).

## Alternativas consideradas
| Alternativa | Pros | Contras |
|---|---|---|
| Revisión a ojo | Sin herramientas | Las diferencias chicas se acumulan |
| Solo capturas en el PR | No hay que publicar | No se puede navegar ni probar |

## Consecuencias
- «Idéntico a la maqueta» es un número verificable en cada PR.
