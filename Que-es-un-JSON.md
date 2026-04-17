**JSON (JavaScript Object Notation)** es un formato de texto utilizado para representar y transportar datos. Aunque su nombre proviene de JavaScript, es un estándar independiente y ampliamente utilizado por prácticamente todos los lenguajes de programación.

Características  
- Estructura basada en pares clave-valor
- Es texto plano (no es un objeto JavaScript)
- Fácil de leer y escribir
- Ligero y eficiente para intercambio de información

Reglas del formato JSON
- Las claves deben ir siempre entre comillas dobles
- Los valores permitidos son:
    -string
    -number
    -boolean
    -null
    -array
    -object
- No permite funciones ni métodos
- No permite comentarios

Usos principales
- Intercambio de datos en APIs web
- Archivos de configuración (.json)
- Almacenamiento estructurado ligero



JavaScript incluye el objeto global JSON para trabajar con este formato. 

*JSON.parse()*  
Convierte un texto JSON en un objeto de JavaScript.
```javaScript
const texto = '{"nombre": "JavaScript"}';
const objeto = JSON.parse(texto);
```
*JSON.stringify()*  
Convierte un objeto de JavaScript en texto JSON.
```javaScript
const obj = { nombre: "JavaScript" };
const texto = JSON.stringify(obj);
```
<hr>

![Json](assets/JSON.png)
<hr>
Cómo acceder a datos de un JSON

Una vez convertido en objeto, se accede igual que a cualquier objeto de JavaScript:
```javaScript
const data = JSON.parse('{"nombre":"JavaScript","anio":1995}');

console.log(data.nombre); // JavaScript
console.log(data.anio);   // 1995
```
<hr>

![Acceder a un Json](assets/Acceder_Json.png)
<hr>
📌 Acceso a estructuras complejas
const data = {
  autor: {
    nombre: "Brendan Eich"
  },
  tags: ["lenguaje", "web"]
};

console.log(data.autor.nombre); // Brendan Eich
console.log(data.tags[0]);      // lenguaje


<hr>

![Acceder a un Json](assets/Acceso_a_JSON.png)
<hr>

| [⬅️Elementos del DOM ](Elementos-del-DOM)|[Libreria Lodash ➡️](Libreria-Lodash)
|------------------|------------------|