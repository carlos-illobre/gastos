# DA — Datos

- **RF-DA-01** `[OK]` Los datos se **guardan y se leen desde una Google Sheet** de la cuenta de Gmail
  logueada (ADR-0001). La aplicación no guarda copias de los datos en otro lugar.
- **RF-DA-02** `[SI]` **No hay importación ni exportación a Excel** en la aplicación.
- **RF-DA-03** `[OK]` La planilla **no se edita a mano**: la aplicación es la única que escribe en ella.
- **RF-DA-04** `[OK]` El historial previo (la planilla de Excel del responsable) **se carga una sola
  vez** al crear su Google Sheet. Es una tarea del proyecto, no una función de la aplicación.
- **RF-DA-05** `[OK]` Una pantalla de **Configuración**, a la que se llega desde el menú, donde se pone
  el **nombre de la planilla** que usa la aplicación. **Solo se pueden usar planillas creadas por la
  aplicación** (Q-50; coincide con el permiso `drive.file` de ADR-0001): no se elige cualquier
  planilla del Drive. Debajo del nombre se listan las planillas de Gastos que hay en el Drive. Si el
  nombre no es de ninguna, **se crea una nueva** con ese nombre, vacía y con las mismas cuentas
  (preguntando antes), y la anterior queda como está (Q-51).
