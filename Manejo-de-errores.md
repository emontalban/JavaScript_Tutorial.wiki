Gestionar errores en JavaScript no es tanto una cuestión de “evitar que algo falle”, sino de decidir qué ocurre cuando inevitablemente algo falla. El objetivo del ejemplo es precisamente ese: introducir la idea de que un programa no debería romperse de forma brusca ante un uso incorrecto, sino responder de manera controlada y comprensible.

En el escenario que se plantea, se construye una pequeña pieza de lógica que simula un sistema de componentes. Existe una función principal que actúa como “contenedor” o “ejecutor”, cuya responsabilidad es recibir otra función como argumento y ejecutarla. Esa función externa representa una unidad de comportamiento, algo que en un contexto real podría ser un widget de interfaz, una llamada a una API o cualquier bloque reutilizable de lógica.

Mientras todo se usa correctamente, el sistema funciona de forma natural: se le pasa una función válida, esta se ejecuta y devuelve un resultado que el programa puede mostrar sin problemas. No hay fricción, no hay incertidumbre. Es el estado ideal, donde el flujo de datos coincide con lo que el sistema espera.

El problema aparece cuando se rompe esa expectativa. En lugar de una función, se introduce un valor completamente distinto, como una cadena de texto. Desde la perspectiva del programa, esto es equivalente a intentar ejecutar algo que no tiene capacidad de ejecutarse. El sistema intenta tratar ese valor como si fuera una función, y al no serlo, se produce un fallo en tiempo de ejecución. En ese momento, JavaScript no “negocia” ni interpreta la intención: simplemente lanza un error y detiene el flujo normal.

Aquí es donde entra el concepto central del capítulo: el control del error no consiste en impedir que el usuario cometa el error, sino en capturarlo antes de que destruya la ejecución del programa. Para ello se introduce una estructura que actúa como una especie de “zona protegida”. Dentro de esa zona se coloca el código que podría fallar. El sistema intenta ejecutarlo con normalidad, pero si algo se desvía de lo esperado, en lugar de colapsar, transfiere el control a un bloque alternativo.

Ese bloque alternativo no evita el error, pero cambia su naturaleza. En lugar de una interrupción abrupta con mensajes crípticos, el programa ahora puede reaccionar: puede registrar lo ocurrido, puede informar de manera clara que algo no se ha ejecutado correctamente, y puede incluso seguir funcionando parcialmente sin detener todo el sistema. El error deja de ser un punto final y se convierte en un evento manejable dentro del flujo del programa.

La idea esencial que se transmite es que un sistema robusto no es aquel que nunca falla, sino aquel que sabe qué hacer cuando falla. Gestionar errores es, en última instancia, diseñar la forma en que el programa se comporta cuando la realidad no coincide con lo esperado.

y ahora un ejemplo para ilustrar lo que estamos explicando

Un ejemplo claro para ilustrar la idea es pensar en un sistema muy simple de renderizado de componentes en una página.

Imagina que tienes una función que actúa como “motor” del sistema. Su única responsabilidad es recibir otra función, ejecutarla y mostrar lo que devuelve en pantalla. Algo así como un pequeño sistema de widgets.

En condiciones normales, todo fluye sin fricción. Tú le pasas una función llamada widget, esa función devuelve un fragmento de interfaz (por ejemplo, un div con texto), y el sistema lo imprime. El resultado es visible y coherente.

Pero ahora introduce un fallo intencionado. En lugar de pasar una función, alguien pasa un dato cualquiera, por ejemplo un texto. El sistema, sin saberlo, intenta ejecutarlo como si fuera una función. Internamente ocurre algo equivalente a “intentar llamar a algo que no puede ser llamado”. En ese punto, el programa se detiene de forma abrupta y lanza un error en la consola. Desde la perspectiva del usuario, el comportamiento es simplemente que la página deja de funcionar correctamente o no muestra nada.

Ese es el punto donde aparece la necesidad de control.

La misma función “motor” puede envolverse en una estructura de protección. Antes de ejecutar lo que recibe, intenta realizar la operación dentro de un bloque seguro. Si todo es válido, el comportamiento es idéntico al anterior: la función se ejecuta y el resultado se muestra. Pero si lo que recibe no es una función, en lugar de romper todo el sistema, se activa una ruta alternativa. Esa ruta no ejecuta el código problemático, sino que captura el fallo y devuelve un mensaje controlado, por ejemplo algo como “ha ocurrido un error en el componente”.

La diferencia no está en evitar el fallo, sino en el comportamiento posterior. Sin ese mecanismo, el sistema colapsa en el momento exacto del error. Con él, el sistema sigue vivo, puede informar del problema y mantener el resto de la aplicación funcionando.

Ese contraste es lo esencial del concepto: un programa sin gestión de errores es frágil porque cualquier entrada inesperada lo detiene por completo. Un programa con gestión de errores no depende de que todo sea perfecto, sino de cómo responde cuando deja de serlo.

Ejemplo

Primero, el caso correcto (todo funciona como se espera):
```javascript
function siteComponent(func) {
  return func();
}

const widget = () => {
  return "<div>Hi there</div>";
};

console.log(siteComponent(widget));
```
En este caso, siteComponent recibe una función, la ejecuta y devuelve el string HTML. El flujo es limpio y no hay problemas.

Ahora el caso problemático (lo que rompe el programa):
```JavaScript
function siteComponent(func) {
  return func();
}

console.log(siteComponent("no soy una función"));
```
Aquí el sistema intenta ejecutar un string como si fuera una función. JavaScript lanza un error en tiempo de ejecución y el programa se detiene.

Finalmente, la versión con gestión de errores (try/catch):
```JavaScript
function siteComponent(func) {
  try {
    return func();
  } catch (e) {
    console.log("Ha ocurrido un error en siteComponent:", e.message);
    return "<div>Error cargando componente</div>";
  }
}

console.log(siteComponent("no soy una función"));
```
Qué cambia aquí de forma concreta:

- El error sigue ocurriendo internamente (porque el tipo sigue siendo incorrecto).
- Pero ya no rompe la ejecución global del programa.
- Se captura con catch.
- Se devuelve una salida controlada en lugar de colapsar todo.

Ese es el punto técnico del ejemplo: el código no deja de fallar, pero deja de fallar de forma destructiva.

Cuando das ese “paso más” en gestión de errores, lo que estás haciendo realmente es pasar de reaccionar a errores genéricos a definir tu propio sistema de errores con semántica de dominio. Es decir, en lugar de depender de mensajes ambiguos como “is not a function”, empiezas a expresar fallos con significado propio dentro de tu aplicación.

En JavaScript, esto se logra extendiendo la clase base de errores.

La base conceptual es esta:

*class CustomError extends Error*

Aunque no es una fórmula matemática, sí representa la relación estructural clave: tu error hereda de `Error`. Eso implica que mantiene todo su comportamiento interno (stack trace, mensaje, nombre), pero puedes añadirle identidad y lógica propia.

Qué significa realmente “extender Error”

Cuando creas una clase que extiende `Error`, estás construyendo un tipo de error especializado. No es solo un mensaje distinto, es un objeto con estructura definida.
```Javascript
class ComponentError extends Error {
  constructor(message) {
    super(message); // Llama al constructor de Error
    this.name = "ComponentError"; // Nombre personalizado
  }
}
```
Aquí ocurren varias cosas importantes:

- super(message) inicializa la parte interna del error (mensaje, stack).
- this.name redefine cómo se identifica el error.
- A partir de aquí, puedes añadir propiedades adicionales si lo necesitas (códigos, contexto, etc.).
- Qué cambia respecto a try/catch básico

Antes, con try/catch, capturabas cualquier error sin diferenciar su naturaleza:
```javascript
catch (e) {
  console.log("Error:", e.message);
}
```
El problema es que todos los errores son tratados igual.

Con un error personalizado, introduces tipado semántico:
```javascript
function siteComponent(func) {
  if (typeof func !== "function") {
    throw new ComponentError("El argumento debe ser una función");
  }

  return func();
}
```
Ahora no estás esperando a que JavaScript falle. Estás validando explícitamente y lanzando un error con intención.

Cómo se comporta en ejecución
```javaScript
try {
  siteComponent("no soy una función");
} catch (e) {
  if (e instanceof ComponentError) {
    console.log("Error controlado:", e.message);
  } else {
    console.log("Error desconocido:", e);
  }
}
```

Aquí está la diferencia clave:

- instanceof te permite distinguir tipos de error.
- Puedes manejar errores conocidos de forma específica.
- Puedes dejar pasar (o tratar distinto) los errores inesperados.
- Qué estás logrando realmente

Desde un punto de vista técnico, este patrón introduce tres mejoras claras:

1. Validación anticipada  
  No esperas al fallo interno de JavaScript.
2. Errores expresivos  
  El mensaje describe el problema en términos de tu sistema, no del motor JS.
3. Control granular  
  Puedes reaccionar de forma distinta según el tipo de error.

El código construye una pequeña historia completa de cómo se gestiona un error cuando trabajas con una API en JavaScript puro.

Empiezas definiendo ApiError, que es una clase propia que hereda de Error. Eso significa que no estás usando directamente los errores genéricos del lenguaje, sino que creas un tipo de error con identidad propia. Cuando más adelante lances un error, no será simplemente “algo ha fallado”, sino “ha fallado la API”, que es un concepto más específico dentro de tu aplicación. En el constructor guardas dos cosas: por un lado el mensaje principal que pasa a Error mediante super, y por otro un campo adicional msg que usas como etiqueta o nombre del error.

Después construyes la petición con XMLHttpRequest. Defines una llamada GET a una URL que está mal (/oops), lo cual no es un descuido, sino una forma intencionada de provocar un fallo. Aquí es donde entra la parte importante: cuando trabajas con APIs, el error no ocurre como en una función normal, sino que depende de la respuesta del servidor.

Cuando haces request.send(), JavaScript envía la petición y, cuando el servidor responde, ejecuta la función onload. Este detalle es clave: onload se ejecuta tanto si la respuesta es correcta como si es un error. Por eso necesitas comprobar manualmente el status.

Dentro de onload, primero verificas si el código de estado está entre 200 y 399. Si lo está, consideras que todo ha ido bien, conviertes la respuesta a JSON y la muestras. Aquí no hay gestión de errores porque el flujo es válido.

Pero si el status cae fuera de ese rango, decides que eso es un error. Y en lugar de dejar que el programa falle de forma genérica, haces algo más importante: lanzas un ApiError. En ese momento estás traduciendo un fallo externo (la API ha respondido mal) a un error interno con significado dentro de tu sistema. El mensaje que pasas incluye el código de estado, lo que añade contexto útil para entender qué ha ocurrido.

El resultado final es que tu código no depende de cómo falle la API, sino que define su propia forma de representar ese fallo. No estás evitando el error, estás dándole forma. Ese es el punto central: conviertes una respuesta incorrecta del servidor en un objeto de error controlado, con información clara y coherente para tu aplicación.
```html
<script>
  // Error personalizado
  class ApiError extends Error {
    constructor(msg = 'An api error occurred', ...params) {
      super(...params);
      this.msg = msg;
    }
  }

  // Crear petición
  var request = new XMLHttpRequest();

  // Endpoint válido (puedes cambiarlo a /oops para forzar error)
  request.open('GET', 'https://jsonplaceholder.typicode.com/posts', true);

  // Manejo de respuesta
  request.onload = function() {
    if (request.status >= 200 && request.status < 400) {
      // Caso correcto
      var data = JSON.parse(request.responseText);

      console.log("Datos recibidos:");
      console.log(data);

    } else {
      // Error controlado de API
      throw new ApiError(
        'ApiError',
        `An API error occurred with a status code of ${request.status}`
      );
    }
  };

  // Error de red (no hay respuesta del servidor)
  request.onerror = function() {
    throw new ApiError(
      'NetworkError',
      'A network error occurred while making the request'
    );
  };

  // Enviar petición
  request.send();
```



| [⬅️Debugger](Debugger) |  [ Modulos➡️](Modulos) |
|------------------|---------------------------|