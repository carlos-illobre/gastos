# CU-01 — Acceso y planilla de la cuenta

**Objetivo:** entrar con Google y tener la planilla propia de la cuenta.
**Actores:** cualquier cuenta de Google.
**Requisitos:** RF-US-01 a 06, RF-DA-01, RF-DA-03.
**Dependencias:** ninguna.

## Flujos
- **Entrar:** «Continuar con Google». La primera vez, Google pide los permisos (planilla y lectura del
  correo) y se crea la planilla de la cuenta (ADR-0001). Las siguientes, se abre la suya.
- **Sesión vencida:** Google pide volver a entrar; se vuelve a la pantalla de entrada sin perder nada.
- **Salir:** desde el menú.
- **Cambiar de planilla:** en Configuración se pone el nombre de la planilla que se usa (RF-DA-05, Q-50).
- **Planilla con forma inválida** (alguien la editó a mano): la aplicación avisa qué hoja o columna
  revisar y no escribe nada.

## Reglas
- Nadie más que su dueño puede ver la planilla de una cuenta.
- La aplicación no guarda copias de los datos fuera de la planilla.
