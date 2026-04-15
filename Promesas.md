Una promesa (Promise) en JavaScript es un objeto que representa el resultado de una operación asíncrona, es decir, una tarea que no se completa de manera inmediata, sino que tarda un cierto tiempo en resolverse. Este tipo de operaciones son muy comunes en programación, por ejemplo cuando se realiza una petición a un servidor, se lee un archivo o simplemente se espera un tiempo determinado.  

Una promesa puede finalizar de dos maneras distintas. Por un lado, puede resolverse correctamente mediante la función `resolve`, lo que significa que la operación ha tenido éxito y devuelve un valor. Por otro lado, puede fallar mediante la función `reject`, indicando que ha ocurrido un error durante la ejecución.  

Mientras la operación no ha terminado a promesa se encuentra en un estado pendiente. Cuando finaliza se completa, pasa a estar resulta si todo a ido bien, o rechazada si ha ocurrido algun problema. Es importante enterder que una promesa solo puede cambiar de estado una vez; una vez que se resuelve o se rechaza el resultado es definitivo.  

Los 3 estados de Promesa:
1.- Pendiente (Pending): Estado inicial, la operacion aún no ha terminado.
2.- Cumplida (Fulfilled): La operacion se completo con exito.
3.- Rechazada (Rejected): La operacion falló.

Gracias a este mecanismo, las promesas permiten gestionar el código asíncrono de una forma más clara y organizada, evitando estructuras complejas y difíciles de mantener. En lugar de depender de múltiples funciones anidadas, se puede trabajar de forma más lineal, conectando acciones que ocurrirán cuando la operación termine, ya sea con éxito o con error.

Para crear una promesa manualmente, se usa el constructor new Promise, el cual recibe una función (llamada ejecutor) con dos argumentos: resolve y reject
- resolve: se llama cuando todo va bien, cuando ha tenido exito.
- reject: se llama cuando hay un problema, cuando ha habido un error.
    ```javaScript
    let miPromesa = new Promise((resolve, reject) => {
      // lógica asíncrona
    });
    ```
Una vez que se ha creado una promesa, es necesario definir qué se hará para que esta finalize. Para ello se utilizan  los metodos `.then` y `.catch`:
- El método `.then` se utiliza par indicar que debe ocurrir cuando la promesa finaliza con exito, es decir, cuando se ha llamado a `resolve`. 
- El método `.catch` se encarga de manejar los posibles errores. Se ejecuta únicamente cuando la promesa ha sido rechazada, es decir, cuando se ha llamado a `reject`. Su funcion es capturar el fallo y permitir que el programa reaccione adecuadamente.

```javaScript
let descargarArchivo = new Promise((resolve, reject) => {
  let exito = true; // cambia a false para probar error

  setTimeout(() => {
    if (exito) {
      resolve("Archivo descargado correctamente");
    } else {
      reject("Error al descargar el archivo");
    }
  }, 2000);
});

descargarArchivo
  .then(resultado => {
    console.log(resultado);
  })
  .catch(error => {
    console.error(error);
  });
```
Hasta ahora hemos visto un solo .then, pero en la práctica es muy común utilizar varios seguidos. Esto se conoce como encadenamiento de promesas, y permite dividir una operación en varios pasos.

Esto permite escribir el código de forma más ordenada, como una secuencia de pasos. Cada `then`recibe el resultado del anterior. Esto permite dividir el trabajo en pasos pequeños en lugar de hacerlo todo de golpe.

```JavaScript
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json()) // paso 1
        .then(data => data[0])             // paso 2
        .then(usuario => {
            console.log(usuario.name);       // paso 3
        })
        .catch(error => {
            console.error(error);
    });
```
Igual que podemos encadenar varios `.then`, también pueden producirse errores en cualquiera de esos pasos.
El método `.catch` se encarga de capturar cualquier error que ocurra en toda la cadena.

```javaScript
let miPromesa = new Promise((resolve, reject) => {
  resolve("Datos correctos");
});

miPromesa
  .then(resultado => {
    console.log(resultado);
    // simulamos un error en un paso intermedio
    throw new Error("Error en el proceso");
  })
  .then(() => {
    console.log("Este paso no se ejecuta");
  })
  .catch(error => {
    console.error("Se capturó el error:", error.message);
  });
```
Aunque la promesa inicial se resuelve correctamente, el error ocurre dentro de un `.then`.
Al producirse ese error, se interrumpe la ejecución normal y se pasa directamente al `.catch`.

<p align="center"> <img src="assets/Promesas/Promesa.png"></p>

Un caso muy común en el que se utilizan promesas es al trabajar con peticiones a servidores. Para ello, JavaScript proporciona la función `fetch`, que permite realizar solicitudes HTTP de forma sencilla.

`fetch` fetch devuelve una promesa, lo que significa que su comportamiento encaja perfectamente con el uso de `.then` y `.catch`.

Es importante tener en cuenta que `fetch` solo rechaza la promesa cuando ocurre un error de red. Si el servidor responde con un error (por ejemplo, 404 o 500), la promesa se resuelve igualmente, por lo que es necesario comprobarlo manualmente.

```javaScript
fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error('Error:', error);
  });
```
<hr>

![Esquema de fetch](assets/Promesas/fetch.png)
<hr>
Para trabajar con varias operaciones asíncrona al mismo tiempo se utiliza el método `Promise.all`, que permite agrupar múltiples promesas y tratarlas como una sola.

`Promise.all` recibe un array de promesas y devuelve una nueva promesa. Esta promesa se resuelve únicamente cuando todas las promesas del array se han resuelto correctamente. En ese caso, devuelve un array con los resultados de cada una, respetando el orden original. Sin embargo, si alguna de las promesas falla, `Promise.all` se rechaza inmediatamente, propagando el error correspondiente.

Resulta útil cuando se necesitan varios resultados antes de continuar con la ejecución, permitiendo que todas las operaciones se realicen en paralelo en lugar de esperar a que terminen una por una. Si una de las promesas falla, no se esperan las demás y se ejecuta directamente el `.catch`.

```JavaScript
const tarea1 = new Promise((resolve, reject) => {
  let completada = true;

  setTimeout(() => {
    if (completada) {
      resolve('Tarea 1 completada');
    } else {
      reject('Tarea 1 falló');
    }
  }, 1000);
});

const tarea2 = new Promise((resolve, reject) => {
  let completada = true;

  setTimeout(() => {
    if (completada) {
      resolve('Tarea 2 completada');
    } else {
      reject('Tarea 2 falló');
    }
  }, 1500);
});

const todasLasTareas = Promise.all([tarea1, tarea2]);

todasLasTareas
  .then(resultados => {
    resultados.forEach(tarea => {
      console.log(tarea);
    });
  })
  .catch(error => {
    console.error('Error:', error);
  });
  ```

<hr>

![Promesas](assets/Promesas/Promise.all.png)

<hr>

<br>


|  [⬅️ Progamacion Orientada a objetos](Progamacion-Orientada-a-objetos) |  [Async y Await ➡️](Async-Await)|
|------------------|---------------------------|