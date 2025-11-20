## El prompt inicial fue creado con metaprompt, fui indicando paso a paso que neceistaba para crear el pryecto, solo le dije que me fuer apreguntando y lo estructuro de la siguiente forma

Actúa como un desarrollador experto en **HTML, CSS y JavaScript estructurado**, especializado en crear juegos simples sin librerías externas.


--- 

Tu tarea es generar **tres archivos completos**:

1. `index.html`
2. `styles.css`
3. `app.js`

El objetivo es crear un juego de dos jugadores basado en **ruleta rusa** con las siguientes reglas y requisitos:

### Reglas del juego
- Existen **6 cámaras** y **1 bala**, cuya posición debe generarse **solo una vez al inicio de la ronda**.
- El jugador 1 comienza siempre y presiona un botón llamado **“Disparar”**.
- El sistema debe evaluar si el disparo corresponde a la posición de la bala.
  - Si el disparo acierta en la bala:
    - Mostrar un mensaje **“Disparado”** en color rojo.
    - Terminar el juego inmediatamente.
    - Mostrar quién ganó (el jugador contrario).
  - Si NO hay bala:
    - Mostrar un mensaje **“Salvado”** en color verde.
    - Pasar el turno automáticamente al otro jugador.
- Se debe llevar un **contador de turnos** iniciando en 1.
- Debe existir un botón de **“Reiniciar juego”** que reinicie completamente la lógica y la interfaz.

### Requisitos técnicos
- Código bien estructurado: uso de funciones claras, variables bien nombradas, no mezclar lógica en HTML.
- Sin librerías externas: solo HTML, CSS y JavaScript puro.
- Debe ser responsivo, limpio y visualmente atractivo.
- CSS personalizado: botones, contenedores, estados de mensaje, colores de “salvado” y “disparado”.
- El HTML debe contener:
  - Contenedor del juego
  - Indicador de jugador actual
  - Mensajes dinámicos de estado
  - Contador de turnos
  - Botón de disparar
  - Botón de reiniciar

### Estructura del código
- `index.html` debe linkear correctamente `styles.css` y `app.js`.
- `app.js` debe contener:
  - Generación aleatoria de la posición de la bala al iniciar.
  - Variables globales controladas en un objeto de estado.
  - Funciones separadas:
    - iniciarJuego()
    - manejarDisparo()
    - cambiarTurno()
    - actualizarInterfaz()
    - reiniciarJuego()
- Debe manejar el DOM de forma limpia, sin código duplicado.
- No incluir sonidos ni animaciones obligatorias.

### Salida obligatoria
Devuelve la respuesta en **tres bloques separados**, con encabezados así:

#### index.html
```html
[contenido]
