En JavaScript existen dos formas principales de crear funciones:

- Function Declaration (Declaración de función)
- Function Expression (Expresión de función)

Ambas crean funciones, pero se comportan de forma diferente en memoria y en ejecución.

1. **Declaración de función**

    - Una declaración de función es la forma más directa de crear una función usando la palabra clave function.  
        La Declaracion de funcion se usa:
        - Cuando quieres funciones reutilizables
        - Cuando el orden del código no es crítico
        - Código más tradicional

        Sus Características son:
        - Siempre tienen nombre
        - Son accesibles antes de su definición (hoisting)
        - Son más fáciles de leer en código largo

    - Sintaxis
    ```JavaScript
    function nombreFuncion(parametros) {
        // código a ejecutar
    }
    ```
    Ejemplo
    ```JavaScript
    saludar("JavaScript");

    function saludar(lenguaje) {
        console.log("Hola, estamos aprendiendo " + lenguaje);
    }
    ```
    - Concepto: hoisting

        El hoisting es un comportamiento de JavaScript donde las declaraciones se “mueven” internamente a la parte superior del código antes de ejecutarlo.

    👉  En el caso de las funciones declaradas:

        JavaScript las registra antes de ejecutar el código
        Por eso se pueden llamar antes de su definición
        Ejemplo de hoisting 

        ```JavaScript
        saludar("JavaScript");

        function saludar(lenguaje) {
            console.log("Hola " + lenguaje);
        }
        ```

        👉 Esto funciona porque la función ya existe en memoria antes de ejecutarse


2. **Expresión de función** 

    - Una expresión de función consiste en guardar una función dentro de una variable.  
    Las Expresiones de funcion se usan:
        - Cuando quieres control del flujo
        - En programación moderna (callbacks, eventos)
        - Cuando necesitas evitar hoisting

        Sus Características son:
        - Se almacenan en variables
        - Pueden ser anónimas (sin nombre)
        - No se pueden usar antes de su creación
        - Más flexibles en estructuras modernas

    Sintaxis
    ```javascript
    const nombreFuncion = function(parametros) {
        // código
    };
    ```
    Ejemplo
    ```javaScript
    const saludar = function(lenguaje) {
        console.log("Hola, estamos aprendiendo " + lenguaje);
    };

    saludar("Python");
    ```
    - Concepto: variable  
        Aquí aparece una variable, que es un espacio donde se almacena un valor.
        En este caso:
        - La variable `saludar` contiene una función

    - Hoisting en expresiones de función

        A diferencia de las declaraciones:

        NO se puede usar antes de definirla

        Ejemplo:
        ```JavaScript
        saludar("C++"); // ERROR

        const saludar = function(lenguaje) {
            console.log("Hola " + lenguaje);
        };
        ```
    - Concepto: *ReferenceError*

        Un *ReferenceError* es un error que ocurre cuando intentas usar algo que aún no existe en ese momento del programa.



## Diferencias principales

| Característica | Declaración de función | Expresión de función |
| -------------- | ---------------------- | -------------------- |
| Sintaxis       | function nombre() {}   | const x = function() |
| Hoisting       | Sí                     | No                   |
| Nombre         | Obligatorio            | Opcional             |
| Uso antes      | Sí                     | No                   |


<hr>

![Declaracion Funcion VS Expresion Funcion](assets/Declaracions_VS_Expresiones.png)

<hr>

| [⬅️Funciones](Funciones) | [This➡️](This)|
|------------------|---------------------------|
