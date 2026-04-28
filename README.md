# Tutorial Python · CupiMundial

Tutorial interactivo de Python desde cero, ejecutado directamente en el navegador con [Pyodide](https://pyodide.org/). Diseñado para estudiantes que nunca han programado y los lleva paso a paso hasta resolver el proyecto **CupiMundial** del curso de Introducción a la Programación.

## ¿Cómo usarlo?

Abre `index.html` en cualquier navegador moderno (Chrome, Firefox, Safari, Edge). La primera vez tarda ~10 segundos en cargar el entorno de Python.

> Si lo despliegas en GitHub Pages, simplemente visita la URL del sitio.

## ¿Qué incluye?

1. **Bienvenida** — primer programa, errores comunes con `print`.
2. **Variables y tipos** — `int`, `float`, `str`, `bool`, `type()`, conversión.
3. **Operadores** — aritméticos, comparación, lógicos.
4. **Condicionales** — `if`, `elif`, `else`, indentación.
5. **Bucles** — `for`, `while`, `range()`, contadores y acumuladores.
6. **Listas** — creación, indexado, recorrido, filtrado.
7. **Diccionarios** — pares llave-valor, anidados (estructura CupiMundial).
8. **Strings** — métodos, formato, `split`, `strip`, `lower`.
9. **Funciones** — `def`, parámetros, `return`, anotaciones de tipo.
10. **Archivos CSV** — `open`, `readline`, `split(",")`, encoding UTF-8.
11. **Reto CupiMundial guiado** — los 9 TODOs del proyecto resueltos paso a paso, con tips, errores comunes y código incompleto a completar.
12. **Quiz final** — 10 preguntas de selección múltiple con calificación automática y explicación de cada respuesta.

## Características pedagógicas

- ✏️ **Editores en vivo** donde el estudiante escribe Python y lo ejecuta en el navegador.
- ✅ **Validación automática** de cada ejercicio.
- 🔓 **Botón "Ver solución"** disponible solo si el estudiante decide rendirse.
- 💡 **Tips** marcados en amarillo con buenas prácticas.
- ⚠️ **Errores comunes** marcados en rojo para anticipar las equivocaciones típicas.
- 🏆 **Reto guiado** — no se da la respuesta, se dan pistas, pasos y advertencias.

## Estructura del proyecto

```
tutorial/
├── index.html          # 12 secciones del tutorial
├── css/styles.css      # Tema oscuro moderno
├── js/
│   ├── app.js          # Pyodide + navegación + ejecución
│   ├── exercises.js    # Validadores y soluciones
│   └── quiz.js         # Quiz final
└── data/               # CSV de ejemplo
```

## Tecnologías

- HTML / CSS / JavaScript vanilla (sin frameworks).
- [Pyodide](https://pyodide.org/) para correr Python real dentro del navegador.

## Licencia

Material educativo. Úsalo, modifícalo y compártelo libremente con fines pedagógicos.
