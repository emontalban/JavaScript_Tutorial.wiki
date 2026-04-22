
Una variable es un contenedor para un valor, similar a una caja donde puedes guardar cosas. Es importante distinguir entre una variable que es el contenedor y el valor en si mismo. Su comportamiento depende del mecanismo de declaración utilizado, que define su alcance (scope), mutabilidad y reglas de redeclaración.

``` javaScript
let lenguaje = "JavaScript";
```
- *lenguaje* es el nombre de la variable
- *"JavaScript"* es lo que va dentro que es el valor de la variable.

Las variables en JavaScript son : var, let y const.

- **var**: Era la unica forma disponible cuando se creó el lenguaje. Actualmente se considera obsoleta en mucho contextos.Tiene scope de función, no de bloque, lo que significa que ignora estructuras como {} en if o for. Permite redeclaración dentro del mismo ámbito y sufre hoisting con inicialización en `undefined`.
```javaScript
 var lenguaje = "Python";
 var lenguaje = "JavaScript" // Permitido
```
- **let**: Introducida en versiones modernas  para solucionar el problema de diseño de var. Es una variable mutable, es decir, su valor puede cambiar durante la ejecución del programa. Tiene alcance de bloque, lo que significa que solo existe dentro del bloque {}.
No permite redeclaracion en el mismo bloque aunque si reasignacion. Tambien se ve afectado por el hoisting.
Representa una variable controlada, asilada por bloque y diseñada para evitar accidentes.
```javaScript
let edad = 25;
edad = 26; // permitido

// let edad = 30;  error 
```
- **const**: Tambien se introdujo en las versiones modernas. Es una variable inmutable. Tiene alcance de bloque, pero además es inmutable no permite reasignación después de su inicialización. Sin embargo, si el valor es un objeto o array, su contenido interno puede mutarse (solo la referencia está protegida). Representa una declaración de intención fija; el identificador queda ligado permanentemente a un valor.
``` javaScript
const PI = 3.1416;

// PI = 3.14 no permitido
```
Con objetos  
```Javascript
const lenguaje = { nombre: "Python" };
lenguaje.nombre = "JavaScript"; // permitido (mutación interna)
```

## El Scope (ambito)

El scope define desde qué parte del código una variable es accesible. En JavaScript determina la visibilidad y el ciclo de vida lógico de las variables dentro de la ejecución.

Hay tres niveles relevantes:
- **Scope global** Es aquella que esta declarada fuera de cualquier bloque o funcion. Es accesible desde cualquier parte del programa. Contamina el espacio global si se abusa de él.
    ```JavaScript
    let global = "soy global";

        function test() {
        console.log(global); // accesible
        }
    ```
- **Scope de funcion** Son la variables declaradas dentro de la funcion, solo existen dentro de esa funcion. `var` pertenece a este scope.
    ```JavaScript
        function ejemplo() {
            var interna = "solo aquí";
            }

            console.log(interna); // error
    ```
- **Scope de bloque** Es el scope definido por llaves `{}` (if, for, while, ext.). Las variables declaradas con let y const tienen scope de bloque, lo que significa que **solo** son accesibles dentro de ese bloque.
    ```JavaScript
    if (true) {
        var x = 10;
        let y = 20;
        const z = 30;
        }

    console.log(x); // 10 
    console.log(y); // error
    console.log(z); // error
    ```

## Hoisting (elevación)  
El hoisting es el mecanismo por el cual JavaScript procesa declaraciones antes de ejecutar el código, moviendo conceptualmente variables y funciones a la parte superior de su ámbito (scope).

Es un comportamiento del motor de JavaScript durante la fase de compilacion (fase de creación), en la que se reservan referencias para variables y funciones antes de la ejecución del código.

Las variables declaradas con `var` se procesan en la fase de creación del scope. El motor reserva su nombre en memoria y la inicializa automáticamente con `undefined`.
Esto significa que la variable existe antes de que el código se ejecute línea por línea.
```JavaScript
console.log(x); // undefined
var x = 10;
```
En el caso de las variables `let` y `const` tambien son registradas es la fase de creación, pero queda en un estado no inicicializado dentro de **Temporal Dead Zone (TDZ)**.    
La **Temporal Dead Zone(TDZ)** es el intervalo de tiempo en el que una variable declarada con let o const ya ha sido registrada por JavaScript en el ámbito (scope), pero todavía no ha sido inicializada con un valor. Durante este periodo, la variable “existe” a nivel interno del motor de JavaScript, pero no puede ser utilizada. Si se intenta acceder a ella antes de su inicialización, el programa lanza un `ReferenceError`.
```JavaScript
console.log(y); // Error
console.log(z);// Error
let y = 10;
const z = 20;
```

Las diferencias principales entre las diferentes variables son el alcance, la reasignacion y la elevacion(hoisting)

| Característica  | `var`                                                          | `let`                                                             | `const`                                                             |
| --------------- | -------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| Alcance (Scope) | Global o de función                                            | De bloque (limitado por `{ }`)                                    | De bloque (limitado por `{ }`)                                      |
| Redeclaración   | Permite volver a declarar la misma variable en el mismo ámbito | No permite volver a declararla en el mismo ámbito                 | No permite volver a declararla                                      |
| Hoisting        | Se eleva y se inicializa como `undefined`                      | Se eleva pero no se inicializa, causando error si se accede antes | Se eleva pero no se inicializa; debe recibir un valor al declararse |
| Reasignación    | Permite cambiar el valor en cualquier momento                  | Permite cambiar el valor                                          | No permite cambiar el valor una vez asignado                        |

<br>

Las mejores prácticas actuales sugieren utilizar let y const siempre que sea posible para evitar errores accidentales y mejorar la legibilidad del código.

<br>
<hr> 

![variables de JavaScript](assets/Variables.png)
<hr>
<br>

| ⬅️ [Tipos de Bucles](Tipos-de-Bucles) | [Funciones Flecha ➡️](Funciones-flecha) |
|------------------|---------------------------|
