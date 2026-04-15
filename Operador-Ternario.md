El operador ternario es una forma abreviada de escribir una estructura if...else. Permite evaluar una condición y devolver un valor en una sola línea.

Sintaxis
```JavaScript
condición ? valorSiTrue : valorSiFalse;
```
Cómo funciona

Se compone de tres partes:

- Condición → se evalúa como true o false
- Valor si true → se ejecuta si la condición se cumple
- Valor si false → se ejecuta si no se cumple

👉 El operador devuelve directamente uno de los dos valores

### Ejemplo básico
```JavaScript
let edad = 20;
let mensaje = edad >= 18 ? "Puedes pasar" : "No puedes pasar";

console.log(mensaje); // "Puedes pasar"
```
### Comparación con if...else
```JavaScript
let edad = 20;
let mensaje;

if (edad >= 18) {
  mensaje = "Puedes pasar";
} else {
  mensaje = "No puedes pasar";
}
```
👉 Equivalente con ternario:
```JavaScript
let mensaje = edad >= 18 ? "Puedes pasar" : "No puedes pasar";
```
### Usos comunes
1. Asignaciones condicionales
Asignar un valor a una variable dependiendo de una condición.
```JavaScript
let edad = 16;
let acceso = edad >= 18 ? "Permitido" : "Denegado";
```
2. Retorno en funciones
Cuando una función solo necesita devolver un valor basado en una condición.
```JavaScript
function esPar(num) {
  return num % 2 === 0 ? "Par" : "Impar";
}
```
3. Valores por defecto
Cuando una función solo necesita devolver un valor basado en una condición.
```JavaScript
let nombre = "";
let usuario = nombre ? nombre : "Invitado";
```
4. Template literals
Un template literal es una forma de crear strings usando comillas invertidas (`) que permite insertar variables o lógica dentro del texto usando ${}
```JavaScript
let nombre = "Juan";
console.log(`Hola ${nombre}`);
```
👉 Con ternario:
```JavaScript
let edad = 20;
console.log(`Eres ${edad >= 18 ? "mayor" : "menor"} de edad`);
```

### Cuándo NO usarlo
- Múltiples condiciones (else if)
- Lógica compleja
- Código difícil de leer

Ejemplo poco recomendable:
```JavaScript
let resultado = condicion1 
    ? valor1 
    : condicion2 
        ? valor2 
        : condicion3 
            ? valor3 
            : valor4;

```
<hr>

![Operador Ternario](assets/Operador_Ternario.png)
<hr>
 

|  [⬅️Condicionales](Condicionales) | [Funciones➡️](Funciones) |
|------------------|---------------------------|