# ADR-0001 — Los datos se guardan en una Google Sheet de cada cuenta

- **Estado:** preliminar (OK). Requisitos: RF-DA-01, RF-DA-03, RF-US-03.
- **Decisión del responsable:** los datos se guardan y se leen desde una Google Sheet asociada a la
  cuenta de Gmail con la que se entra; cada cuenta tiene la suya. No hay importación ni exportación a
  Excel. La planilla no se edita a mano.

## Consecuencias

- **A favor:** sin servidor ni base de datos propios (costo cero); los datos son del usuario y se
  pueden ver en Google Sheets; el mismo inicio de sesión con Google da el acceso.
- **En contra (Constitución, art. 5):**
  - La planilla no se edita a mano (RF-DA-03), pero el usuario puede hacerlo: la aplicación valida su
    forma al leerla y avisa en lugar de fallar.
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
- Hoja **Cuentas**: las columnas de la grilla (nombre, orden, visible u oculta).
- Ver ADR-0002 para los permisos de lectura del correo.
