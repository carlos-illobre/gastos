# ADR-0005 — Estructura de `src/` y regla de dependencias

- **Estado:** propuesto (diseño arquitectónico de UI). Base: ADR-0008 y ADR-0012 de ferreteria.
- **Requerimientos relacionados:** CU-01 a CU-09; Constitución art. 10.

## Contexto
El código se organiza por caso de uso (10.3) y lo reutilizable queda separado de lo propio (10.8).
Gastos **no tiene base de datos ni servidor propio**: los datos se guardan y se leen en la Google
Sheet de la cuenta (ADR-0001) y las facturas se leen de Gmail (ADR-0002), directo desde el navegador;
la forma de conectarse la decide la arquitectura general. Hoy todo son datos de prueba.

## Decisión
```
src/
  frontend/          lo que corre en el navegador (raíz de Vite)
    lib/             reutilizable: no conoce Gastos (copiado de ferreteria, ADR-0003)
      ui/ theme/ format/ motion/ storage/ router/ dev/
    app/             marco: rutas, cabecera y menú, sesión, preferencias
    domain/          piezas del negocio que usan dos o más funcionalidades, con sus mocks
    features/        una carpeta por funcionalidad
      login/         CU-01: entrada con Google
      settings/      RF-DA-05: Configuración (nombre de la planilla)
      board/         CU-03: tablero del mes (tarjetas, pagar, editar la tarjeta)
      accounts/      CU-02: columnas (agregar, renombrar, mover, ocultar)
      history/       CU-07: grilla por mes y detalle del mes (con la corrección del mes anterior)
      indicators/    CU-08: gráfico, mayores gastos, selector de meses, panel plegable
      <feature>/
        <Name>Screen.tsx   pantalla (una por ruta), o <Name>Panel.tsx si va dentro del Inicio
        components/        piezas propias
        api.ts             funciones async; hoy leen mocks/, después la Google Sheet
        mocks/             datos de prueba inventados (Constitución 9.2)
  shared/            TypeScript puro, sin Preact ni DOM: tipos y reglas del negocio
    <feature>/types.ts     los datos (cuenta, pago, mes)
    <feature>/<rule>.ts    reglas: lo pagado (importe + recargo − descuento), estado y vencida,
                           alerta a 2 días, ventana de corrección de 10 días, totales sin Supermercado
```
- **El Inicio** (`app/routes`) arma la pantalla con los paneles de `board`, `history` e
  `indicators`; ninguna funcionalidad importa de otra. Lo que comparten (meses, cuentas, pagos) va en
  `domain/` (datos) y `shared/` (reglas).
- **Dependencias (las verifica ESLint):** `shared` no importa nada de `frontend` ni Preact; `lib` no
  importa de `app`, `domain`, `features` ni `shared`; `domain` importa de `lib` y `shared`; una
  funcionalidad importa de `lib`, `domain` y `shared`, nunca de otra funcionalidad.
- La lectura del correo y los lectores de facturas (CU-04 a CU-06) y la carga inicial (CU-09) no
  tienen pantalla propia: en esta etapa el tablero muestra su resultado con mocks. Su lugar en `src/`
  lo decide la arquitectura general.
- Convenciones fijas en `src/CONVENTIONS.md` (10.6), adaptadas de ferreteria, con el glosario
  (Cuenta → `account`, Pago → `payment`, Mes → `month`, Tablero → `board`, Lo pagado → `paid`,
  Recargo → `surcharge`, Descuento → `discount`, Medio recomendado → `suggestedMethod`).

## Alternativas consideradas
| Alternativa | Pros | Contras |
|---|---|---|
| Una sola funcionalidad «home» con todo | Menos carpetas | Una carpeta enorme; un cambio en el gráfico obliga a leer el tablero |
| Organizar por capa (components/, services/) | Conocido | Contradice 10.3: un cambio toca muchas carpetas |

## Consecuencias
- Un agente que trabaja en un caso de uso lee su carpeta y lo que usa de `domain` y `shared`.
- Las reglas de `shared/` sirven igual cuando los datos vengan de la Google Sheet.
