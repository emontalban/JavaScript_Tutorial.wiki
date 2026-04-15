
En JavaScript, this es una palabra clave especial que hace referencia al objeto que está invocando la función en el momento de su ejecución. A diferencia de otros lenguajes de programación, su valor no es estático ni se define por dónde se escribe la función, sino que se determina dinámicamente según cómo se llama a la función en tiempo de ejecución.

La palabra clave this es fundamental para interactuar con los objetos y sus datos de diversas maneras:

**Acceso a miembros del objeto:**     
Se utiliza dentro de un método para representar o llamar al objeto que está ejecutando el método, permitiendo acceder a sus propiedades y otros métodos
```javaScript
let lenguaje = {
    nombre: "JavaScript",
    tipo: "Front-end",

    mostrarInfo: function() {
        console.log(this.nombre + " es un lenguaje de " + this.tipo);
    }
};

lenguaje.mostrarInfo();
// "JavaScript es un lenguaje de Front-end"
```
👉 this funciona porque la función está dentro del objeto y se llama como método

**En constructores y clases:**    
Cuando se crea una instancia con la palabra clave new, this se vincula automáticamente al nuevo objeto en construcción, permitiendo inicializar sus valores específicos.
```JavaScript
function Lenguaje(nombre, tipo) {
    this.nombre = nombre;
    this.tipo = tipo;
}

let js = new Lenguaje("JavaScript", "Web");
let python = new Lenguaje("Python", "Data Science");

console.log(js.nombre);     // "JavaScript"
console.log(python.tipo);   // "Data Science"
```
👉 new crea un objeto vacío y asigna ese objeto a this

**Manejo de eventos:**     
En los controladores de eventos del DOM, this suele referirse al elemento de la interfaz que disparó la acción.

```javascript

let boton = document.querySelector("button");

boton.addEventListener("click", function() {
    console.log(this); // el botón que has pulsado
});
```
👉 depende de function(), no de arrow function

```javaScript
///Si fuera arrow function:
() => {
    console.log(this);
}
//this NO sería el botón
```

**Configuración explícita del contexto:**    
Mediante los métodos call(), apply() y bind(), los desarrolladores pueden establecer manualmente a qué objeto debe apuntar this durante la ejecución de la funcion, independientemente de cómo se invoque la función.
```JavaScript
function mostrarLenguaje() {
    console.log("Lenguaje: " + this.nombre);
}

let js = { nombre: "JavaScript" };
let py = { nombre: "Python" };

mostrarLenguaje.call(js); // "Lenguaje: JavaScript"
mostrarLenguaje.call(py); // "Lenguaje: Python"
```
Su existencia es vital para garantizar la flexibilidad y la reutilización del código en el desarrollo orientado a objetos:

**Evita el acoplamiento fuerte:**    
Sin this, un método tendría que referenciar el nombre exacto de la variable que contiene al objeto (por ejemplo, persona1.nombre). Si el nombre de la variable cambiara, el método dejaría de funcionar. Al usar this.nombre, el código se vuelve independiente del nombre del identificador externo.
```JavaScript
let lenguaje = {
    nombre: "JavaScript",
    mostrar: function() {
        console.log(this.nombre);
    }
};
```
**Reutilización de funciones:**   
Permite que una misma función sea asignada como método a múltiples objetos diferentes. Al ejecutarse, this apuntará automáticamente al objeto que la invocó en ese momento, actuando sobre sus datos particulares.
```JavaScript
function mostrar() {
    console.log(this.nombre);
}

let js = { nombre: "JavaScript" };
let py = { nombre: "Python" };

js.mostrar = mostrar;
py.mostrar = mostrar;

js.mostrar(); // "JavaScript"
py.mostrar(); // "Python"
```
👉 this depende del objeto que llama la función, no de dónde está escrita

**Préstamo de funciones (Function borrowing):**  
Permite utilizar los métodos de un objeto en otro distinto sin tener que duplicar la lógica ni mantener copias en lugares separados.
```JavaScript
let persona1 = {
    nombre: "Juan",
    saludar: function() {
        console.log("Hola, soy " + this.nombre);
    }
};

let persona2 = {
    nombre: "Ana"
};

persona1.saludar.call(persona2);
// "Hola, soy Ana"
```
**Resolución de problemas en callbacks:**   
En situaciones asíncronas o callbacks, el valor de this puede cambiar y dejar de apuntar al objeto original.
```javaScript
let lenguaje = {
    nombre: "JavaScript",
    mostrar: function() {
        setTimeout(function() {
            console.log(this.nombre);
        }, 1000);
    }
};

lenguaje.mostrar(); // ❌ undefined
```
//Solución con función flecha
```JavaScript
    let lenguaje = {
    nombre: "JavaScript",
    mostrar: function() {
        setTimeout(() => {
            console.log(this.nombre);
        }, 1000);
    }
};

lenguaje.mostrar(); // "JavaScript"
```
Reglas generales de su comportamiento

- Contexto global:   
Fuera de cualquier función, this hace referencia al objeto global (window en el navegador).
    ```javascript
        console.log(this);
    ```
- Modo estricto:   
En funciones normales ejecutadas de forma simple, this es undefined para evitar modificaciones accidentales del objeto global, también evita que this apunte implícitamente a window.
    ```JavaScript
        "use strict";
    ```
    ```JavaScript
        function mostrar() {
            console.log(this);
        }

        mostrar(); // undefined
    ```
    👉 undefined es correcto  
- Funciones flecha:    
Son una excepción importante ya que no tienen su propio this; en su lugar, capturan el valor de this del contexto léxico circundante donde fueron definidas. En funciones flecha, this no depende del objeto, sino del contexto donde fue creada la función.
    ```JavaScript
    let lenguaje = {
        nombre: "JavaScript",
        mostrar: () => {
            console.log(this.nombre);
        }
    };

    lenguaje.mostrar(); // undefined
    ```

<hr>

![This](assets/this.png)
<hr>

| [⬅️Declaracion de Funcion Vs Expresion de Funcion](Declaracion-Vs-Expresion) | [Funciones de Arrays➡️](Funciones-de-Arrays)|
|------------------|---------------------------|
