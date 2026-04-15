En este caso, `fetch` realiza una petición a una API y devuelve una promesa. Cuando la respuesta llega correctamente, el primer `.then` se encarga de convertirla a formato JSON mediante response.json(), que a su vez también devuelve otra promesa. Esto es importante porque muchas operaciones en `fetch` son encadenadas de promesas, no conversiones síncronas. 
Una vez que esa segunda promesa se resuelve, el siguiente `.then` recibe los datos ya procesados y permite trabajar con ellos, por ejemplo mostrándolos por consola. Si en cualquier punto del proceso ocurre un error, el método `.catch` lo captura y permite manejarlo adecuadamente.

async y await son una forma más moderna y legible de trabajar con código asíncrono en JavaScript. No sustituyen a las promesas, sino que se construyen sobre ellas para hacer que su uso resulte más claro y cercano a la escritura de código síncrono, evitando encadenar múltiples `.then()`.

Este estilo lineal puede ocultar un problema importante: si se usan varios await seguidos con operaciones independientes, se ejecutan en serie y no en paralelo, lo que puede degradar el rendimiento.

Cuando se define una función con la palabra clave `async`, se está indicando que esa función siempre devolverá una promesa. Esto significa que, independientemente de lo que retorne, JavaScript lo envolverá automáticamente en una promesa resuelta o rechazada.

<hr>

![Que es Async](assets/Async-Await/Async-await%20(1).png)
<hr>

Dentro de una función async, se puede utilizar la palabra clave await. Su propósito es pausar la ejecución de la función hasta que una promesa se resuelva o se rechace. De esta manera, el código puede escribirse de forma más lineal, como si las operaciones ocurrieran paso a paso, evitando la necesidad de encadenar múltiples `.then`.

Cuando await se aplica a una promesa, JavaScript espera a que esta finalice. Si la promesa se resuelve correctamente, devuelve su resultado y la ejecución continúa. Si la promesa se rechaza, se produce un error que puede ser capturado utilizando estructuras como try y catch.

Gracias a este enfoque, async/await permite escribir código asíncrono que resulta más fácil de leer, entender y mantener, ya que se asemeja al flujo natural de ejecución de un programa, sin perder las ventajas del manejo de promesas.
<hr>

![Que es Async](assets/Async-Await/Async-await%20(4).png)
<hr>

En este ejemplo:
Se espera (await) a que obtenerLenguajes() termine
El resultado se guarda en lenguajes
Si todo va bien, se ejecuta el console.log
Si algo falla, se captura en catch

```JavaScript
function obtenerLenguajes() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Python", "JavaScript", "Ruby"]);
    }, 2000);
  });
}

async function mostrarLenguajes() {
  try {
    const lenguajes = await obtenerLenguajes();
    console.log(lenguajes);
  } catch (error) {
    console.error(error);
  }
}

mostrarLenguajes();
```

<hr>

![Que es Async](assets/Async-Await/async_await.png)
<hr>
En el siguiente Ejemplo:
Se ejecutan una por una las funciones con await: obtenerUsuario(), obtenerPedidos(), obtenerMensajes()
En cada caso:
Se espera a que la promesa termine, se guarda el resultado en su variable (usuario, pedidos, mensajes) y se muestra en consola
El flujo es secuencial (no en paralelo), por eso cada await bloquea el siguiente
Si todo sale bien se imprimen los tres resultados en orden
Si ocurre un error en cualquiera se detiene la ejecución, se ejecuta catch y se muestra el error en consola.


```javaScript
function obtenerUsuario() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Usuario: Juan");
    }, 1000);
  });
}

function obtenerPedidos() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Pedidos: 3");
    }, 1500);
  });
}

function obtenerMensajes() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Mensajes: 5");
    }, 2000);
  });
}

async function mostrarInformacion() {
  try {
    const usuario = await obtenerUsuario();
    console.log(usuario);

    const pedidos = await obtenerPedidos();
    console.log(pedidos);

    const mensajes = await obtenerMensajes();
    console.log(mensajes);

  } catch (error) {
    console.error(error);
  }
}

mostrarInformacion();
```
En este caso las operaciones son secuenciales porque cada await bloquea el siguiente. Sin embargo, como las funciones no dependen entre sí, podrían ejecutarse en paralelo

Hasta ahora hemos visto cómo async/await permite escribir código asíncrono de forma secuencial, lo que facilita la lectura pero puede afectar al rendimiento cuando se encadenan varias operaciones independientes.

En esos casos, existe una forma más eficiente de ejecutar varias promesas al mismo tiempo sin esperar una por una. Para ello se utiliza `Promise.all`.

Este método permite lanzar varias promesas en paralelo y esperar a que todas terminen. El resultado final se devuelve como un array con los valores en el mismo orden en el que fueron definidas las promesas.

Esto es especialmente útil cuando las operaciones no dependen entre sí, ya que reduce el tiempo total de ejecución al tiempo de la promesa más lenta.
```javascript
function obtenerUsuario() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Usuario: Juan"), 1000);
  });
}

function obtenerPedidos() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Pedidos: 3"), 1500);
  });
}

function obtenerMensajes() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Mensajes: 5"), 2000);
  });
}

async function mostrarInformacion() {
  try {
    const [usuario, pedidos, mensajes] = await Promise.all([
      obtenerUsuario(),
      obtenerPedidos(),
      obtenerMensajes()
    ]);

    console.log(usuario);
    console.log(pedidos);
    console.log(mensajes);

  } catch (error) {
    console.error(error);
  }
}

mostrarInformacion();
```
El uso de try/catch en funciones async permite capturar errores producidos durante la ejecución de cualquier await dentro de su bloque. Sin embargo, es importante entender que su alcance es local.

Esto significa que solo se interceptan errores que ocurren dentro del propio bloque try. Si una promesa se ejecuta fuera de ese contexto, no será capturada automáticamente.

Este comportamiento es relevante porque permite decidir estratégicamente qué partes del código deben fallar de forma controlada y cuáles pueden gestionarse de manera independiente.

En aplicaciones reales, esto se usa para evitar que un único fallo detenga todo el flujo de ejecución cuando no es necesario.

```javaScript
function obtenerDatos() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject("Error en la API"), 1000);
  });
}

async function procesar() {
  try {
    const datos = await obtenerDatos();
    console.log(datos);
  } catch (error) {
    console.error("Se capturó el error:", error);
  }

  console.log("Esto sigue ejecutándose");
}

procesar();
```
<hr>

![Que es Async](assets/Async-Await/Async-await%20(3).png)
<hr>
Aunque async/await introduce una forma de escritura secuencial, no convierte JavaScript en un lenguaje bloqueante.

Cuando se ejecuta un await, la función async se suspende en ese punto, pero el hilo principal no se detiene. El control vuelve al event loop, lo que permite que el resto del programa siga ejecutándose normalmente.

Cuando la promesa se resuelve, la función se reanuda desde el punto donde se había pausado.
```javaScript
function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function demo() {
  console.log("Inicio");

  await esperar(2000);

  console.log("Después de 2 segundos");

  await esperar(1000);

  console.log("Fin");
}

demo();

console.log("Esto se ejecuta mientras tanto");
```
<hr>

![Async / Await](assets/async_await.png)
<hr>

En resumen, async y await permiten escribir código asíncrono basado en promesas de una forma más legible y secuencial, sin cambiar el modelo de ejecución de JavaScript.

async hace que una función devuelva siempre una promesa, y await permite esperar la resolución de una promesa dentro de esa función sin encadenar .then().

Lo importante es que simplifican el control del flujo asíncrono: convierten cadenas de promesas complejas en código lineal más fácil de leer, depurar y mantener, manteniendo el comportamiento no bloqueante basado en el event loop.


<hr>

![Que es Async](assets/Async-Await/Async-await%20(2).png)
<hr>


|  [⬅️ Promesas](Promesas) |  [Elementos del DOM ➡️](Elementos-del-DOM)|
|------------------|---------------------------|

