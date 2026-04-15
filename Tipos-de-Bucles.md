Los bucles son estructuras de control que permiten realizar tareas repetitivas de forma rapida y sencilla, basándose en una condicion. La idea fundamental es que una acción se repite varias veces hasta que una condición especifica devuelve un valor falso (false).

A continuación se explican los principales tipos de bucles en JavaScript:
1. Bucles iterativos sobre estructuras de datos
- `for`
- `for...in`
- `forEach` 
2. Bucles basados en condición
- `while`
- `do...while`

**For**  
Se usa cuando sabes exactamente cuántas veces quieres que se ejecute el código. Está compuesto por tres elementos: una inicialización, una condición de continuación y una expresión de actualización, lo que permite controlar el flujo de ejecución de forma explícita.  

Su sintaxis consta de tres partes principales separadas por punto y coma: 
```javascript
for (inicialización; condición; actualización) {
  // Código a ejecutar
}
```
*Inicialización*: Se ejecuta una sola vez al principio, usualmente para crear un contador (ej. let i = 0)  
*Condición*: Se evalúa antes de cada iteración; si es verdadera, el código se ejecuta.  
*Actualización*: Se ejecuta después de cada iteración, normalmente para incrementar o decrementar el contador (ej. i++). 

![Bucle For](assets/Bucles/Bucle_For.png)

Ejemplo:
```Javascript
let lenguajes = ["Python","JavaScript","Ruby","C++","Java"];

for (let i = 0; i < lenguajes.length; i++) {
  console.log(lenguajes[i]);
}
```
Aqui `i` empieza en 0, y se incrementa hasta que llegue el último índice del array.
lenguajes[i] nos da el valor en cada posición.

**FOR...IN**    
El bucle `for...in` es una estructura de control diseñada para recorrer las propiedades enumerables de un objeto en JavaScript. Este bucle opera directamente sobre las claves de un objeto, permitiendo acceder de forma dinámica a su estructura interna.

En cada iteración se obtiene una clave del objeto, que puede utilizarse posteriormente para acceder al valor asociado mediante notación de corchetes. Este comportamiento resulta especialmente útil cuando no se conoce de antemano la estructura del objeto o cuando se requiere un recorrido flexible de sus propiedades.

Recorre claves o indice, no valores directamente:
- Si es un objeto, devuelve los nombres de las propiedades.
- Si es un array, devuelve los índices (como cadenas de texto), aunque su uso en arrays no es recomendable.

Sintaxis:  
```javascript
for (variable in objeto) {
  // código a ejecutar
}
```

- Variable: recibe cada clave (propiedad o índice) en cada iteración.  
- Objeto: el objeto o array que quieres recorrer.  


<p align="center"><img src="assets/Bucles/Bucle_For...in.png"></p>

Las claves de un objeto son siempre tratadas internamente como cadena de texto, incluso si son números. 

Aunque puede usarse en arrays, no se recomienda para ellos porque itera sobre los índices (como si fueran nombres de propiedades) y podría incluir propiedades personalizadas que no son elementos del array.  

Ejemplo con un objeto
```JavaScript
let info = {name: "JavaScript", year: 1995, creator: "Brendan Eich"};

for (let key in info) {
  console.log(key, info[key]);
}
```
Ejemplo de Array
```Javascript
let lenguajes = ["Python","JavaScript","Ruby","C++","Java"];

for (let i in lenguajes) {
  console.log(i, lenguajes[i]);
}
```

**forEach**  
El método `forEach` es una función propia de los arrays en JavaScript que permite ejecutar una función sobre cada uno de sus elementos.Se utiliza como una alternativa más declarativa al bucle for para recorrer colecciones.

En cada iteración, se ejecuta una función callback que recibe información del elemento actual.A diferencia de otros métodos como `map` o `filter`, `forEach` no devuelve un nuevo array, sino que su valor de retorno es `undefined`
 
Sintaxis:
```JavaScript
array.forEach(function(elemento, indice, array) {
  // Código a ejecutar
});
```
Parametros de la funcion:  
1.- *elemento* el valor actual del array en la iteracion.  
2.- *indice* la posicion del elemento en el array  (opcional)  
3.- *array* el array original completo (opcional)  

![Bucle ForEach](assets/Bucles/ForEach.png) 

```javascript
let lenguajes = ["Python", "JavaScript", "Ruby", "C++", "Java"];

lenguajes.forEach(function(lenguaje, i) {
  console.log(i, lenguaje);
});
```
El `lenguaje` es el valor de cada elemento y `i` es el indice

Tambien se puede usar la funcion flecha:  
```javascript
array.forEach((elemento, indice) => {
  // código
});
```
```javascript
lenguajes.forEach((lenguaje) => console.log(lenguaje));

```

Los bucles `for`y `for...in` permiten el uso de break y continue para controlas el flujo de ejecucion, mientras que `forEach` no admite estas instruciones ya que su interacion esta gestionada internamente.
Ejemplo con for:

```javaScript
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);
}

// Cuando i === 2 se salta la iteracion
// Cuando i === 4 el bucle termina
```
Ejemplo con for...in
```JavaScript
const lenguaje = {
  nombre: "JavaScript",
  anio: 1995,
  creador: "Brendan Eich"
};

for (let clave in lenguaje) {
  if (clave === "anio") continue;
  if (clave === "creador") break;
  console.log(clave);
}

// Resultado -> nombre
// edad -> salta la iteracion
// creador -> el bucle termina
```

**While**  
Es un bucle `while` es una estructura de control que ejecuta un bloque de codigo mientras una condicion sea verdadera (true).    
Se usa cuando no sabes exactamente cuántas veces vas a repetir algo, pero sí sabes cuándo debe parar.  
Evalúa la condición antes de cada iteración. Si la condición es falsa desde el primer momento, el código dentro del bucle no se ejecutará nunca.  
Es necesario que la condición cambie dentro del bucle, ya que de lo contrario se puede producir un bucle infinito.  

Sintaxis:
```Javasript
while (condición) {
  // código a ejecutar
}
```

Ejemplo con While
```javascript
let lenguajes = ["Python", "JavaScript", "Ruby", "C++", "Java"];
let indice = 0;

while (indice < lenguajes.length) {
  console.log(lenguajes[indice]);
  indice++
}
```

<p align="center"><img src="assets/Bucles/While.png"></p>


**Do...While**   
Es una estructura de control que ejecuta un bloque de código al menos una vez, y después repite la ejecución mientras la condición sea verdadera (true).
Se utiliza cuando se necesita garantizar que se ejecute una vez al bloque antes de evaluar la condicion.
La condición se evalúa después de cada iteración. Esto implica que el bloque siempre se ejecuta al menos una vez, incluso si la condición es falsa desde el inicio.

Es necesario que la condición pueda cambiar dentro del bucle, con el fin de evitar los bucles infinitos.

Sintaxis:
```javasript
do {
  // bloque de código a ejecutar
} while (condición);
```
El programa se ejecuta el bloque `do` sin preguntar nada. 
No importa si la condición es falsa desde el principio.    
Despues evalua el `while` si la condicion es true vuelve al do, si es false el bucle termina.  


<p align="center"><img src="assets/Bucles/Do...While.png"></p>

Ejemplo 

```javascript
let i = 10;

do {
  console.log("El valor de i es:", i);
  i--;
} while (i > 5);
/*
Resultado:
El valor de i es: 10
El valor de i es: 9
El valor de i es: 8
El valor de i es: 7
El valor de i es: 6
*/
```

Aqui no se cumple el while pero se ejecuta un vez

```javascript
let i = 10;

do {
  console.log("El valor de i es:", i);
  i--;
} while (i > 10);

// Resultado:El valor de i es: 10

```
<hr>

![Bucles](assets/Bucles//bucles.png)
<hr>
<br>

|  [⬅️Funciones de Arrays](Funciones-de-Arrays) | [Variables ➡️](Variables) |
|------------------|---------------------------|