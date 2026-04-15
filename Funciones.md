Una función es un bloque de código reutilizable que se ejecuta cuando se llama.

Sirve para:

- Reutilizar código
- Organizar programas
- Evitar repetir lógica

## Definir una función

Para crear una función se usa la palabra clave `function`.
```javascript
function hiThere() {
    console.log("Hi There");
}
```
## Qué significa cada parte
- function → palabra clave para declarar una función
- hiThere → nombre de la función
- () → paréntesis donde irían los parámetros (si los hay)
- {} → bloque de código que se ejecuta

## Llamar (ejecutar) una función

Definir una función no la ejecuta. Para ejecutarla hay que llamarla:
```javaScript
hiThere();
```
👉 Esto ejecuta el código dentro de la función

## ¿Qué devuelve una función?

Por defecto, todas las funciones devuelven un valor.

Si no especificas nada, devuelve:
```javaScript
undefined
```
Ejemplo:
```javaScript
function hiThere() {
    console.log("Hi There");
}

let resultado = hiThere();

console.log(resultado); // undefined
```
## Funciones sin retorno (void)

Son funciones que realizan una acción pero no devuelven un valor útil.
```javaScript
function hiThere() {
    console.log("Hi There");
}
```
👉 Muestra algo en pantalla, pero no devuelve nada

## return (devolver un valor)

La palabra clave return permite que la función devuelva un valor.
```javaScript
function miFuncion() {
    return "Hola de nuevo";
}
```
## Guardar el resultado de una función

Cuando una función usa return, puedes guardar su resultado:
```javaScript
let textoAlmacenado = miFuncion();

console.log(textoAlmacenado); // "Hola de nuevo"
```

- Se ejecuta la función
- Devuelve un valor
- Ese valor se guarda en la variable

## Diferencia clave: console.log vs return
```javaScript
function ejemplo1() {
    console.log("Hola");
}

function ejemplo2() {
    return "Hola";
}
let a = ejemplo1(); // undefined
let b = ejemplo2(); // "Hola"
```
👉 console.log → muestra en pantalla
👉 return → devuelve un valor al programa

<hr>

![Funcion de JavaScript](assets/Funcion.png)
<hr>
## Parámetros y argumentos
#### Parámetros

Son variables que recibe la función.
```javaScript
function saludo(nombre) {
    console.log("Hola " + nombre);
}
```
👉 nombre es un parámetro

#### Argumentos

Son los valores que pasas al llamar la función.
```javaScript
saludo("Juan");
```
👉 "Juan" es el argumento

## Scope (Ámbito de variables)

El scope es el alcance que tiene una variable, es decir, dónde puede usarse dentro del programa.

#### Variable global

Se define fuera de una función.
```javaScript
var nombre = "Keira";
```
👉 Se puede usar en cualquier parte del programa

#### Variable local

Se define dentro de una función.
```javaScript
function saludo() {
    var mensaje = "Hola";
}
```
👉 Solo existe dentro de la función

Ejemplo de variable global
```javaScript
var nombre = "Keira";

function saludo() {
    console.log("Hello " + nombre);
}

saludo(); // Hello Keira
```
👉 La función puede acceder a la variable global

Ejemplo de variable local
```javaScript
function saludo() {
    var nombre = "Hexe";
    console.log("Hello " + nombre);
}

saludo(); // Hello Hexe
console.log(nombre); // Error o valor externo
```
👉 La variable solo existe dentro de la función

#### Sobrescribir variables
```javaScript
var nombre = "Keira";

function saludo() {
    nombre = "Hexe";
}

saludo();
console.log(nombre); // Hexe
```
👉 Aquí modificas la variable global (peligroso)

#### Evitar conflictos
```javaScript
var nombre = "Keira";

function saludo() {
    var nombre = "Hexe";
    console.log(nombre);
}

saludo(); // Hexe
console.log(nombre); // Keira
```

👉 Usar var dentro de la función crea una variable local

#### Error común
```javaScript
function saludo() {
    nombre = "Hexe"; //  sin var
}
```
👉 Esto modifica la variable global sin querer

<hr>

![Parametros y argumentos de una funcion](assets/Argumentos%20y%20parametros.png)
<hr>

|  [⬅️Operador Ternario](Operador_Ternario)| [Declaracion de Funcion Vs Expresion de Funcion➡️](Declaracion_Vs_Expresion) |) |
|------------------|---------------------------| 