
## Introducción

El objeto `console` es una herramienta integrada en JavaScript que permite mostrar información, depurar errores y analizar el comportamiento del código mientras se ejecuta.

Aunque muchas personas solo utilizan `console.log()`, la consola del navegador incluye numerosos métodos diseñados para tareas específicas como:

* Mostrar errores
* Crear tablas
* Medir tiempos
* Agrupar información
* Contar ejecuciones
* Inspeccionar objetos
* Lanzar advertencias

La mayoría de estos métodos funcionan tanto en navegadores como en entornos como Node.js.



# 1. `console.log()`


Es el método más utilizado. Sirve para imprimir información en la consola.

Puede mostrar:

* Texto
* Variables
* Objetos
* Arrays
* Resultados de operaciones
* Valores dinámicos

## Cuándo se usa

* Verificar valores
* Comprobar si una función se ejecuta
* Seguir el flujo del programa
* Depurar errores simples


## Buenas prácticas

* Usar mensajes descriptivos
* Evitar dejar demasiados logs en producción
* No usarlo como sustituto permanente de debugging profesional



`console.log()` no modifica el programa. Solo muestra información para el desarrollador.
Ejemplo

```js
const nombre = 'Keira';

console.log('Usuario conectado:', nombre);
```

Salida en consola

```bash
Usuario conectado: Keira
```

# 2. `console.error()`
Muestra mensajes de error en la consola.

Visualmente suele aparecer en color rojo y con un icono de error.

## Cuándo se usa

* Informar de fallos
* Mostrar errores personalizados
* Detectar problemas críticos
* Validar datos incorrectos

## Uso recomendado

Ideal para:

* Validaciones
* Captura de excepciones
* Mensajes críticos
* Debugging avanzado

## Diferencia respecto a `console.log()`

Aunque ambos muestran información, `console.error()` comunica claramente que ocurrió un problema.

Esto ayuda a distinguir mensajes normales de errores reales.

Ejemplo

```js
const edad = -5;

if (edad < 0) {
  console.error('Edad inválida');
}
```

Salida en consola

<span style="background: #de818166; opacity:"> ⛔ Edad inválida </span>


# 3. `console.warn()`

Muestra advertencias en la consola. Normalmente aparece en color amarillo.

## Cuándo se usa

* Detectar situaciones sospechosas
* Avisar de código obsoleto
* Informar de posibles problemas
* Advertir de malas configuraciones
* Cuando un valor no es ideal pero el programa todavía puede seguir funcionando.

## Diferencia entre error y warning

* Un error indica que algo falló.
* Una advertencia indica que algo podría causar problemas.  
Ejemplo
```js
const bateria = 15;

if (bateria < 20) {
  console.warn('Batería baja');
}
```
Salida en consola  
<span style="background: #e4d06b66; opacity:">⚠️ Batería baja</span>   

# 4. `console.table()`

Muestra arrays y objetos en formato tabla. Esto facilita muchísimo la lectura de datos complejos.

## Cuándo se usa

* Visualizar arrays de objetos
* Analizar datos
* Mostrar listas
* Depurar estructuras complejas

## Ventajas

* Más legible que `console.log()`
* Organización automática en columnas
* Muy útil para APIs y colecciones de datos

Ejemplo

```js
const lenguajes = [
  { nombre: 'Python', creador:"Guido van Rossum"  },
  { nombre: 'JavaScript', creador: "Brendan Eich" }
];

console.table(lenguajes);
```
Salida en consola
```bash
┌─────────┬─────────────┬──────────────────────┐
│ (index) │   nombre    │       creador        │
├─────────┼─────────────┼──────────────────────┤
│    0    │  Python     │ Guido van Rossum     │
│    1    │  JavaScript │ Brendan Eich         │
└─────────┴─────────────┴──────────────────────┘
```


# 5. `console.dir()`

Muestra una representación interactiva de un objeto.

Permite inspeccionar:

* Propiedades
* Métodos
* Estructura interna

## Diferencia con `console.log()`

`console.log()` intenta mostrar el valor de forma general.

`console.dir()` se centra en la estructura del objeto.

## Cuándo se usa

* Objetos grandes
* Elementos del DOM
* Objetos complejos
* Inspección profunda

Ejemplo

```js
const usuario = { nombre: 'Ana', edad: 25 };
console.dir(usuario);
```

Salida en consola

```bash
{ nombre: 'Ana', edad: 25 }
```

*(En navegador permite expandir propiedades)*



# 6. `console.clear()`

Limpia la consola.

Elimina los mensajes visibles actualmente.

## Cuándo se usa

* Reiniciar debugging
* Limpiar información antigua
* Organizar pruebas
* Evitar ruido visual

No elimina errores reales del programa.  
Solo limpia la interfaz visual de la consola.


# 7. `console.count()`

Cuenta cuántas veces se ejecuta algo. Cada vez que se llama, incrementa el contador.

## Cuándo se usa

* Verificar bucles
* Detectar ejecuciones repetidas
* Analizar eventos
* Medir llamadas de funciones

## Utilidad práctica

* Un evento se dispara demasiadas veces
* Una función entra en un ciclo inesperado
* Se necesita rastrear frecuencia de ejecución
Ejemplo
```js
console.count('click');
console.count('click');
console.count('click');
```

Salida en consola

```bash
click: 1
click: 2
click: 3
```

# 8. `console.time()` y `console.timeEnd()`
Permiten medir cuánto tarda una operación. Funcionan como un cronómetro.

* `console.time()` inicia la medición
* `console.timeEnd()` la finaliza

Ambos métodos deben compartir la misma etiqueta.  
Si no coinciden, la medición no funcionará correctamente.

## Cuándo se usan

* Medir rendimiento
* Comparar algoritmos
* Analizar operaciones pesadas
* Detectar cuellos de botella

## Casos comunes

* Procesamiento de datos
* Renderizados
* Cargas de información
* Funciones complejas

Ejemplo

```js
console.time('bucle');

for (let i = 0; i < 1000000; i++) {
  // operación
}

console.timeEnd('bucle');
```
Salida en consola

```bash
bucle: 3.52ms
```


Esto significa que la operación tardó aproximadamente 3.52 milisegundos.

El tiempo cambia según:

- Potencia del ordenador
- Navegador
- Cantidad de operaciones
- Procesos activos


# 9. `console.group()` y `console.groupEnd()`

Agrupan mensajes dentro de la consola.  
Esto permite organizar grandes cantidades de logs.

## Cuándo se usan

* Debugging complejo
* Separar secciones
* Agrupar información relacionada
* Analizar flujos largos

## Ventajas

* Consola más limpia
* Mejor organización
* Facilita lectura
* Ideal para aplicaciones grandes

## Tipos de grupos

También existe `console.groupCollapsed()` que crea grupos cerrados por defecto.  
Ejemplo

```js
console.group('Lenguaje');
console.log('Nombre: JavaScript');
console.log('Creador:Brendan Eich');
console.groupEnd();
```

Salida en consola

```bash
Lenguaje
  Nombre: JavaScript
  Creador: Brendan Eich
```

# 10. `console.assert()`
Muestra un error solo si una condición es falsa.

## Cuándo se usa

* Validaciones rápidas
* Verificación de estados
* Comprobación de lógica
* Testing básico

Si la condición es verdadera:

* No muestra nada.

Si la condición es falsa:

* Muestra un mensaje de error.

Permite detectar comportamientos inesperados sin llenar la consola de mensajes innecesarios.

Ejemplo
```js
const edad = 15;
console.assert(edad >= 18, 'No es mayor de edad');
```

Salida en consola

```bash
Assertion failed: No es mayor de edad
```

# 11. `console.trace()`

Muestra la traza de llamadas (call stack).

Es decir:

* Qué funciones se ejecutaron
* En qué orden
* Desde dónde se llamó cada una

## Cuándo se usa

* Debugging avanzado
* Analizar flujo de ejecución
* Detectar llamadas inesperadas
* Investigar errores complejos

Muy útil cuando una función se ejecuta pero no está claro quién la llamó.
Ejemplo

```js
function a() {
  b();
}
function b() {
  console.trace();
}
a();
```

Salida en consola

```bash
Trace:
  at b
  at a
```

# 12. `console.info()`

Muestra mensajes informativos.

En muchos navegadores se ve similar a `console.log()`, aunque semánticamente representa información informativa.

## Cuándo se usa

* Eventos importantes
* Estados del sistema
* Información contextual
* Logs informativos

## Diferencia conceptual

* `log` → salida genérica
* `info` → información relevante
* `warn` → advertencia
* `error` → fallo

Ejemplo
```js
console.info('Servidor iniciado');
```

Salida en consola

```bash
ℹ️ Servidor iniciado
```

# Diferencias rápidas entre métodos

| Método             | Objetivo principal            |
| ------------------ | ----------------------------- |
| `console.log()`    | Mostrar información general   |
| `console.error()`  | Mostrar errores               |
| `console.warn()`   | Mostrar advertencias          |
| `console.info()`   | Mostrar información relevante |
| `console.table()`  | Mostrar datos en tablas       |
| `console.dir()`    | Inspeccionar objetos          |
| `console.clear()`  | Limpiar consola               |
| `console.count()`  | Contar ejecuciones            |
| `console.time()`   | Medir tiempo                  |
| `console.group()`  | Agrupar logs                  |
| `console.assert()` | Validar condiciones           |
| `console.trace()`  | Mostrar trazas                |

---
![Metodos de console](assets/console.png)

| [⬅️Modulos](Modulos) |  [ ➡️]() |
|------------------|---------------------------|