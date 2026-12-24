# Constitución del proyecto

> Reglas de más alto nivel del proyecto. **Prevalecen sobre cualquier otro documento**
> (requerimientos, casos de uso, ADR, plan, código). Todo agente o persona que trabaje en el
> proyecto debe leerla antes de empezar. Solo se modifica con aprobación explícita del responsable
> del proyecto, mediante un branch propio.
>
> Adaptada de la constitución del proyecto ferreteria (`carlos-illobre/ferreteria`, `docs/constitucion.md`):
> se toma **solo lo referido al proceso de desarrollo**. Las reglas del producto (qué hace la
> aplicación) viven en la especificación (`docs/vision.md`, `docs/requerimientos/`), no acá.

## Artículo 1 — La especificación es la fuente de verdad

1.1. El proyecto sigue un proceso **SDD (Spec-Driven Development)** adaptado: primero se especifica,
después se construye.
1.2. El código debe poder descartarse y regenerarse a partir de `docs/`. Un cambio de
comportamiento que no actualiza la especificación está incompleto.
1.3. Todo artefacto lleva un identificador estable (`RF-`, `RNF-`, `CU-`, `ADR-`, `Q-`)
para poder trazarlo del requerimiento al código y a la prueba.

## Artículo 2 — Fases y roles

2.1. Orden de las fases: **análisis** (rol Business Analyst) → **casos de uso** → **UI/UX**
(maquetas) → **diseño arquitectónico de UI** → **planificación** → **construcción del frontend**.
Las fases siguientes (arquitectura general y conexión con Google Sheets y Gmail) se definen al
terminar estas. **No hay base de datos ni servidor propio:** los datos se guardan y se leen en la
Google Sheet de cada cuenta (RF-DA-01, ADR-0001).
2.1.1. El **diseño arquitectónico de UI** asume que todavía no hay conexión con Google y que todos los datos son mocks.
Decide tecnologías, estructura de carpetas, organización del código y buenas prácticas para
construir la interfaz que reproduzca la maqueta de computadora al 100 %. **Se parte de la biblioteca
de componentes de ferreteria** (Artículo 11) y solo se construye lo que no exista ahí.
2.1.2. La **construcción del frontend** solo hace componentes y pantallas con datos de prueba.
Ningún componente se da por terminado si no es idéntico a la maqueta de computadora.
2.1.3. Desde el cierre de las maquetas, la **maqueta de computadora es la fuente de verdad visual**:
ante una contradicción con la del celular, manda la de computadora. **El celular tiene todo lo que
tiene la computadora**, adaptado a su pantalla con las buenas prácticas de diseño para celular; las
ayudas «?» no van en el celular. **Ante la duda sobre un comportamiento, el celular hace lo mismo
que la computadora.** Todo cambio en el celular que se aparte de su maqueta se consulta antes con
el responsable, con capturas de cómo está y cómo quedaría.
2.1.4. La **planificación** divide la construcción en tareas: por dónde se empieza, qué entra en
cada una, de cuáles depende y cómo se verifica. La construcción empieza solo cuando el responsable
aprueba el plan. Cada etapa termina cuando el responsable lo dice.
2.1.5. Todo plan analiza la **paralelización**: qué tareas pueden hacer varios agentes a la vez.
Solo se paraleliza donde ahorra tiempo de desarrollo, contando el retrabajo y las
incompatibilidades que genera y el ritmo de revisión del responsable.
2.2. No se escribe código de la aplicación hasta cerrar la fase de análisis.
2.3. Antes del diseño de la arquitectura general, las decisiones técnicas que surjan se registran
como **ADR preliminares de tipo OK**. Esa fase los revisa y produce los ADR formales a
partir de toda la especificación, considerando rendimiento, simplicidad del código, reutilización
y costo.

## Artículo 3 — Tipos de respuesta: SI, OK y NO

Cada decisión del responsable del proyecto se registra con su **tipo**, que define cuánto obliga:

| Tipo | Significado | ¿Quién puede cambiarla? |
|---|---|---|
| **SI** | **Regla inamovible.** Es una restricción que todo requerimiento presente y futuro debe respetar. | Solo el responsable del proyecto, de forma explícita. Se puede cuestionar, pero el argumento para cambiarla tiene que ser **muy fuerte** y la aprobación del cambio, **explícita**. |
| **OK** | **Me gusta la idea / nice to have.** Se aplica si se puede hacer bien. No es una restricción. | El agente puede cambiarla **por su cuenta, sin preguntar**, si más adelante encuentra una manera mejor o si aplicarla trae consecuencias negativas. Debe **registrar el cambio y su motivo** en el documento de decisiones. |
| **NO** | Rechazo de la propuesta. | Se puede volver a proponer solo con argumentos o información nueva. |

3.1. Si una respuesta no deja claro su tipo, **se pregunta**; no se supone.

## Artículo 4 — Nada se da por aceptado

4.1. Ninguna propuesta se considera aceptada sin una respuesta explícita.
4.2. Toda pregunta que quede sin responder **se vuelve a preguntar** en la ronda siguiente, hasta
obtener respuesta.

## Artículo 5 — Cuestionar antes de aceptar

5.1. Cuando una respuesta del responsable del proyecto **contradice la recomendación** del agente,
antes de registrarla el agente debe **exponer las desventajas** de esa decisión (y, si existe, una
alternativa).
5.2. La decisión final es siempre del responsable del proyecto. Una vez confirmada, se registra
con su tipo (Artículo 3) junto con las desventajas que se aceptaron.

## Artículo 6 — Flujo de trabajo

6.1. `main` es el único ambiente (pruebas) y la rama por defecto.
6.2. Cada **tarea** tiene su **branch** con nombre descriptivo (`docs/...`, `feat/...`,
`fix/...`). Mientras se trabaja se hacen **commits chicos** en ese branch; el branch
puede crecer si sus commits están bien divididos.
6.3. El **pull request** se crea **solo cuando la tarea del branch está terminada**: el responsable
revisa el estado final del branch en el PR. El agente avisa cada PR creado.
6.4. Tras aprobar un PR, el responsable lo mergea a `main` y **borra el branch**. Nunca se sigue
trabajando en un branch con PR abierto o mergeado: el trabajo nuevo va en un branch nuevo desde `main`.
6.5. Excepción: los cambios en `proceso-sdd/` no necesitan revisión; se suben **directo a `main`**,
sin branch ni PR.
6.6. Excepción: los cambios **gráficos** de la maqueta (`maqueta/`) también van **directo a
`main`**, sin branch ni PR: el responsable revisa la maqueta y sus capturas, no el código. Si el
cambio toca requisitos o lineamientos, esa parte sigue el flujo de 6.2–6.4.
6.7. Cuando una tarea agrega una **librería nueva**, el agente revisa su **licencia** y le informa al
responsable las condiciones que imponga; el responsable decide. Si la tarea no agrega librerías, no
hace falta la revisión. Lo de terceros (incluido lo tomado de ferreteria) queda listado en
`TERCEROS.md`.

## Artículo 7 — Registro del proceso

7.1. Los pasos relevantes del proceso y de la interacción con el responsable del proyecto se
registran en `proceso-sdd/`, de forma genérica e independiente del producto.

## Artículo 8 — Documentación orientada a agentes

8.1. La especificación la leen principalmente agentes de IA: debe ser **concisa**, describir el
**estado actual** (qué debe hacer el sistema) y consumir pocos tokens.
8.2. No se documenta la historia de cómo se llegó a cada requisito (rondas de preguntas, versiones
anteriores): esa historia queda en git y, a nivel proceso, en `proceso-sdd/`.
8.3. Las preguntas abiertas viven en un único documento que se achica a medida que se responden.

## Artículo 9 — Cuidado de la información

9.1. Todo material recibido se revisa antes de subirlo al repositorio. No se publican datos
personales de terceros.
9.2. Los datos de prueba son inventados y verosímiles.

## Artículo 10 — Código orientado a agentes

10.1. Rige para **todo el código** del proyecto: aplicación, scripts y pruebas. El código lo
escriben y lo leen principalmente agentes de IA: debe poder entenderse y cambiarse leyendo pocos
archivos y gastando pocos tokens.
10.2. **KISS y YAGNI:** se construye lo que hace falta hoy, de la forma más simple.
10.3. **Responsabilidad única:** cada módulo hace una sola cosa. El código se organiza **por caso de
uso**, no por capa técnica, para que un cambio toque pocas carpetas.
10.4. Ninguna abstracción (interfaz, componente base, capa genérica) sin **dos usos reales** hoy.
10.5. **Cada regla del negocio vive en un solo lugar**. No se unifica código que solo se parece.
10.6. **Convenciones fijas**, escritas una vez en `src/CONVENTIONS.md` y respetadas siempre:
estructura, nombres, glosario del dominio (término de la especificación → nombre en el código) y
nombres únicos en todo el proyecto, para que una búsqueda encuentre una sola cosa. Si un cambio
necesita apartarse de una convención, primero se cambia la convención; no hay excepciones sueltas.
10.7. **Límites medibles verificados por una herramienta** (complejidad, largo de funciones y
archivos, anidamiento, parámetros, dependencias entre carpetas): una regla que no se verifica
automáticamente es solo una sugerencia.
10.8. Lo reutilizable en otros proyectos queda separado de lo propio del producto. Los datos de
prueba quedan separados del código y de las reglas.
10.9. **Idioma:** código y comentarios en inglés. La especificación y la conversación con el
responsable siguen en castellano. Los comentarios explican solo el porqué, y cada pantalla o caso
de uso cita su identificador (1.3).

## Artículo 11 — Reutilización de ferreteria

11.1. Antes de construir un componente, una regla de estilo o una herramienta, se busca en
el proyecto ferreteria (`carlos-illobre/ferreteria`): biblioteca `src/frontend/lib/` (tablero, gráfico de
barras, tablas, tarjetas, temas), marco de la aplicación, ingreso con Google, maqueta y sus
herramientas de verificación. Si existe, se reutiliza; si hay que cambiarlo, se cambia lo mínimo.
11.2. Lo que se copie conserva su licencia (0BSD) y se anota en `TERCEROS.md` con su origen.
11.3. Lo propio de la ferretería (productos, proveedores, cámara, códigos de barras, marca
de la ferretería) **no** se copia.
