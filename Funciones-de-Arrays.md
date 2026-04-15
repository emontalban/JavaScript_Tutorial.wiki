
**lenght**  
Es una propiedad, no una función, que indica cuántos elementos tiene el array. No se pone paréntesis () porque no es función.  
En este ejemplo, arr tiene 5 elementos → arr.length devuelve 5.  
```JavaScript
var arr =["Python","JavaScript", "Ruby", "C++", "Java"]
arr.length
```
💡 Tip: En otros lenguajes, length puede ser función, pero en JS es propiedad.

**pop()** 
Elimina el último elemento del array y lo devuelve. Podemos guardar en una variable el que eliminamos.
```javascript
var arr =["Python","JavaScript", "Ruby", "C++", "Java"]
arr; // ["Python","JavaScript", "Ruby", "C++", "Java"]
var last = arr.pop(); 
arr; // ["Python","JavaScript", "Ruby", "C++"]
last; // Java
```
**push()** 
Agrega un elemento al final del array, devuelve un número (length), no el array.
```JavaScript
arr; // [ 'Python', 'JavaScript', 'Ruby', 'C++']
arr.push('Go'); // 5 (longitud nueva)
arr; // [ 'Python', 'JavaScript', 'Ruby', 'C++', 'Go' ]
```
Combinado con pop() puede agregar y eliminar elementos dinámicamente.

**shift()** 
Elimina el primer elemento del array y lo devuelve
```JavaScript
arr.shift(); // Python
```
tambien se puede guardar en una variable
```JavaScript
arr; // [ 'Python', 'JavaScript', 'Ruby', 'C++', 'Go' ]
var first = arr.shift(); // 'Python'
arr; //['JavaScript', 'Ruby', 'C++', 'Go' ]
first; // Python
```
**unshift()**    
Agrega un elemento al inicio del array y devuelve la longuitud del array
```JavaScript
arr; // [ 'JavaScript', 'Ruby', 'C++', 'Go' ]
arr.unshift('PHP'); // 5 (longitud nueva)
arr; // [ 'PHP', 'JavaScript', 'Ruby', 'C++', 'Go' ]
```
es como el `push()` pero al inicio

| Función          | Qué hace             | Devuelve                 |
| ---------------- | -------------------- | ------------------------ |
| `arr.push(x)`    | Agrega `x` al final  | Nueva longitud del array |
| `arr.pop()`      | Elimina el último    |valor eliminado del array       |
| `arr.unshift(x)` | Agrega `x` al inicio | Nueva longitud del array |
| `arr.shift()`    | Elimina el primero   |valor eliminado del array       |
| `arr.length`     | Propiedad del array  | Número de elementos      |

Ejemplo paso a paso
```JavaScript
var arr = ["Python","JavaScript", "Ruby", "C++", "Java"];

// Eliminar último
arr.pop(); 
// arr → ["Python","JavaScript", "Ruby", "C++"]

// Agregar al final
arr.push('Go'); 
// arr → ["Python","JavaScript", "Ruby", "C++", "Go"]

// Eliminar primer elemento
arr.shift(); 
// arr → ["JavaScript", "Ruby", "C++", "Go"]

// Agregar al inicio
arr.unshift('PHP'); 
// arr →["PHP", "JavaScript", "Ruby", "C++", "Go"]

```
**splice()**    
Es un método de los arrays en JavaScript que permite eliminar, reemplazar o agregar elementos en cualquier posición del array.
```JavaScript
array.splice(indiceInicio, numeroElementosEliminar, elemento1, elemento2, ...)
```
- indiceInicio → posición del array donde quieres empezar a modificar.
- numeroElementosEliminar → cuántos elementos eliminar desde esa posición.
- elemento1, elemento2... → opcional, nuevos elementos a insertar en la posición.
Devuelve un array con los elementos eliminados incluso si eliminas un solo elemento o esta vacio.
Se puede usar para eliminar, reeemplazar o agregar elementos, a diferencia de pop() o shift(), que solo eliminan del inicio o final.
Es util cuando necesitas modificar cualquier parte del array de manera dinamica.
```javaScript
//Array inicial
//   Índice: 0        1           2       3       4
let arr = ["Python","JavaScript","Ruby","C++","Java"]

// Buscar el indice
let idx = arr.indexOf("Ruby"); // 2
arr.splice(idx, 1);            // elimina 1 elemento en índice 2 

console.log(arr) //  ["Python","JavaScript","C++","Java"]


//Elemento eliminado (devuelto por splice):
//["Ruby"]


// eliminar "JavaScript" y "C++" (índices 1 y 2)
arr.splice(1, 2); // elimina 2 elementos desde índice 1

//Array después:
// //["Python","Java"]

//Elementos eliminados:
//["JavaScript","C++"]
```
**indexOf()**

Es un método de los arrays que permite buscar un elemento dentro del array y devuelve la posición (índice) en la que se encuentra.

👉 Si no encuentra el elemento, devuelve -1.

Sintaxis
```javaScript
array.indexOf(elementoABuscar)
```
Ejemplo básico
```javaScript
let arr = ["Python","JavaScript","Ruby","C++","Java"];

let posicion = arr.indexOf("Ruby");

console.log(posicion); // 2
```
Explicación

El array tiene estas posiciones:

Índice:   0        1            2       3      4
Valor:  Python  JavaScript   Ruby    C++    Java

👉 "Ruby" está en la posición 2, por eso devuelve 2.

Ejemplo cuando NO existe
```javaScript
let arr = ["Python","JavaScript","Ruby"];

let posicion = arr.indexOf("Go");

console.log(posicion); // -1
```
<hr>

![Funciones de Arrays](assets/Funciones_array.png)
<hr>

|  [⬅️ This](This) | [Tipos de Bucles ➡️](Tipos-de-Bucles) |
|------------------|---------------------------|
