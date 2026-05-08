`window` es el objeto global del navegador.  
`document` es una propiedad dentro de window.

En términos técnicos:
```javascript
window.document === document // true
```
Es decir, cuando escribes `document`, en realidad el motor de JavaScript está resolviendo `window.document`.

Ahora la diferencia conceptual clave:

`window` = el contexto completo del navegador (la “ventana”)  
`document` = el contenido HTML cargado dentro de esa ventana

## Qué contiene cada uno

### `window` (nivel superior)  
Representa todo el entorno:

- Tamaño de la ventana → `window.innerWidth`
- Navegación → `window.location`
- Historial → `window.history`
- Temporizadores → `setTimeout, setInterval`
- Alertas → `alert()`

Ejemplo:
```javascript
window.innerWidth
alert("hola")
```
puedes llamar `alert()` sin `window` porque es global.

### `document` (nivel DOM)
Representa el HTML que recibes del servidor.

- Seleccionar elementos → `getElementById, querySelector`
- Modificar contenido → `innerHTML`
- Crear nodos → `createElement`

Ejemplo:
```javascript
document.getElementById("titulo")
document.querySelector(".card")
```
## Diferencia práctica

Si trabajas con estructura de la página → `document`  
Si trabajas con el navegador o entorno → `window`
```javascript
// DOM (contenido)
document.body.style.background = "red"
```
```javascript
// navegador (ventana)
console.log(window.innerWidth)
```
## Por qué document funciona sin window

Porque `window` es el objeto global.
Todo lo que cuelga de él puede llamarse directamente.

Esto funciona igual:
```javascript
document === window.document
```
## Los iframes

Un `<iframe>` no es simplemente parte del mismo `document`, aunque lo veas dentro del HTML.

Cada iframe tiene:

Su propio `window` y su propio `document`

Es literalmente otra página web embebida.

Estructura real:
```
window (principal)
 └── document (tu página)
      └── iframe
           └── window (del iframe)
                └── document (del iframe)
```

Cuando inspeccionas o accedes a un iframe:

Ya no estás trabajando con el document principal
Estás dentro de otro contexto

Ejemplo conceptual:
```javascript
const iframe = document.querySelector("iframe")

// acceder al document del iframe
iframe.contentWindow.document
```

| Aspecto               | `window`                                        | `document`                              |
| --------------------- | ----------------------------------------------- | --------------------------------------- |
| Nivel                 | Objeto global (nivel más alto)                  | Propiedad dentro de `window`            |
| Qué representa        | La ventana del navegador                        | El contenido HTML (DOM)                 |
| Relación              | Contiene a `document`                           | Vive dentro de `window`                 |
| Acceso                | `window` (opcional, muchas veces implícito)     | `document` (atajo de `window.document`) |
| Uso principal         | Control del entorno del navegador               | Manipulación de la página               |
| Ejemplos típicos      | `innerWidth`, `location`, `alert()`             | `getElementById`, `querySelector`       |
| Tipo de operaciones   | Navegación, tamaño de pantalla, timers, alertas | Selección y modificación del DOM        |
| Disponibilidad global | Sí (es el objeto global)                        | Sí (porque cuelga de `window`)          |
| Relación con iframes  | Cada iframe tiene su propio `window`            | Cada iframe tiene su propio `document`  |
| Ejemplo equivalente   | `window.document`                               | `document`                              |


|  [⬅️Manipular el DOM](Manipular-el-Dom)| [Chrome Command Line vs Vanilla JavaScript ➡️](Chrome-command-line-VS-vanilla-Javascript)  |
|------------------|------------------|