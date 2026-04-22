Los operadores de propagacion son dos `Spread` y `Rest`  
**SPREAD**  
El operador de propagación (spread) usa `...` lo que permite expandir elementos como array y objetos en lugares donde se esperan multiples elementos.
Antes de su introducción,se usaban métodos más imperativos y menos legibles
- En funciones: Se utilizaba Function.prototype.apply() para pasar los elementos de un array como argumentos
- En arrays: Para combinar o copiar se usaban métodos como .concat(), .slice(), .push() o .splice()
- En objetos: Se utilizaba predominantemente Object.assign() para copiar o fusionar propiedades.
- En constructores: Usar new con un array de parámetros era complicado y requería aplicaciones parciales indirectas 
La sintaxis son simplemente tres puntos seguidos del nombre de la variable: `...myVariable`.  
Sus usos mas comunes son:
- Permite crear copias superficiales de arrays y objetos de forma sencilla.
  ```javascript

  const numeros = [1, 2, 3];
  const copia = [...numeros];

  console.log(copia); // [1, 2, 3]
  ```
  ```javascript
  const language = { name: "JavaScript" };
  const copialanguage = { ...language };
  ```
- Es importante notar que solo copia el primer nivel de profundidad; los objetos anidados siguen compartiendo la misma referencia en memoria
  ```javascript
  const language = {
    name: "JavaScript",
    details: {
      type: "interpreted",
      typed: "dynamic"
    }
  };
  const copy = { ...language };

  // Modify the copy
  copy.details.type = "compiled";

  console.log(language.details.type); //  "compiled"
  ```
tambien cambia el original. Para evitarlo, es necesario aplicar `spread` también en los niveles anidados.
  ```javascript
  const language = {
    name: "JavaScript",
    details: {
      type: "interpreted",
      typed: "dynamic"
    }
  };
  const copia = {...language, details: { ...language.details }};

  copia.details.type = "compiled";

  console.log(language.details.type); //  "interpreted"
  console.log(copia.details.type); //  "compiled"

  ```
- Permite unir arrays o fusionar objetos, creando nuevas estructuras sin modificar las originales.
  ```JavaScript
  // Arrays
  const arr1 = [1, 2];
  const arr2 = [3, 4];

  const nuevo = [...arr1, ...arr2];
  // [1, 2, 3, 4]

  //Objetos
  const user = { name: "John" };
  const status = { online: true };

  const combinado = { ...user, ...status };
  // { name: "John", online: true }
  ```
- Cuando se combinan objetos mediante spread, si existen propiedades con el mismo nombre, el valor del último objeto expandido sobrescribe al anterior. Este comportamiento es relevante en fusiones de configuración o estado.
  ```javaScript
  const a = { x: 1, y: 2 };
  const b = { y: 99 };

  const resultado = { ...a, ...b };
  // { x: 1, y: 99 }
  ```
- Permite añadir elementos a un array sin modificar el original, creando uno nuevo. 
```JavaScript
const numeros = [2, 3];

const nuevo = [1, ...numeros, 4];
// [1, 2, 3, 4]
```
- Permite pasar los elementos de un array como argumentos individuales a una función.
```javascript
// funcion nativa
const numeros = [5, 10, 2];

Math.max(...numeros); // 10

//Ejemplo con función propia
function suma(a, b, c) {
  return a + b + c;
}

const valores = [1, 2, 3];

suma(...valores); // 6
```
- Se usa para pasar props o actualizar estado de forma inmutable.
```JavaScript
const user = { name: "John", age: 25 };

// actualización inmutable (no se modifica el objeto original)
const updatedUser = { ...user, age: 26 };

console.log(user);        // { name: "John", age: 25 }
console.log(updatedUser); // { name: "John", age: 26 }
```
- El operador spread tiene ciertas limitaciones en función del tipo de dato sobre el que se aplica.
```javaScript

const obj = { a: 1 };

// Esto da error porque un objeto NO es iterable
const copia = [...obj];
console.log(copia) // TypeError: obj is not iterable
```
```javaScript

// Spread en objetos (copia propiedades)
const obj = { a: 1 };

const copia = { ...obj };
console.log(copia) // { a: 1 }
```
- En algunos casos, el spread también puede aplicarse a strings, ya que son iterables.
```JavaScript
const texto = "hola";
const letras = [...texto];
// ["h", "o", "l", "a"]
```

<p align="center" ><img src="assets/Operadores-de-propagacion/spread.png"></p>

**REST**  
El operador `rest` (...) se utiliza para agrupar múltiples valores en una única estructura, normalmente un array u objeto. Su función principal es la inversa conceptual de `spread`: mientras `spread` “expande”, `rest` “recoge”.  
Se usa en contextos donde no se conoce de antemano cuántos elementos van a llegar o cuando se quiere trabajar con un conjunto variable de datos de forma limpia.
- Un uso típico es en funciones con número variable de argumentos. En lugar de definir parámetros fijos, `rest` permite capturar todos los argumentos adicionales en un solo array.
```JavaScript
function sumar(...numeros) {
  let total = 0;
  for (let n of numeros) {
    total += n;
  }
  return total;
}

sumar(2, 4, 6); // 12
sumar(1, 2, 3, 4, 5); // 15
```
- Tambien se usa en la desestructuración de arrays, cuando se quiere separar algunos elementos y agrupar el resto.
```JavaScript
const [primero, segundo, ...resto] = [10, 20, 30, 40, 50];

console.log(primero); // 10
console.log(segundo); // 20
console.log(resto);   // [30, 40, 50]
```
- Se usa en objetos para agrupar propiedades restantes tras una desestructuración
```JavaScript
const lenguaje = {
  nombre: "JavaScript",
  creadoEn: 1995,
  creador: "Brendan Eich",
   "extension": ".js"
};

const { nombre, ...datosExtra } = lenguaje;

console.log(nombre);      // JavaScript
console.log(datosExtra);  // { creadoEn: 1995, creador: 'Brendan Eich', extension: '.js' }
```



<p align="center" ><img src="assets/Operadores-de-propagacion/Rest.png"></p>

**Diferencias entre Spread y Rest**   
El *Spread* expande (saca los elementos de una caja), mientras que el Rest agrupa (los junta todos dentro de una caja, usualmente en los parámetros de una función o en desestructuracion)


**REST**
```javascript

const { a, ...resto } = { a: 1, b: 2, c: 3 };
// resto = { b: 2, c: 3 }

// recoge lo que sobra
```
**SPREAD** 
```javascript

const obj = { a: 1, b: 2 };

const copia = { ...obj };
// copia = { a: 1, b: 2 }

//expande/copía el objeto
```

<p align="center" ><img src="assets/Operadores-de-propagacion/rest_vs_spread.png"></p>

<br>



|  [⬅️ Desestructuración de variables](Desestructuracion-de-Variables) | [Progamacion Orientada a objetos ➡️ ](Progamacion-Orientada-a-objetos)|
|------------------|---------------------------|