La Programación Orientada a Objetos (POO) es un estilo de programación que organiza el código en estructuras llamadas objetos, las cuales agrupan datos (propiedades) y comportamientos (métodos) de una forma similar a los elementos de la vida real. Este enfoque permite crear código más organizado, reutilizable y fácil de mantener.

JavaScript no es un lenguaje de clases clásico; su modelo de objetos está basado en prototipos. Las clases introducidas en ES6 son una abstracción sintáctica sobre ese sistema prototipal.

Para definir una clase en JavaScript se utiliza la palabra reservada `class` seguida del nombre de la clase, por convencion la primera letra del nombre va en mayusculas.   
Su construcción se basa en los siguientes componentes:

- Declaración y cuerpo: El contenido de la clase se define entre llaves {}. 
    ```javaScript
    //Puede hacerse mediante una declaración de clase
    class Persona {}
    //o una expresión de clase 
    const Persona = class {}
    ``` 
- Constructor: Es un método especial llamado constructor que se utiliza para crear e inicializar el estado del objeto. Se ejecuta automáticamente cuando se crea una nueva instancia de la clase y solo puede existir uno por clase.
    ```javaScript
    class Persona {
       constructor(nombre, edad) {
          this.nombre = nombre;
          this.edad = edad;
        }
    }
    ``` 
- Propiedades: Son variables que guardan información sobre el estado del objeto, como el nombre, la edad o cualquier otro dato relevante.
    ```javaScript
    this.nombre = nombre;
    this.edad = edad;
    ```

- Métodos: Son funciones definidas dentro de la clase que representan las acciones que el objeto puede realizar.
    ```javaScript
      class Persona {
        hablar() {
          return "Hola!";
        }
      }
    ```
Cuando se crea una clase, esta no representa todavía un objeto real, sino una definición o plantilla.
Para convertir esa plantilla en un objeto real se utiliza el operador new. Este proceso se llama instanciación.
Cada vez que usamos new, JavaScript crea un objeto independiente en memoria basado en la clase.

Cada objeto creado con `new` es independiente.
Esto significa que dos objetos de la misma clase pueden tener valores distintos en sus propiedades, pero comparten la misma estructura de métodos.


Ejemplo de una clase y sus metodos
```javaScript
class Developer {
  constructor(nombre, lenguaje) {
    this.nombre = nombre;
    this.lenguaje = lenguaje;
  }

  programar() {
    return `${this.nombre} está programando en ${this.lenguaje}`;
  }
}

const dev1 = new Developer("Yoshi", "JavaScript");
console.log(dev1.programar());
```

En este ejemplo, la clase Developer tiene propiedades (nombre y lenguaje) y un método (programar), lo que permite representar un desarrollador y sus acciones dentro del código.  
<hr>

![Progamacion Orientada a Objetos](assets/POO/Clase-en-js.png)
<hr>
#### Métodos estáticos
Son funciones que pertenecen a la propia clase no a sus instancias.  
Se declaran dentro de una clase utilizando la palabra clave `static`.Para utilizarlos, no es necesario crear un objeto con new, sino que se invocan directamente sobre la clase.

Caracteristicas principales:
- No pueden acceder a las propiedades o metodos de instancia, ya que no tiene objeto asociado.
- Dentro de un metodo estatico, `this` hace referencia a la propia clase, lo que permite acceder a otros métodos estáticos o propiedades estáticas.
- No están disponibles en los objetos creado a partir de la clase.

¿Para qué se utilizan?
Se emplean cuando la funcionalidad pertenece a la clase en general y no a un objeto concreto. Algunos usos comunes son:

- **Funciones utilitarias** (cálculos, formateo, etc.): sirven para realizar operaciones generales. Suelen recibir datos u objetos como parámetros y devolver un resultado (por ejemplo, true o false), sin depender de una instancia concreta.
- **Métodos de fábrica**: crean objetos ya configurados, evitando repetir siempre lo mismo al usar new.
- **Comparación entre objetos**: permiten comparar dos instancias (por ejemplo, dos lenguajes) y determinar alguna diferencia, como cuál es más antiguo. No pertenecen a un objeto concreto porque trabajan con varios.
- **Gestión de configuración o datos compartidos**: se utilizan para manejar información común a toda la clase, como configuraciones globales o valores compartidos.

```javaScript
class Lenguaje {
  constructor({nombre, creadoEn, tipado}) {
    this.nombre = nombre;
    this.creadoEn = creadoEn;
    this.tipado = tipado; // "dinamico" o "estatico"
  }

  // Método estático para comparar antigüedad
  static compararPorAntiguedad(l1, l2) {
    return l1.anio - l2.anio;
  }

  // Método de fábrica
  static crearJavaScript() {
    return new Lenguaje({nombre:"JavaScript", anio: 1995, tipado: "dinamico"});
  }

  // Método utilitario
  static esTipadoDinamico(lenguaje) {
    return lenguaje.tipado === "dinamico";
  }
}

// Crear instancias
const js = Lenguaje.crearJavaScript();
const java = new Lenguaje({nombre: "Java", creadoEn: 1995, tipado:"estatico"});
const python = new Lenguaje({nombre:"Python",creadoEn: 1991, tipado:"dinamico"});

// Uso de métodos estáticos
console.log(Lenguaje.compararPorAntiguedad(python, js)); // -4
console.log(Lenguaje.esTipadoDinamico(java));// false
console.log(js) // Lenguaje { nombre: 'JavaScript', anio: 1995, tipado: 'dinamico' }

// Esto falla porque los métodos estáticos no forman parte del objeto, sino de la clase.
// js.compararPorAntiguedad(js, python);
//
```

En resumen, los métodos estáticos se usan cuando la operación no depende de un objeto específico, sino de la clase en general.
<hr>

![Diferencia entre las clase y sus metodos y los metodos del objeto](assets/POO/metodo-de-clase.png)

<hr>

Los argumentos por defecto en JavaScript permiten asignar un valor inicial a un parámetro en caso de que no se le pase ningún valor al llamar a la función o clase. Esto evita errores como `undefined` y hace el código más robusto.  
Se definen directamente en los parámetros usando el operador `=`.

```JavaScript
class Usuario{
  constructor(nombre, rol = "usuario"){
    this.nombre = nombre;
    this.rol = rol;
  }
  saludar() {
   return `Hola ${this.nombre}, tu rol es ${this.rol}`;
  }
}

const user1 = new Usuario("Mario");
const user2 = new Usuario("Luigi", "administrador")
console.log(user1.saludar()); // Hola Mario, tu rol es usuario
console.log(user2.saludar()); // Hola Luigi, tu rol es administrador
```
<hr>

![Argumentos por defecto](assets/POO/argumento_defecto.png)
<hr>
<br>


|  [⬅️ Operadores de Extension](Operadores-de-Extension) |  [Promesas ➡️](Promesas)|
|------------------|---------------------------|