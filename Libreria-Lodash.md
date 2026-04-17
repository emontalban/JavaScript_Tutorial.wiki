## ¿Qué es Lodash y por qué se usa?
Lodash es una librería de utilidades para JavaScript.

Problema base:
JavaScript “puro” permite hacer todo, pero muchas operaciones comunes requieren bastante código (loops, validaciones, etc.).

Solución que aporta Lodash:

- Funciones ya hechas (_.times, _.filter, etc.)
- Código más corto
- Código más legible
- Menos errores

## Setup inicial (HTML + CDN)
<script src="https://cdn.jsdelivr.net/npm/lodash@4.17.4/lodash.min.js"></script>
Usamos un archivo HTML porque el navegador necesita un contexto donde ejecutar JavaScript. No puedes abrir un archivo .js directamente y esperar que funcione igual; el HTML actúa como contenedor y punto de entrada.

Dentro de ese HTML cargamos Lodash usando un CDN. Esto significa que no necesitamos instalar la librería en nuestro equipo ni configurar herramientas como Node.js o gestores de paquetes. El navegador descarga Lodash desde internet y lo deja disponible automáticamente. Por eso podemos usar _ sin hacer nada más.

Esto es útil sobre todo al principio, porque elimina complejidad: no hay instalación, no hay configuración, solo escribir código y probar.

Cuando abrimos el archivo HTML en el navegador, el proceso es este:

El navegador carga el HTML  
Ejecuta el `script` del CDN → Lodash queda disponible  
Ejecuta nuestro `script` con el código  
Cualquier console.log envía datos a la consola  

La consola (F12 → pestaña “Console”) es donde vemos los resultados porque no estamos mostrando nada en la página. Es simplemente una herramienta de depuración: sirve para comprobar que el código funciona.

Esto es importante:

El código sí se ejecuta, aunque no veas nada en pantalla
Los resultados viven en memoria, no en el HTML visible.


## _.times()   
`_.times(n, fn)` ejecuta una función fn n veces y devuelve un array con los resultados.

Función auxiliar: generar números aleatorios
```javaScript
randNumber = () => {
  return Math.round(Math.random() * 100);
}
```
Qué hace
- Math.random() → número entre 0 y 1
- * 100 → escala a 0–100
- Math.round() → redondea a entero
- Por qué se separa en función

```javaScript
const sampleNumbers = _.times(5, randNumber);
// resultado [62, 58, 35, 12, 3]
``` 

Lodash hace algo equivalente a:
```javascript
function times(n, fn) {
  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(fn());
  }

  return result;
}
```
Por qué pasamos la función sin paréntesis
```javaScript
randNumber   // correcto
randNumber() // incorrecto
```

¿Por qué?
- randNumber() → ejecuta UNA vez
- randNumber → se pasa la función para ejecutarla múltiples veces

## _.filter() 
`_.filter(array, predicate)` recorre un array y devuelve un nuevo array con los elementos que cumplen una condición.
Para filtrar datos

```JavaScript
const characters = [
 { "nombre": "Din Djarin", "rango": 349 },
  { "nombre": "Bo-Katan Kryze", "rango": 325 },
  { "nombre": "Boba Fett", "rango": 21 },
  { "nombre": "Sabine Wren", "rango": 150 },
  { "nombre": "Paz Vizsla", "rango": 282 },
  { "nombre": "The Armorer", "rango": 99 },
  { "nombre": "Tarre Vizsla", "rango": 114 }
];
// Uso de filter
const over300 = _.filter(characters, character => {
  return character.rango > 300;
});
```
```JavaScript
///Resultado
[
  { "nombre": "Din Djarin", "rango": 349 },
  { "nombre": "Bo-Katan Kryze", "rango": 325 },
]
```

- No modifica datos originales
- Devuelve nuevos datos


## _.map()
`_.map` recorre una colección (array u objeto) y transforma cada elemento, devolviendo un nuevo array del mismo tamaño.
No filtra y tampoco busca, sino que toma cada elemento, aplica la funcion y guarda el resultado.
```javaScript
_.map(array, elemento => transformación)
```
Ejemplo
```JavaScript
const numbers = [1, 2, 3];

const result = _.map(numbers, num => num * 2);

console.log(result);
//Resultado [2, 4, 6]
```
Otro Ejemplo
```JavaScript
const users = [
  { name: "Mario", age: 20 },
  { name: "Luigi", age: 35 }
];

const names = _.map(users, user => user.name);

console.log(names);
//Resultado ["Mario", "Luigi"]
```

## _.find
`_.find` recorre una colección y devuelve el primer elemento que cumple una condición.
Devuelve solo un elemento.
Recorre todo el array, evalua la condicion y cuando encuentra el primero que la cumple, se detiene y lo devuelve
```javaScript
_.find(array, elemento => condición)
```
Ejemplo
```javaScript
const numbers = [10, 20, 35, 40];

const result = _.find(numbers, num => num > 30);

console.log(result);
// Resultado 35
```
Con Objetos
```javaScript
const users = [
  { name: "Mario", age: 20 },
  { name: "Luigi", age: 35 },
  { name: "Yoshi", age: 40 }
];

const user = _.find(users, u => u.age > 30);

console.log(user);

// resultado { name: "Luigi", age: 35 }
```
## _.keyBy

`_.keyBy` transforma un array de objetos en un objeto donde las claves son un valor específico de cada elemento.
```javaScript
_.keyBy(array, propiedad)
```
Ejemplo
```javaScript
const users = [
  { id: 1, name: "Ana" },
  { id: 2, name: "Luis" }
];

const result = _.keyBy(users, 'id');

console.log(result);
```

## _.reduce
`_.reduce` recorre una colección y acumula un resultado, devolviendo un único valor final.
La idea  es que convierte musho datos en uno solo
```javaScript
_.reduce(array, (acumulador, elemento) => {
  return nuevoValor;
}, valorInicial);
```
Ejemplo
```javaScript
const numbers = [10, 20, 30];

const total = _.reduce(numbers, (sum, num) => {
  return sum + num;
}, 0);

console.log(total); //60

```
## _.random
`_.random` genera un número aleatorio dentro de un rango.
```javaScript
_.random(min, max)
```
```javaScript
const num = _.random(1, 10);

console.log(num);
```
```javaScript
_.random(1, 5, true)
```
| Método     | Qué hace                               | Entrada                   | Devuelve                     | Uso típico              |
| ---------- | -------------------------------------- | ------------------------- | ---------------------------- | ----------------------- |
| `_.times`  | Ejecuta una función N veces            | número + función          | array                        | Generar datos           |
| `_.filter` | Filtra elementos que cumplen condición | array + función           | array (menos o igual tamaño) | Seleccionar varios      |
| `_.map`    | Transforma cada elemento               | array + función           | array (mismo tamaño)         | Modificar datos         |
| `_.find`   | Encuentra el primer elemento válido    | array + función           | elemento o `undefined`       | Buscar uno              |
| `_.keyBy`  | Convierte array en objeto por clave    | array + propiedad         | objeto                       | Acceso rápido por clave |
| `_.reduce` | Reduce a un único valor                | array + función + inicial | cualquier tipo               | Sumas, acumulaciones    |
| `_.random` | Genera número aleatorio                | rango (min, max)          | número                       | Datos aleatorios        |



| Método     | Estructura (patrón)                            | Ejemplo                                  | Resultado              |
| ---------- | ---------------------------------------------- | ---------------------------------------- | ---------------------- |
| `_.times`  | `_.times(n, fn)`                               | `_.times(3, () => 1)`                    | `[1, 1, 1]`            |
| `_.filter` | `_.filter(array, item => condición)`           | `_.filter([1,2,3,4], n => n > 2)`        | `[3, 4]`               |
| `_.map`    | `_.map(array, item => transformación)`         | `_.map([1,2,3], n => n * 2)`             | `[2, 4, 6]`            |
| `_.find`   | `_.find(array, item => condición)`             | `_.find([1,2,3,4], n => n > 2)`          | `3`                    |
| `_.keyBy`  | `_.keyBy(array, propiedad)`                    | `_.keyBy([{id:1},{id:2}], 'id')`         | `{1:{id:1}, 2:{id:2}}` |
| `_.reduce` | `_.reduce(array, (acc, item) => ..., inicial)` | `_.reduce([1,2,3], (sum,n) => sum+n, 0)` | `6`                    |
| `_.random` | `_.random(min, max)`                           | `_.random(1, 10)`                        | `7` (variable)         |



<br>
<hr>

![Libreria Lodash](assets/lodash.png)
<hr>
<br>

| [⬅️Elementos del DOM ](Elementos-del-DOM) |  [  Debugger ➡️](Debugger) |
|------------------|---------------------------|

