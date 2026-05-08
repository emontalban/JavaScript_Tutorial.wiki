En JavaScript, la página web es representada por el DOM (Document Object Model). Para interactuar con elementos (como un input o botón), primero tenemos que seleccionarlos.

A. Métodos principales:
1. - querySelector / querySelectorAll (JavaScript puro)    
```javaScript
// Selecciona el primer elemento con la clase "gLFyf"
const searchInput = document.querySelector('.gLFyf'); 

// Selecciona todos los elementos con la clase "gLFyf"
const allInputs = document.querySelectorAll('.gLFyf'); 
```
2. - `$` (en Chrome DevTools)   

En la consola de Chrome, `$` funciona como un atajo para document.querySelector:
```javascript
// Selecciona el primer input con clase "gLFyf"
$('.gLFyf'); 
```

B. Modificar el valor de un input

1. - Para escribir texto en un input:
```javascript
const searchBar = document.querySelector('.gLFyf');
searchBar.value = "JavaScript tips";
```
2. - O usando $ en la consola:
```javascript
$('.gLFyf').value = "JavaScript tips";
```
Esto es equivalente a que el usuario escriba en el input.

C. Hacer click en un botón

A veces los botones no tienen un ID único, por lo que necesitamos navegar en el DOM (traversing).

1. - Ejemplo de DOM traversal:

Supongamos que tenemos:
``` javascript
<div class="FPdoLc">
  <center>
    <input type="submit" value="Google Search">
  </center>
</div>
```
Para hacer click en el botón:
```javascript
// Seleccionamos el contenedor
const container = document.querySelector('.FPdoLc');

// Accedemos al primer hijo (<center>)
const center = container.childNodes[1];  // childNodes[0] suele ser un texto, por eso [1]

// Accedemos al botón dentro del <center>
const searchButton = center.childNodes[1];

// Hacemos click
searchButton.click();
```
2. - En la consola de Chrome usando $:
```javascript
$(".FPdoLc").childNodes[1].childNodes[1].click();
```
Esto simula que un usuario presiona el botón.

** Resumen del flujo completo**
1. Seleccionamos el input de búsqueda
2. Asignamos un valor (value)
3. Seleccionamos el botón de búsqueda
4. Llamamos a .click() en el botón

Ejemplo completo:
```javascript
// Paso 1: Seleccionamos el input
const searchBar = document.querySelector('.gLFyf');

// Paso 2: Escribimos en el input
searchBar.value = "JavaScript tips";

// Paso 3: Seleccionamos el botón
const searchButton = document.querySelector('.FPdoLc').childNodes[1].childNodes[1];

// Paso 4: Hacemos click
searchButton.click();
```
Esto hará que Google busque automáticamente “JavaScript tips”.

Conceptos importantes
- childNodes: lista de todos los nodos hijos (elementos, espacios de texto, comentarios)
- traversing: navegar de un nodo a otro para encontrar el que necesitamos
- .value: propiedad de los inputs para leer o escribir texto
- .click(): simula un click del usuario
- querySelector vs $: $ es un atajo en la consola, querySelector es JavaScript estándar

Otro ejemplo práctico: automatizar búsqueda en YouTube
```javascript
// Seleccionamos la barra de búsqueda
const ytSearch = document.querySelector('input#search');

// Escribimos el término
ytSearch.value = "JavaScript tutorials";

// Seleccionamos el botón de buscar
const ytButton = document.querySelector('button#search-icon-legacy');

// Hacemos click
ytButton.click();
```
La lógica es exactamente la misma: seleccionar input → escribir → seleccionar botón → click.
<hr>

![Acceder al DOM](assets/DOM/DOM%20(2).png)
<hr>

## WEB SCRAPING con instagram

El objetivo es:

- Sacar automáticamente todas las URLs de las imágenes de un perfil de Instagram
- En lugar de hacerlo manualmente

1.Inspeccionar la página

Click derecho → Inspect
Buscar las imagenes, ejemplo
```html
<img class="FFVAD" src="https://..." />
```
💡 Importante:

<img> → es la imagen     
class="FFVAD" → clase que usa Instagram   
src="..." → URL de la imagen (esto es lo importante)  

2.Seleccionar todas las imágenes 
```javascript 
const images = document.querySelectorAll('.FFVAD')  
```
Esto significa:

"Dame todos los elementos que tengan la clase .FFVAD"

Resultado:
```javascript
NodeList(30)
```
Es como un array con todas las imágenes.

3.Recorrerlas (loop)
```javaScript
images.forEach(img => console.log(img.src));
```
forEach recorre cada imagen  
img es cada elemento <img>  
img.src = la URL de la imagen

Resultado:
→ Te imprime TODAS las URLs en la consola

4.Guardarlas en un array
```javascript
let imageUrlArray = [];

images.forEach(img => imageUrlArray.push(img.src));
```
Esto hace:  
Crea un array vacío  
Va metiendo cada URL dentro  

Resultado:
```html
[
  "https://...",
  "https://...",
  "https://..."
]
```
5.Copiarlo bien (truco PRO)
```javascript
copy(imageUrlArray)
```
🔥 Esto es clave:

Copia el array al portapapeles
En formato limpio (no como consola)

Luego puedes pegarlo en:

VS Code
un archivo JS
una base de datos
Cosas importantes que debes entender
- Las clases pueden cambiar  
Instagram cambia cosas como:

class="FFVAD"

mañana puede ser:

class="x1abc123"

- ¿Por qué funciona?

Porque estás usando el DOM:
- querySelectorAll → selecciona elementos
- forEach → los recorre
- .src → accede al atributo HTML 

Versión resumida del script final
```javascript
const images = document.querySelectorAll('img');
let imageUrlArray = [];
images.forEach(img => imageUrlArray.push(img.src));
copy(imageUrlArray);
```
Esto es incluso más genérico (sin depender de clase)

<hr>

![Acceder al DOM](assets/DOM/DOM%20(1).png)
<hr>

|  [⬅️Async y Await](Async-Await)| [Cómo usar el DOM ➡️](Como-usar-el-DOM) |
|------------------|------------------|