# Casos de uso

Cada caso de uso (CU) es una **unidad de trabajo para un agente**: agrupa requisitos fuertemente
relacionados y es lo bastante chico para que varios agentes trabajen en paralelo. Un agente lee solo
su archivo de CU, los requisitos que cita y la [Constitución](../constitucion.md).

**Cobertura:** cada RF está en exactamente un CU. RF-DA-02 (sin importación ni exportación a Excel) y
los RNF aplican a todos los CU.

| CU | Nombre | Requisitos | Depende de (dura) | Depende de (blanda) |
|---|---|---|---|---|
| [CU-01](CU-01-acceso-y-planilla.md) | Acceso y planilla de la cuenta | US-01 a 06, DA-01, DA-03, DA-05 | — | — |
| [CU-02](CU-02-cuentas.md) | Cuentas (columnas) | HI-02, HI-03, PA-03, PA-03.2 | CU-01 | — |
| [CU-03](CU-03-tablero-del-mes.md) | Tablero del mes | PA-01, 02, 03.1, 05 a 10 | CU-02 | CU-04 |
| [CU-04](CU-04-lectura-del-correo.md) | Lectura del correo | CO-01, CO-01.1, PA-04 | CU-01, CU-02 | — |
| [CU-05](CU-05-lectores-de-facturas.md) | Lectores de facturas | CO-02, CO-03, CO-05 | CU-04 (contrato) | — |
| [CU-06](CU-06-supermercado.md) | Supermercado | CO-04 | CU-05 (lector del resumen) | — |
| [CU-07](CU-07-historial.md) | Historial y detalle del mes | HI-01, HI-04 a 10 | CU-02 | CU-03 |
| [CU-08](CU-08-indicadores.md) | Indicadores | IN-01 a 04 | — | CU-07 |
| [CU-09](CU-09-carga-inicial.md) | Carga inicial del historial | DA-04 | CU-01, CU-02 | — |

- **Dura:** el CU necesita el código o los datos del otro para funcionar.
- **Blanda:** se puede desarrollar con un sustituto (datos de prueba) y se integra cuando el otro existe.

```mermaid
graph LR
  CU01[CU-01 Acceso] --> CU02[CU-02 Cuentas]
  CU02 --> CU03[CU-03 Tablero]
  CU01 --> CU04[CU-04 Correo]
  CU02 --> CU04
  CU04 -.-> CU03
  CU04 --> CU05[CU-05 Lectores]
  CU05 --> CU06[CU-06 Supermercado]
  CU02 --> CU07[CU-07 Historial]
  CU03 -.-> CU07
  CU07 -.-> CU08[CU-08 Indicadores]
  CU01 --> CU09[CU-09 Carga inicial]
  CU02 --> CU09
```

## Olas de trabajo en paralelo
1. CU-01.
2. CU-02.
3. CU-03, CU-04, CU-07, CU-08 y CU-09 en paralelo.
4. CU-05: un lector por tipo de factura, todos en paralelo.
5. CU-06.
