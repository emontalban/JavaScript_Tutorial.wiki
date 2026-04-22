Es una expresion de JavaScript, introducida en las version moderna, que permite "desempacar" o extraer valores de arreglos y propiedades de objetos para asignarlos de manera directa a variables individuales. Es una tecnica que proporciona una sintaxis mas compacta, limpia y legible para manejar estructuras de datos complejas.
Esta caracteristica se utiliza principalmente para los siguientes propositos:
- Simplificar el código y evitar repeticiones. Permita adherirse al principio DRY(Don´t Repeat Yourself), eliminando la necesidad de escribir código repetitivo para acceder a multiples propiedades de un mismo objeto o indices de un arreglo.
```javascript
const numeros = [10, 20, 30];

// Sin desestructuración
const a = numeros[0];
const b = numeros[1];

// Con desestructuración
const [a2, b2] = numeros;
```
- Al desestructurar objetos puedes asignar una propiedad a una variable con el mismo nombre o usar alias para darle un nombre mas descriptivo o evitar conflictos.  
```javascript
const curso = {
  lenguaje: "JavaScript",
  nivel: "intermedio"
};

// Mismo nombre
const { lenguaje, nivel } = curso;

// Alias
const { lenguaje: lang } = curso;
```
- En el caso de los arreglos, permite saltar elementos en índices específicos utilizando comas como marcadores de posición, extrayendo únicamente lo que interesa.  
```javascript
const numeros = [10, 20, 30];

const [primero, , tercero] = numeros;

console.log(primero, tercero); // 10, 30
```
<hr>

![Desestructuracion de datos en JavaScript](assets/Desestructuracion/Desestructuracion_js.png)
<hr>

- Es sumamente util para definir valores predeterminados en caso de que la propiedad o el elemento que se intenta extraer sea `undefined`, evitando asi errores de ejecucion.

  ```javascript
  const curso = {
    lenguaje: "JavaScript",
    nivel: "intermedio"
  };

  const { lenguaje, nivel = "básico" } = curso;
  ```
- Se utiliza para pasar argumentos a funciones de forma más clara (parámetros de desestructuración), permitiendo que la función reciba un objeto o arreglo y extraiga directamente solo las propiedades que necesita.

  ```javaScript
  const lenguaje = {
    nombre: "JavaScript",
    fecha: 1995
  };

  function mostrar({ nombre, fecha }) {
      // desestructuración en los parámetros
    console.log(nombre, fecha);
  }

  mostrar(lenguaje);
  ```

- Permite intercambiar los valores de dos o más variables en una sola línea de código, sin necesidad de utilizar una variable temporal.

  En este caso no se utiliza la desestructuración para extraer valores, sino para reasignar valores a variables ya existentes.
  ```JavaScript
  let a = 1;
  let b = 2;

  [a, b] = [b, a];

  console.log(a, b); // 2, 1
  ```
- Mediante el operador rest (...), es posible extraer algunos valores específicos y agrupar el resto de los elementos del arreglo u objeto en una nueva variable.  
  ```Javascript
  const numeros = [1, 2, 3, 4];

  const [primero, ...resto] = numeros;
  // primero = 1
  // resto = [2, 3, 4]
  ```
  ```Javascript
  const lenguaje = {
    nombre: "JavaScript",
    fecha: 1995,
    creador: "Brendan Eich"
  };

  const { nombre, ...otrosDatos } = lenguaje;
  ```


- Facilita la extracción de datos de objetos o arreglos que se encuentran dentro de otros, permitiendo llegar a niveles profundos de anidamiento de forma sencilla.
  ```javaScript
  const lenguaje = {
    datos: {
      nombre: "JavaScript",
      fecha: 1995
    }
  };

  const { datos: { nombre } } = lenguaje;

  console.log(nombre); // JavaScript
  ```
<hr>

![Desestructuracion de datos en JavaScript](assets/Desestructuracion/Desestructuracion(1).png)
<hr>

- La desestructuración anidada asume que todas las propiedades existen; si alguna es `undefined` o `null`, se produce un error al intentar acceder a ella.
  ``` javaScript
  function mostrar({ nombre = "Desconocido", fecha } = {}) {
  console.log(nombre, fecha);
  }

  mostrar(); // Desconocido undefined
  ```

- También puede aplicarse dentro de estructuras iterativas como `for...of`, permitiendo extraer directamente las propiedades de cada elemento del arreglo. Esto elimina la necesidad de acceder manualmente a cada propiedad en cada iteración, haciendo el código más declarativo y legible.
  ```javaScript
  const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Luis", edad: 30 }
  ];

  for (const { nombre, edad } of usuarios) {
    console.log(nombre, edad);
  }
  ```
- En estructuras de datos más complejas, es posible combinar la desestructuración de objetos y arreglos en una sola expresión. Esto permite acceder a datos profundamente anidados de forma directa, sin necesidad de múltiples pasos intermedios.
  ```javaScript
  const datos = {
    usuario: ["Ana", 25]
  };

  const { usuario: [nombre, edad] } = datos;
  ```

- La desestructuración en objetos anidados asume que todas las propiedades intermedias existen; si alguna es undefined o null, se produce un error en tiempo de ejecución.
  ```javaScript
  const objeto = {};

  const { datos: { nombre } } = objeto;

  console.log(nombre); //TypeError: Cannot read properties of undefined


  // Solucion:
  const objeto = {};

  const { datos: { nombre } = {} } = objeto;

  console.log(nombre); // undefined ( NO error)
  ```
<hr>

![Desestructuracion de datos en JavaScript](assets/Desestructuracion/Desestructuracion(3).png)
<hr>
<br>

|  [  ⬅️ Funciones Flecha ](Funciones-flecha) | [Operadores de Extension ➡️ ](Operadores-de-Extension)|
|------------------|---------------------------|