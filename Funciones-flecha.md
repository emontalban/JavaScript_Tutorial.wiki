Las funciones flecha (arrow functions), introducidas en javaScript moderno, son una alternativa compacta a las expresiones de función tradicionales.  
Aunque son muy populares por su brevedad, tienen diferencias técnicas importantes respecto a las funciones normales.  
A diferencia de las funciones declarativas, las funciones flecha no tienen su propio `this`, `arguments`, `super` ni `new.target`, sino que los heredan del contexto donde se definen.

```javaScript
(parámetros) => expresión
// o bien
(parámetros) => {
  instrucciones
}
```
- Las funciones flecha permiten reducir la cantidad de código necesario para definir funciones, especialmente en el caso de funciones simples o de una sola línea.
    ```javaScript
      // función normal
        function suma(a, b) {
          return a + b;
        }

        // función flecha (menos código)
        const sumaFlecha = (a, b) => a + b;
    ```
- Cuando se quiere devolver un objeto literal en una función flecha, es necesario envolverlo entre paréntesis. Si no se usan los paréntesis, JavaScript interpreta las llaves como un bloque de código y no como un objeto.

    ```javaScript
    const crearLenguaje = () => ({ nombre: "JavaScript" });

    console.log(crearLenguaje()); 
    // { nombre: "JavaScript" }
    ```
- Si el cuerpo de la función no está delimitado por llaves {}, el valor de la expresión se devuelve automáticamente.
    ```javaScript
      const multiplicar = (a, b) => a * b;

      console.log(multiplicar(2, 3)); // 6
     ```
- En cambio si el cuerpo tiene varias lineas hay que usar llaves y la palabra clave return.

    ```javaScript
        const multiplicar = (a, b) => {
          const resultado = a * b;
          return resultado;
        };
    ```
    <hr>

    ![Funciones Flecha](assets/Funciones-Flecha/arrow-function%20(1).png)
    <hr>
- Una de las características más relevantes de las funciones flecha es que no definen su propio valor de this.
En su lugar, capturan el valor de this del contexto léxico en el que fueron definidas. Este comportamiento se conoce como enlace léxico de this.  

    ```javaScript
        const curso = {
          lenguaje: "Python",
          mostrarLenguaje: () => {
            return `Estoy aprendiendo ${this.lenguaje}`;
          }
        };
        console.log(curso.mostrarLenguaje());

        //Resultado
        // "Estoy aprendiendo undefined"
    ```

     Aqui this no apunta al objeto, la funcion flecha no tiene su propio this, usa el this del entorno global.  
      Solucion:

    ```javaScript
        const curso = {
          lenguaje: "Java",
          mostrar: function() {
            const interna = () => {
              return `Lenguaje: ${this.lenguaje}`;
            };
            return interna();
          }
        };

      console.log(curso.mostrar());

      //Resultado 
        // Lenguaje : Java
    ```
    Aqui funciona bien porque hereda el this del método externo

    <hr>

    ![Funciones Flecha](assets/Funciones-Flecha/arrow-function%20(3).png)

    <hr>
 - Las funciones flecha pueden recibir parámetros como cualquier función, pero no disponen del objeto especial `arguments`.  Para obtener todos los argumentos pasados, se utiliza el operador rest (...). 
    ```JavaScript
        const mostrarArgumentosFlecha = () => {
        console.log(arguments);
        };

        mostrarArgumentosFlecha(1, 2, 3);
        //  Error: arguments is not defined
    ```
    Para solucionarlos usamos el operador rest
    ```JavaScript
    const mostrarArgumentosFlecha = (...args) => {
        console.log(args);
        };

        mostrarArgumentosFlecha(1, 2, 3);
        // Resultado: [1, 2, 3]
    ```

 - No pueden usarse como constructores, es decir, no pueden ser invocadas con la palabra clave `new`. Esto se debe a que no tienen la propiedad `prototype`.
<hr>

![Funciones de flecha](assets/Funciones-Flecha/arrow-function%20(4).png) 
<hr>
La sintaxis se basa en eliminar la palabra clave function y añadir una flecha => antes de las llaves.  

Sin parametros deben usar parentesis vacios.
```javaScript
const saludar = () => "Hola";
```
Con un solo parametro los parentesis son opcionales.
```javaScript
const cuadrado = x => x * x;
```
Varios parametros los parentesis son obligatorios.
```javaScript
const suma = (a, b) => a + b;
```
<hr>

![Funciones de flecha](assets/Funciones-Flecha/arrow-function%20(2).png) 
<hr>
<b>

| ⬅️ [Variables](Variables) | [ Desestructuracion de variables➡️](Desestructuracion-de-variables) |
|------------------|---------------------------|
