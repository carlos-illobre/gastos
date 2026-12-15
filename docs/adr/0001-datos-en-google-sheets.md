# ADR-0001 — Los datos se guardan en una Google Sheet de la cuenta logueada

- **Estado:** preliminar. Tipo de la decisión del responsable: **a confirmar (SI u OK)** (Q-01).
- **Decisión del responsable:** los datos se guardan y se leen desde una Google Sheet asociada a la
  cuenta de Gmail con la que se entra. No hay importación ni exportación a Excel.

## Consecuencias

- **A favor:** sin servidor ni base de datos propios (costo cero); los datos son del usuario y se
  pueden ver en Google Sheets; el mismo inicio de sesión con Google da el acceso.
- **En contra (Constitución, art. 5):**
  - Si la planilla se edita a mano y se rompe su forma (se borra una columna, se escribe texto en un
    monto), la aplicación tiene que detectarlo y avisar en lugar de fallar.
  - La API de Google Sheets tiene cuotas (por minuto) y demoras de cientos de milisegundos: se lee
    todo al entrar y se escribe cada cambio en segundo plano.
  - Sin conexión no se puede guardar: los cambios esperan y se mandan al volver la conexión.
- **Permisos:** se pide el permiso `drive.file` (la aplicación solo ve la planilla que ella crea),
  no el de todas las planillas, que Google considera sensible y obliga a una verificación.
- La aplicación de Google Cloud puede quedar en modo «prueba» con la cuenta del responsable como
  única usuaria (sin verificación); en ese modo Google pide volver a entrar cada 7 días. Se revisa en
  la fase de arquitectura.

## Forma de la planilla (propuesta)

- Hoja **Pagos**: una fila por pago (mes, cuenta, monto, vencimiento, estado, fecha de pago).
- Hoja **Cuentas**: las columnas de la grilla (nombre, orden, vence el día, activa).
