# Prueba de JavaScript — Practicante de desarrollo de software

Solución de la prueba técnica del proceso de selección del área de Tecnología (DTI) de Emprende Tu Carrera. Las 5 funciones están completas en `ejercicios.js` y las pruebas automáticas pasan tanto en mi computador (`node --test`) como en GitHub Actions.

## Ejecución de pruebas 

Node.js 18 o superior instalado. Desde la terminal de ejecuto el comando 'node --test' donde ninguna de las pruebas fallo en el momento de verificación 


## Cómo resolví cada ejercicio

### 1. `sumarCarrito`
Recorro la lista con un `for...of`. Por cada producto calculo el subtotal (`precio * cantidad`) y lo voy acumulando en una variable `total` que empieza en 0. Así, si la lista está vacía, el resultado es 0 sin necesidad de un caso especial.

### 2. `contarVocales`
Primero convierto el texto a minúsculas y reemplazo las vocales con tilde (`á, é, í, ó, ú`) por su versión sin tilde usando expresiones regulares. Luego recorro el texto letra por letra y sumo 1 al contador cada vez que la letra está dentro de la cadena `'aeiou'`.

### 3. `esPalindromo`
Normalizo el texto igual que en el ejercicio anterior (minúsculas y sin tildes) y además elimino los espacios con `/\s/g`. Después invierto el texto con `split('')`, `reverse()` y `join('')`, y lo comparo con el original. Si son iguales, es palíndromo.

### 4. `agruparPorTipo`
Creo un objeto vacío y recorro la lista de equipos. Para cada equipo reviso si ya existe una lista para su tipo: si existe, agrego el nombre con `push`; si no, creo la lista con ese primer nombre. Como recorro en orden, los nombres de cada tipo quedan en el mismo orden en que llegaron.

### 5. `validarCorreo`
Valido por pasos, descartando lo inválido lo antes posible:
1. Si el correo tiene espacios, es `false`.
2. Lo divido con `split('@')`. Si no resultan exactamente 2 partes, es `false` (esto cubre correos sin `@` o con `@@`).
3. Si la parte del usuario está vacía (`@correo.com`), es `false`.
4. Si el dominio está vacío o no contiene un punto (`ana@empresa`), es `false`.
5. Si pasa todo lo anterior, es `true`.

## Qué aprendí

- **GitHub Actions prueba cada commit por separado.** Hice un commit por ejercicio, pero el archivo de pruebas ya traía los 5 tests desde el inicio. Por eso los runs #3, #4 y #5 fallaron: en esos commits todavía faltaban funciones por completar. El run #6, con las 5 funciones listas, pasó en verde. Entendí que un run en rojo no siempre significa que mi código esté mal, y que para saberlo hay que abrir el job y ver qué test falló.
- **Normalizar el texto antes de comparar** (minúsculas, tildes, espacios) simplifica mucho problemas como contar vocales o detectar palíndromos.
- **Validar en orden y con salidas tempranas** (`return false` apenas algo falla) hace que `validarCorreo` sea fácil de leer y de depurar.
- **Probar los casos borde** (lista vacía, texto vacío, `ana@@correo.com`, `@correo.com`) es lo que realmente demuestra que una función está bien.



## Uso de IA

Usé un agente de IA, OpenCode, como guía durante el proceso de la prueba y para detectar y corregir pequeños errores en mi código. Las funciones las fui completando y probando una por una con node --test, y confirmé el resultado final en GitHub Actions (run #6 en verde).

También usé Claude para entender por qué fallaron los runs #3, #4 y #5 de GitHub Actions y para ayudarme a redactar este README.