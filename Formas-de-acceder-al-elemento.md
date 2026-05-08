
## Metodos ("get...") para acceder al elemento:

- `document.getElementById("id")` → devuelve un solo elemento
- `document.getElementsByClassName("clase")` → devuelve HTMLCollection
- `document.getElementsByTagName("div")` → también devuelve colección

Devuelven colecciones tipo HTMLCollection, no arrays.  
Sintaxis más limitada (no puedes usar selectores complejos tipo CSS).

## `querySelector vs querySelectorAll`

**querySelector**
```javaScript
const el = document.querySelector('.mainHeading');
```
- Devuelve UN solo elemento (el primero que encuentre)
- Usa selectores CSS (.clase, #id, div, etc.)
- No necesitas iterar

** querySelectorAll**
```javascript
const els = document.querySelectorAll('div');
```
- Devuelve una lista (NodeList)  
    Una NodeList es un objeto que contiene varios nodos del DOM (elementos HTML, texto, etc.) en forma de lista ordenada.
- Puede contener múltiples elementos
- Necesitas recorrerla (ej: forEach)


| Método                 | Devuelve       | Necesita loop |
| ---------------------- | -------------- | ------------- |
| querySelector          | Elemento único | ❌             |
| querySelectorAll       | NodeList       | ✅             |
| getElementsByClassName | HTMLCollection | ✅             |



NodeList ≈ array (más moderno)  
HTMLCollection ≈ más antiguo  

|  [⬅️Cómo usar el DOM](Como-usar-el-DOM)|[Manipular el DOM ➡️](Manipular-el-Dom) |
|------------------|------------------|

