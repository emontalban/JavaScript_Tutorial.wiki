# Funciones de String

JavaScript tiene muchas funciones (llamadas métodos) para manipular cadenas de texto. Depende de lo que necesites hacer en ese momento.


1.  Para  buscar contenido o verificar contenido **`.includes()`**

    Esta función dice si una cadena de texto contiene otra especifica dentro de ella. Devuelve un valor booleano (true o false) dependiendo si la contiene o no. Es Fundamental par validaciones rápidas.



    - Sintaxis: `texto.includes(termino_a_buscar)`

   

    ```javascript
    let saludo = "Hola, bienvenido al curso de JavaScript";

    console.log(saludo.includes("JavaScript")); // Resultado: true
    console.log(saludo.includes("Python"));     // Resultado: false
    ```
2.  Para modificar o Limpiar: **`.replace()`**

    Esta función  te permite buscar una parte del texto y reemplazarla por otra nueva. Por defecto, solo reemplaza la primera coincidencia que encuentra.



   - Sintaxis: `texto.replace(lo_que_busco, el_reemplazo)` 



    ```javascript
    let textoOriginal = "Estoy aprendiendo Java. Java es muy complicado.";

    let textoNuevo = textoOriginal.replace("Java", "JavaScript");

    console.log(textoNuevo);
    // Resultado: "Estoy aprendiendo JavaScript. Java es muy complicado."
    // Nota: Solo reemplazó el primer "Java".
    ```
3.  Para Extraer una Parte: **`.slice()`**

    Esta función  te permite  extraer un  porción de una cadena de texto y devolverla como una nueva cadena, _sin modificar la original_. Tú indicas dónde empieza la extracción y (opcionalmente) dónde termina.

    * **Indice inicio**: La posición del primer carácter a incluir (empezando en 0).
    *   **Indice fin opcional**: La posición _antes_ de donde termina la extracción. El carácter en este índice NO se incluye.

      

        - Sintaxis: `texto.slice(indice_inicio, indice_fin_opcional)`

        *   En JavaScript se puede contar los indices de dos formas:<br>

            1.  **Indices Positivos** (De izquierda a derecha): Empiezan en `0` para el primer carácter, `1` para el segundo, etc.



                ```javascript

                let frase = "JavaScript es un lenguaje de programacion.";
                // Índices:   0123456789...

                // Ejemplo 1: Extraer desde el índice 0 hasta *antes* del 10
                let palabra1 = frase.slice(0, 10);
                console.log(palabra1); // Resultado: "JavaScript"

                // Ejemplo 2: Extraer desde el índice 14 hasta el final
                let palabra2 = frase.slice(14);
                console.log(palabra2); // Resultado: "un lenguaje de programacion."
                ```
            2.  **Indices Negativos** (De derecha a izquierda): Empiezan en `-1` para el _último_ carácter, `-2` para el penúltimo, `-3` para el antepenúltimo, y así sucesivamente.\
                <br>

                ```javascript
                let frase = "JavaScript es un lenguaje de programacion.";
                // Índices:   0123456789...

                // Ejemplo 1: Extraer desde el índice -25 hasta el -17
                let palabra1 = frase.slice(-25 ,-17);
                console.log(palabra1); // Resultado: "lenguaje"

                // Ejemplo 2: Extraer desde el índice -13 hasta el final
                let palabra2 = frase.slice(-13);
                console.log(palabra2); // Resultado: "programacion."
                ```

<hr>

![Funciones de String](assets/Funciones_String.png)
<hr>

4. Para convertir valores a número **Number()**  
    Esta función convierte un valor a tipo numérico. Si no se puede convertir correctamente, devuelve NaN. Es útil cuando trabajas con datos que vienen como texto pero necesitas operar con ellos.
    - Sintaxis:`Number(valor)`
    ```JavaScript
            let textoNumero = "123";

        console.log(Number(textoNumero)); // Resultado: 123
        console.log(Number("123.45"));    // Resultado: 123.45
        console.log(Number("abc"));       // Resultado: NaN
    ```
5. Para convertir a entero `parseInt()`  
    Esta función convierte una cadena a un número entero. Ignora los decimales y se detiene cuando encuentra un carácter no válido.
    - Sintaxis: `parseInt(valor)`  
    ```javaScript
    let numero = "123.45";

    console.log(parseInt(numero));   // Resultado: 123
    console.log(parseInt("50px"));   // Resultado: 50
    console.log(parseInt("abc"));    // Resultado: NaN
    ```
6. Para convertir a decimal `parseFloat()`

    Convierte una cadena a número decimal (float). A diferencia de parseInt(), conserva los decimales.

    - Sintaxis: `parseFloat(valor)`
    ```JavaScript
    let numero = "123.45";

    console.log(parseFloat(numero)); // Resultado: 123.45
    console.log(parseFloat("50.5px"));// Resultado: 50.5
    console.log(parseFloat("abc"));  // Resultado: NaN
    ```
7. Para obtener la longitud de un `string .length`

    Esta propiedad devuelve el número de caracteres que tiene una cadena.

    - Sintaxis: texto.length
    ```JavaScript
        let saludo = "Hola";

        console.log(saludo.length); // Resultado: 4
    ```
8. Para obtener un carácter específico `.charAt(posición)`

    Devuelve el carácter que está en una posición concreta del string (empieza en 0).

    - Sintaxis: texto.charAt(posición)
    ```JavaScript
    let palabra = "JavaScript";

    console.log(palabra.charAt(0)); // Resultado: J
    console.log(palabra.charAt(4)); // Resultado: S
    ```
9. Para unir cadenas de texto `.concat(otroString)`

    Une dos o más strings y devuelve uno nuevo.

    - Sintaxis: texto.concat(otroString)
    ```JavaScript
    let saludo = "Hola";
    let nombre = "Juan";

    console.log(saludo.concat(" ", nombre)); // Resultado: Hola Juan
    ```
10. Para verificar el inicio o final de un string `.startsWith()` y `.endsWith()`

    Permiten comprobar si una cadena empieza o termina con un texto específico.

    - Sintaxis: `texto.startsWith(substring)`, `texto.endsWith(substring)`
    ```JavaScript
    let frase = "JavaScript es genial";

    console.log(frase.startsWith("JavaScript")); // Resultado: true
    console.log(frase.endsWith("genial"));       // Resultado: true
    console.log(frase.endsWith("Java"));         // Resultado: false
    ```
11. Para repetir un string `.repeat(n)`

    Repite una cadena el número de veces indicado.

    - Sintaxis: `texto.repeat(n)`
    ```JavaScript
    let palabra = "Hola ";

    console.log(palabra.repeat(3)); // Resultado: Hola Hola Hola 
    ```
12. Para buscar patrones con expresiones regulares `.match(regex)`

    Busca coincidencias en un string usando una expresión regular y devuelve un array con los resultados o null si no encuentra nada.

    - Sintaxis: `texto.match(regex)`
    ```JavaScript
    let texto = "Tengo 2 perros y 3 gatos";

    console.log(texto.match(/\d+/g)); // Resultado: ["2", "3"]
    console.log(texto.match(/perros/)); // Resultado: ["perros"]
    console.log(texto.match(/aves/));   // Resultado: null
    ```
<hr>

![Funciones de String](assets/Funciones_String(1).png)
<hr>

| [⬅️Tipos de datos](Tipos_de_datos) | [Operaciones con numeros➡️](Operaciones_con_numeros)|
|------------------|---------------------------|