# Operaciones con Numeros
## Operadores aritméticos
1. Operadores aritméticos básicos
Son los de toda la vida:
``` javascript
2 + 2   // suma → 4
2 - 3   // resta → -1
10 / 2  // división → 5
2 * 10  // multiplicación → 20
```
2. Exponentes (potencias)
```javascript
2 ** 10  // 1024
```
👉 Significa: 2 elevado a 10

3. Módulo (%) 
```javascript
5 % 2   // 1
```
👉 Devuelve el resto de la división

Uso real

Para saber si un número es par o impar:
```javascript
10 % 2  // 0 → par
7 % 2   // 1 → impar
```

Si da 0 → número par

Si da 1 → número impar

## Incremento (++) y decremento (--)
- Incremento
    ```javascript
    let num = 2;
    num++;
    ```

    aumenta en 1

🔹 Postfix (num++) 

        ```javascript
        let num = 2;
        num++;   // devuelve 2
        num;     // ahora vale 3
        ```  

        devuelve el valor ANTIGUO
        luego lo incrementa

🔹 Prefix (++num) 

        ```javascript
        let num = 2;
        ++num;   // devuelve 3
        ```  

        incrementa primero
        devuelve el nuevo valor

-  Decremento
num--;
--num;

igual pero restando

ERROR típico
```javascript
2++;  //  ERROR
```
👉 Solo funciona con variables, no con números directos

## Cambiar signo (negativo)
```javascript
let num = 10;
let negativo = -num;  // -10
```
👉 convierte positivo → negativo

## Convertir string a número
```javascript
let strNum = "100";
let num = +strNum;
```
👉 resultado: 100  // número, no string
💡 Esto se llama operador unario (+)

👉 convierte automáticamente a número

Ejemplo
``` javascript
let input = "50";
let total = +input + 10;  // 60
```

# Operadores de asignacion compuesta

Son la forma abreviada de hacer las operaciones con variables

Reducen codigo, mejoran legilibidad, son estandars en todos los lenguajes y muy usados en bucles y acumuladores

En vez de escribir:

x = x + 5;

puedes escribir:

x += 5;

Hace lo mismo, pero mas corto

## Operadores principales
- Suma 
```javascript
let x = 10;
x += 5;   // 15

//equivalente a:

x = x + 5;
```

- Resta
```javascript
let x = 10;
x -= 3;   // 7
```

- Multiplicacion

```javascript
let x = 10;
x *= 2;   // 20
```
- Division
```javascript
let x = 10;
x /= 2;   // 5
```

- Potencia
```javascript
let x = 2;
x **= 3;   // 8
```

- Modulo
```javascript
let x = 10;
x %= 3;   // 1
```

| Operador | Significado |
| -------- | ----------- |
| `+=`     | sumar       |
| `-=`     | restar      |
| `*=`     | multiplicar |
| `/=`     | dividir     |
| `%=`     | resto       |
| `**=`    | potencia    |


## Valores especiales en números
*NaN* (Not a Number)

Representa un valor que no es un número válido.
```javascript
let resultado = Number("abc");

console.log(resultado); // NaN
```
*NaN* aparece cuando una operación matemática falla

Cómo comprobarlo
```javascript
isNaN("abc");   // true
isNaN("123");   // false
```
Error típico:
```javascript
NaN === NaN   // false
```
*NaN* no es igual a nada, ni a sí mismo

*Infinity* y *-Infinity*

Representan valores infinitos.
```javascript
console.log(1 / 0);   // Infinity
console.log(-1 / 0);  // -Infinity
```
 Aparece cuando divides entre 0 o superas límites numéricos

## Objeto Math

Permite hacer operaciones matemáticas más avanzadas.

- Redondeos
    ```javascript
    Math.round(4.6);  // 5  → redondea
    Math.floor(4.9);  // 4  → hacia abajo
    Math.ceil(4.1);   // 5  → hacia arriba
    Math.trunc(4.9);  // 4  → elimina decimales
    ```
- Máximo y mínimo
    ```javascript
    Math.max(10, 5, 20); // 20
    Math.min(10, 5, 20); // 5
    ```
- Potencias y raíces
    ```javascript
    Math.pow(2, 3); // 8
    Math.sqrt(16);  // 4
    ```
- Números aleatorios
    ```javascript
    Math.random(); // número entre 0 y 1
    ```

    Uso real:
    ```javascript
    // número entre 0 y 9
    Math.floor(Math.random() * 10);
    ```
## Comparaciones con números

Devuelven true o false.
```javascript
5 > 3   // true
5 < 3   // false
5 >= 5  // true
5 <= 4  // false
```
Igualdad
```javascript
5 == "5"   // true  (compara valor)
5 === "5"  // false (compara valor y tipo)
```
Usa siempre === para evitar errores

Precisión en JavaScript (problema típico)

JavaScript usa coma flotante → puede generar errores de precisión.
```javascript
0.1 + 0.2   // 0.30000000000000004
```
No es un bug, es cómo funcionan los números internamente

Solución habitual
```javascript
(0.1 + 0.2).toFixed(2); // "0.30"
```
Convertir número a string
```javascript
let num = 100;

num.toString();  // "100"
```
Controlar decimales
```javascript
let num = 3.14159;

num.toFixed(2);  // "3.14"
```

Devuelve string

<hr>

![Numeros en JavaScript](assets/Numeros.png)
<hr>

|  [⬅️Funciones String](Funciones_string)| [Condicionales➡️](Condicionales) |
|------------------|---------------------------|