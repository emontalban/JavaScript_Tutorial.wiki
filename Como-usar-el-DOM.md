El DOM es la forma en la que el navegador representa una página web internamente para que JavaScript pueda interactuar con ella.

Cuando escribes HTML, el navegador no “trabaja con texto plano”. En su lugar, convierte ese HTML en una estructura de objetos. Esa estructura es el DOM.

El DOM es una API que expone el documento HTML como un árbol de nodos manipulable mediante JavaScript.

## Cómo entiende el navegador una página web

Imagina este HTML básico:
```html
<!DOCTYPE html>
<html>
  <body>
    <h1>Hola</h1>
    <p>Texto de ejemplo</p>
  </body>
</html>
```
El navegador lo transforma internamente en una estructura tipo árbol:

- document
- html
- body
- h1
- p

Cada uno de esos elementos es un objeto.

## El objeto global: document

En el navegador existe un objeto principal llamado document.

Es el punto de entrada al DOM.
```javascript
document
```
Este objeto representa toda la página web.
Todo lo que ves en pantalla está dentro de este objeto.

## El DOM es un conjunto de objetos jerárquicos

Cada elemento HTML es un objeto con propiedades y relaciones.

Por ejemplo:

Un elemento puede tener hijos
Puede tener un padre
Puede tener atributos (clases, id, etc.)
Puede contener texto

Esto permite navegar la página como si fuera un árbol.

## Seleccionar elementos del DOM

Para trabajar con una página, primero necesitas seleccionar elementos.

**Selección por clase** 
```javascript
document.getElementsByClassName('card')
```
Esto devuelve una colección de elementos que tienen esa clase.

No es un array real, pero puedes acceder por índice:
```javascript
document.getElementsByClassName('card')[0]
```
Ejemplo
```html
<div class="product">
  <div class="camiseta">Camiseta</div>
  <div class="pantalon">Pantalón</div>
  <div class="zapato">Zapatos</div>
</div>
```
En JavaScript:
```javascript
const products = document.getElementsByClassName('product')
```

Una vez tienes un elemento, puedes explorar su contenido.
```javascript
products
// HTMLCollection [div.product]
```
```javascript
products[0]
// <div class="product">...</div>
```
Hijos de un elemento
```javascript
products[0].children
// HTMLCollection [span.camiseta, span.pantalon, span.zapato]
```
Esto devuelve los elementos internos del nodo.

Número de elementos internos
```javascript
products[0].children.length
// 3
```
Esto te permite comprobar si un elemento contiene contenido.

Acceder a un hijo concreto
```javascript
products[0].children[1]
// <span class="pantalon">Pantalón</span>
```

Para extraer el texto visible:
```javascript
products[0].children[0].textContent
// "Camiseta"
```

## Acceder a partes globales del DOM: *body*

El document no solo permite seleccionar elementos concretos, también expone directamente partes estructurales de la página.

Una de las más importantes es el body.
```javaScript
document.body
```
Representa todo el contenido visible de la página web:

Ejemplo 
```html
<body>
  <h1>Título</h1>
  <p>Contenido</p>
</body>
```
```javascript
document.body
```
Devuelve todo ese bloque como un objeto manipulable.

**parentElement**

Cada elemento del DOM tiene relaciones: padre, hijos, hermanos

Puedes moverte hacia arriba en el árbol usando:
```javascript
document.body.parentElement
```
- body es hijo de html
- parentElement sube un nivel
- Resultado: obtienes el elemento `<html>`

Esto permite navegación bidireccional en el DOM:

- hacia abajo → hijos (children)
- hacia arriba → parentElement

## Información de la página: *location*

El DOM no solo representa HTML, también expone información del navegador.  
```javaScript
document.location
```

Es un objeto que contiene información de la URL actual.

Ejemplo de estructura:

- protocolo (http / https)
- dominio
- ruta
- parámetros

Para obtener la URL exacta de la página:
```javaScript
document.location.href
```
Devuelve un string con la dirección completa:

https://ejemplo.com/productos?id=3


Dentro de location, también puedes acceder al protocolo:

` document.location.protocol`

que es esta caso te devuevlve el protocolo
- http:
- https:


|  [⬅️Introducción al DOM](Elementos-del-DOM)| [Formas de acceder a elementos➡️](Formas-de-acceder-al-elemento) |
|------------------|------------------|