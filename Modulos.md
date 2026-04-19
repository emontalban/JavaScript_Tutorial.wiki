A medida que una aplicación JavaScript crece en complejidad, mantener todo el código en un único archivo deja de ser viable. La modularización surge como una solución estructural que permite dividir el código en partes independientes, reutilizables y mantenibles. Este enfoque no solo mejora la organización del proyecto, sino que también facilita la escalabilidad y el trabajo en equipo.

En JavaScript moderno (ES6 en adelante), el sistema de módulos está integrado en el propio lenguaje. Esto significa que no depende de frameworks como React, Vue o Angular, aunque estos lo utilicen ampliamente. Comprender este sistema a nivel nativo es clave para desarrollar aplicaciones modernas sin depender de abstracciones externas.

El principio fundamental de los módulos se basa en dos operaciones: exportar e importar. Un módulo puede exponer variables, funciones o clases mediante la palabra clave export. Esto indica explícitamente qué partes del código están disponibles para otros archivos. Por defecto, todo lo que se define dentro de un archivo es privado, por lo que nada puede ser utilizado externamente sin ser exportado.

Por otro lado, el proceso de importación permite a un archivo consumir funcionalidades definidas en otros módulos. Esto se realiza mediante la palabra clave import, que especifica qué elementos se desean utilizar y desde qué ubicación deben ser cargados. Este mecanismo crea una relación explícita entre archivos, lo que mejora la trazabilidad del código y evita dependencias implícitas.

Un aspecto importante del sistema de módulos es la resolución de rutas. Cuando se importa un módulo local, es necesario indicar la ruta relativa utilizando prefijos como ./ (directorio actual) o ../ (directorio superior). Este detalle es esencial, ya que el motor de JavaScript necesita una referencia clara para localizar el archivo dentro de la estructura del proyecto.

La modularización también aporta ventajas significativas en términos de reutilización. Una misma función puede ser definida una sola vez y utilizada en múltiples partes de la aplicación, evitando duplicación de código. Además, facilita la separación de responsabilidades, permitiendo que cada archivo tenga un propósito específico dentro del sistema.

En entornos de desarrollo modernos, herramientas como Webpack o Vite gestionan automáticamente la carga y empaquetado de módulos. Esto permite trabajar con múltiples archivos de forma transparente, mientras que en producción se optimiza el rendimiento agrupando el código.

En definitiva, el uso de módulos en JavaScript no es solo una característica técnica, sino una práctica esencial para construir aplicaciones robustas, mantenibles y alineadas con los estándares actuales del desarrollo frontend.


Sección práctica: creación y uso de módulos

En esta práctica se implementa una estructura modular básica para comprender cómo dividir y reutilizar código en una aplicación JavaScript.

El objetivo es separar la lógica en distintos archivos y establecer una comunicación explícita entre ellos mediante exportaciones e importaciones.

1. **Crear un módulo**

Crea un archivo independiente cuyo propósito sea encapsular una funcionalidad concreta. Este archivo actuará como proveedor de lógica reutilizable. Dentro de él, define una o varias funciones, constantes o clases, y expórtalas utilizando la sintaxis de ES6.

El criterio clave aquí es la responsabilidad única: cada módulo debe encargarse de una tarea específica (por ejemplo, operaciones matemáticas, formateo de datos, utilidades, etc.).

2.**Exportar funcionalidad**

Selecciona explícitamente qué elementos del módulo estarán disponibles para otros archivos. Esto se realiza mediante export, lo que convierte esos elementos en parte de la “API pública” del módulo.

Es importante entender que todo lo que no se exporta permanece privado, lo que ayuda a evitar dependencias innecesarias y acoplamientos no deseados.

3. **Importar en otro archivo**

En el archivo principal (por ejemplo, el punto de entrada de la aplicación), importa los elementos necesarios desde el módulo creado. Para ello, utiliza rutas relativas correctamente definidas (./ o ../), asegurando que el sistema pueda localizar el archivo.

Este paso establece una relación directa entre módulos, permitiendo reutilizar código sin duplicarlo.

4. **Utilizar la funcionalidad importada**

Una vez importados los elementos, pueden utilizarse como si hubieran sido definidos en el mismo archivo. Esto permite construir aplicaciones más complejas a partir de piezas pequeñas y reutilizables.

5. **Verificar el comportamiento**

Ejecuta la aplicación y comprueba que la comunicación entre módulos funciona correctamente. Si hay errores, suelen estar relacionados con:

- rutas incorrectas,
- nombres mal importados/exportados,
- o ausencia de exportaciones explícitas.  

**Buenas prácticas**
- Mantener módulos pequeños y especializados.
- Nombrar los archivos de forma descriptiva según su responsabilidad.
- Evitar exportar más de lo necesario.
- Organizar los módulos en carpetas según su dominio (por ejemplo: utils, services, components).


<hr>

![Modulos](assets/modulos.png)
<hr>

Formas de importar en ES6 
1. **Importación nombrada (con { })**

Se utiliza cuando el módulo exporta varios elementos específicos y quieres traer solo algunos.

Cuándo usarlo:

- Cuando necesitas funciones concretas
- Cuando quieres mantener el código explícito y controlado

Ejemplo:
```JavaScript
import { funcionA, funcionB } from './modulo';
```
2. **Importación completa (con *)**

Se utiliza cuando quieres importar todo el contenido del módulo bajo un solo nombre.

Cuándo usarlo:

Cuando necesitas muchas funciones del mismo archivo
Cuando quieres agruparlas bajo un “namespace”

Ejemplo:
```JavaScript
import * as modulo from './modulo';
```
Uso:
```JavaScript
modulo.funcionA()
modulo.funcionB()
```
3. **Importación por defecto (sin { })**

Se utiliza cuando el módulo tiene un elemento principal.

Cuándo usarlo:

Cuando el archivo representa una única responsabilidad
Muy común en componentes (React, etc.)

Ejemplo:
```JavaScript
import funcionPrincipal from './modulo';
```
4. **Mezcla de default + nombrados**

Puedes combinar ambos tipos si el módulo lo permite.

Ejemplo:
```JavaScript
import funcionPrincipal, { helper1, helper2 } from './modulo';
```
<hr>

![Modulos](assets/modulo(1).png)

<hr>

| [⬅️Manejo de errores](Manejo-de-errores) |  [ ➡️]() |
|------------------|---------------------------|