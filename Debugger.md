El `debugger` en JavaScript es una instrucción de control de ejecución que sirve para detener el programa en un punto específico cuando estás depurando código.

Qué hace exactamente

Cuando el intérprete (por ejemplo, el motor de JavaScript en el navegador o en Node.js) encuentra la palabra clave:

`debugger;`

ocurre lo siguiente:

Si tienes abiertas las herramientas de desarrollo (DevTools), la ejecución se pausa inmediatamente.
Es equivalente a poner un breakpoint manual en esa línea.
Te permite inspeccionar:
- Variables
- Estado del programa
- Call stack (pila de llamadas)
- Flujo de ejecución paso a paso

Si NO tienes las DevTools abiertas, normalmente no hace nada.

Cómo se usa
Ejemplo básico
```javascript
function suma(a, b) {
  let resultado = a + b;
  debugger;
  return resultado;
}

suma(2, 3);
```
Cuando se ejecuta:

El código llega a debugger;
El navegador (por ejemplo Google Chrome) pausa la ejecución
Puedes inspeccionar a, b y resultado
Cómo depurar paso a paso

Una vez se detiene en debugger, puedes usar:

Step over (F10) → ejecuta la siguiente línea
Step into (F11) → entra en funciones
Step out (Shift + F11) → sale de la función actual
Resume (F8) → continúa la ejecución
Uso típico real

Se utiliza cuando:

Hay un bug difícil de localizar
Quieres ver cómo cambian variables en tiempo real
Necesitas entender el flujo exacto del programa

Ejemplo práctico:
```javascript
let arr = [1, 2, 3];

arr.forEach((num) => {
  debugger;
  console.log(num);
});
```
<br>
<hr>


![Debugger](assets/Debugger%20(2).png)
<hr>
<br>
Aquí puedes ver en cada iteración qué valor tiene num.

Diferencia con console.log
console.log() → imprime información (debug pasivo)
debugger → detiene la ejecución (debug activo)

Normalmente se combinan ambos.

Buenas prácticas
No dejar debugger; en código en producción
Usarlo temporalmente durante desarrollo
Alternativa: usar breakpoints directamente en DevTools
<br>
<hr>

![Debugger](assets/Debugger%20(1).png)
<hr>
<br>



| [⬅️Libreria Lodash](Libreria-Lodash) |  [Manejo de errores ➡️](Manejo-de-errores) |
|------------------|---------------------------|