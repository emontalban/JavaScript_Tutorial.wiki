En el navegador, JavaScript no solo sirve para lógica: también permite modificar la interfaz en tiempo real.

Uno de los casos más comunes es cambiar estilos dinámicamente añadiendo o quitando clases CSS.

Ejemplo
```html
HTML
<div id="title">Haz clic aquí</div>
```
CSS
```css

.active {
  color: white;
  background: darkslateblue;
  font-size: 2rem;
  padding: 10px;
  cursor: pointer;
}

.inactive {
  color: black;
  background: lightgray;
  font-size: 3rem;
  padding: 10px;
  cursor: pointer;
}
```

Para poder manipularlo, primero lo seleccionamos:
```javaScript
const title = document.getElementById('title');
```
- `document` → acceso al DOM
- `getElementById` → busca un elemento concreto en este caso el id del `div`
- `title` → ahora contiene el nodo HTML completo ya que ha accedido al div

Queremos que el elemento reaccione cuando el usuario lo pulse.
```javaScript
title.onclick = () => {
  console.log('clic detectado');
};
```
Asignamos una función al evento click y cada vez que haces click, se ejecuta la funcion

Para comprobar el estado actual del elemento

Antes de cambiar nada, necesitamos saber qué clase tiene.
```javaScript
title.classList.contains('active');
``` 
Resultado
- true → tiene la clase
- false → no la tiene


Ahora implementamos el cambio de estado.
```javaScript
title.onclick = () => {
  if (title.classList.contains('active')) {
    title.classList.remove('active');
    title.classList.add('inactive');
  } else {
    title.classList.add('active');
    title.classList.remove('inactive');
  }
};
```

Cada clic hace esto:

Si está activo:
- elimina active y añade inactive
Si está inactivo:
- añade active y elimina inactive

`classList` Permite:
```javaScript
element.classList.add()
element.classList.remove()
element.classList.contains()
```

Otra alternativa es `className`

Existe otra forma:
```javaScript
title.onclick = () => {
  if (title.className === 'active') {
    title.className = 'inactive';
  } else {
    title.className = 'active';
  }
};
```
Es mas recomentable usar `classList` ya qu eno sobrescribe otras clases, permitiendo múltiples clases

Ejemplo:
```html
<div class="active shadow border"></div>
```
- `classList` mantiene todo.

- `className` Reemplaza todas las clases
``` javaScript
element.className = 'inactive';
```
Pierdes: `shadow border` y cualquier otra clase que tengamos

Versión simplificada (toggle real)

En práctica, esto se suele simplificar así:
```javaScript
title.onclick = () => {
  title.classList.toggle('active');
  title.classList.toggle('inactive');
};
```
Pero esto depende del diseño de clases.

|  [⬅️Formas de acceder a elementos](Formas-de-acceder-al-elemento)|[Window vs Document ➡️](Windows-Vs-Document) |
|------------------|------------------|