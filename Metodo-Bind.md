
Es un método de las funciones que te permite crear una nueva función con un valor this específico y predefinido, y opcionalmente con argumentos predefinidos. Esto es crucial en JavaScript porque el valor de this a menudo cambia dinámicamente dependiendo de cómo y dónde se llame una función.

En JavaScript, el valor de this dentro de una función depende del "contexto de ejecución" de la llamada. Esto a menudo causa confusión, especialmente en:

- Métodos de objetos: Cuando pasas un método de un objeto como una referencia, pierde su contexto this.

- Callbacks (como setTimeout o addEventListener): Estas funciones se llaman más tarde en un contexto diferente.

- Arrow Functions (funciones flecha): Tienen un this léxico (lo heredan del entorno donde se crean). Las funciones flecha no tienen su propio `this`, sino que lo capturan léxicamente del entorno donde se definen, por lo que bind no tiene efecto sobre ellas. Pero para funciones "tradicionales" (con la palabra clave function), this es dinámico.

Ejemplo: Imagina que tienes un objeto persona con un método saludar y quieres usar ese método con setTimeout.

```JavaScript
const persona = {
  nombre: "John",
  saludar: function() {
    console.log(`Hola, soy ${this.nombre}`);
  }
};

persona.saludar(); // Salida esperada: Hola, soy John

// Usando setTimeout
setTimeout(persona.saludar, 1000); // Salida REAL: Hola, soy undefined

```
En este caso, la función se ejecuta como una función normal, no como método del objeto, por lo que `this` será `undefined` en modo estricto o el objeto global en modo no estricto.


Uso de bind
El método bind arregla esto. No ejecuta la función de inmediato. En su lugar, devuelve una copia de la función original, pero "atada" a un valor this específico que tú le digas. Bind no modifica la función original, sino que devuelve una nueva función con el `this` y los argumentos fijados.

Sintaxis básica:

```JavaScript
let nuevaFuncion = funcionOriginal.bind(nuevoThis);
```
¿Para qué sirve bind? 
1. - Garantizar el contexto this: El uso principal de bind es asegurar que una función siempre se ejecute con el this correcto, sin importar quién o cómo la llame.

Arreglando el ejemplo de setTimeout:

```JavaScript
const persona = {
  nombre: "John",
  saludar: function() {
    console.log(`Hola, soy ${this.nombre}`);
  }
};

// 'atar' saludar al objeto persona
let saludarPersona = persona.saludar.bind(persona);

saludarPersona(); // Salida: Hola, soy John

// Ahora funciona en setTimeout
setTimeout(persona.saludar.bind(persona), 1000); // Salida después de 1 segundo: Hola, soy John
```
2. - Además de fijar el this, bind te permite predefinir argumentos para la nueva función. Esto es útil para crear funciones más específicas a partir de otras más generales.

Ejemplo:

```JavaScript
function multiplicar(x, y) {
  return x * y;
}

// Crear una función que siempre multiplica por 2
// El primer argumento de bind es 'this'. Usamos null
// (o el objeto global, no importa aquí) porque multiplicar
// no usa 'this'.
let duplicar = multiplicar.bind(null, 2);

console.log(duplicar(5)); // Salida: 10 (multiplica 2 * 5)
console.log(duplicar(10)); // Salida: 20 (multiplica 2 * 10)

// Crear otra que siempre multiplica por 3
let triplicar = multiplicar.bind(null, 3);
console.log(triplicar(5)); // Salida: 15 (multiplica 3 * 5)
```
Puntos a tener en cuenta.
- No invoca la función: bind crea una copia o una nueva instancia de la función original con el this y los argumentos atados. La función original no cambia.

- Contexto Fijo: Una función creada con bind tiene su `this` permanentemente fijado y no puede ser cambiado posteriormente mediante call, apply o invocación como método.

- Útil con Funciones Tradicionales: Esencial para manejar this en funciones definidas con function.

- Permite predefinir argumentos parciales.

En resumen, bind es tu herramienta para tomar control de this en funciones tradicionales, creando versiones de ellas que siempre saben a qué objeto pertenecer o qué argumentos iniciales usar, ofreciendo consistencia en un entorno donde el contexto es dinámico.
<hr>

![Método Bind](assets/Bind.png)
<hr>

|  [⬅️Async y Await](Async-Await) |  [Elementos del DOM ➡️](Elementos-del-DOM)|
|------------------|---------------------------|