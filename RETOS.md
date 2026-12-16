# TaskFlow · Sesión 4 · Retos de rediseño

Trabajas sobre ESTA app (es la misma de la auditoría). En `components/ui/` tienes piezas ya hechas:
`Boton`, `MenuAcciones`, `Segmentado`, `SelectorFecha` y `confirmar`. No hay que programarlas: hay que ELEGIR
cuál va en cada sitio y colocarla. Cada pieza trae un ejemplo de uso en el comentario de su primera línea.

| Reto | Archivo | Qué hacer | Criterio |
|------|---------|-----------|----------|
| R1 | `app/index.js` y `app/ajustes.js` | Pedir confirmación antes de borrar una tarea y antes de «Borrar todas». Usa `confirmar(...)`. El texto dice QUÉ se borra y el botón es un verbo («Borrar»). | 4.d |
| R2 | `app/index.js` | Sustituir la papelera por un menú «⋮» (`MenuAcciones`) con «Marcar como hecha» y «Borrar». La opción peligrosa, la última. | 4.c |
| R3 | `app/nueva.js` | «Cancelar» (secundario) y «Guardar» (principal) con `Boton`, al pie de la pantalla, uno al lado del otro. | 4.d, 4.e |
| R4 | `app/nueva.js` | Cambiar el campo de texto «Fecha» por `SelectorFecha`. Quita la comprobación del formato en `guardar()`. | 4.f |
| R5 | `app/ajustes.js` | Cambiar las tres «A» por `Segmentado` (Pequeña, Mediana, Grande). | 4.f |
| Extra A | `app/nueva.js`, `app/ajustes.js` | Etiquetas visibles encima de cada campo y agrupar lo que va junto. Mover «Borrar todas» a una «Zona de peligro» al final. | 4.e, 4.d |
| Extra B | carpeta `app/` | Pasar a pestañas «Tareas / Ajustes» con `<Tabs>` de Expo Router. | 4.c |

Los fallos de contraste, nombres accesibles y tamaño del texto NO se tocan hoy: son de la sesión 5.
Si algo no arranca: `npx expo start -c`.
