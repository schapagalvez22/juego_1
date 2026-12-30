// === ADIVINA EL NÚMERO - Versión DOM ===
// DOM es el nombre de los elementos HTML que JavaScript puede consultar y modificar.

// --- Guardar referencias a los elementos del HTML ---
// getElementById busca el elemento que tenga el id indicado en index.html.
// Guardamos cada resultado para poder usarlo luego sin volver a buscarlo.
const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');
const alien = document.getElementById('alien');
const bienvenida = document.getElementById('bienvenida');
const inputNombre = document.getElementById('inputNombre');
const btnEntrar = document.getElementById('btnEntrar');
const avisoNombre = document.getElementById('avisoNombre');
const polvo = document.getElementById('polvo');
const jugador = document.getElementById('jugador');
const panelRanking = document.getElementById('panelRanking');
const tablaRanking = document.getElementById('tablaRanking');
const filasRanking = document.getElementById('filasRanking');
const rankingVacio = document.getElementById('rankingVacio');
const btnCerrarRanking = document.getElementById('btnCerrarRanking');
const btnCambiar = document.getElementById('btnCambiar');
const btnRanking = document.getElementById('btnRanking');

// --- Estado del juego: datos que pueden cambiar mientras se juega ---
// Math.random() da un valor entre 0 y menos de 1; al multiplicarlo por 100,
// redondearlo hacia abajo y sumar 1 obtenemos un entero entre 1 y 100.
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0; // Cuántas respuestas válidas se han probado en esta partida.
let historialIntentos = []; // Lista vacía donde guardaremos cada número intentado.
let nombreJugador = ''; // Empieza sin nombre; se completa al pasar la bienvenida.
let esperaRanking; // Guardará el temporizador que abre el ranking al ganar.
let esperaBienvenida; // Guardará el temporizador que termina la animación inicial.

// --- Textos para cuando el intento es mayor que el número secreto ---
// Cada texto está en una posición de la lista; la posición 0 es la primera.
const burlasAlto = [
  '🚀 ¡Te pasaste, cohete loco! ',
  '🪐 ¡Te pasaste de planeta, turista espacial! ',
  '🙄 ¡Muy alto! ¿Cuentas con los pies? ',
  '😂 ¡Te pasaste! Mi mascota adivina mejor. ',
  '🤡 ¡Muy alto! Hasta un meteorito acierta más. ',
  '💀 ¡Te pasaste! Ríndete, vergüenza de la galaxia. '
];
// Textos equivalentes para cuando el intento es menor que el número secreto.
const burlasBajo = [
  '🐌 ¡Te quedaste corto, caracol espacial! ',
  '🌑 ¡Te quedaste corto, dormilón lunar! ',
  '🙄 ¡Muy bajo! ¿Se te acabó el combustible? ',
  '😂 ¡Te quedaste corto! Mi abuela lanza mejor. ',
  '🤡 ¡Muy bajo! Hasta una piedra lunar acierta. ',
  '💀 ¡Te quedaste corto! Ríndete, desastre galáctico. '
];

// Muestra el número secreto en la consola del navegador (solo útil para depurar).
console.log('(DEBUG) Número secreto:', numeroSecreto);

// --- Mostrar un mensaje en la página ---
function mostrarMensaje(texto, color) {
  mensaje.textContent = texto; // Cambia el texto visible, sin interpretarlo como HTML.
  mensaje.style.color = color; // Cambia el color del mensaje usando una constante de estilos.js.
}

// --- Pista de cercanía ---
// Recibe el intento y el secreto, y devuelve una pista según la distancia entre ambos.
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto); // Math.abs convierte la diferencia en positiva.

  // Se revisa de menor a mayor distancia para dar la pista más precisa que corresponda.
  if (diferencia <= 5) {
    return '🔥 ¡Uy, casi me quemas!';
  } else if (diferencia <= 15) {
    return '☀️ Caliente, deja de espiar';
  } else if (diferencia <= 30) {
    return '🌙 Tibio, como sopa lunar';
  } else {
    return '🧊 ¡Congelado, jajaja!';
  }
}

// --- Elegir la burla según los intentos ---
// Recibe una lista de burlas y devuelve la que corresponde al intento actual.
function elegirBurla(burlas) {
  let posicion = intentos - 1; // Las listas empiezan en 0, pero los intentos empiezan en 1.

  // Si ya no quedan burlas nuevas, se repite la más pesada
  if (posicion >= burlas.length) {
    posicion = burlas.length - 1; // La última posición válida de la lista.
  }

  return burlas[posicion]; // return entrega el texto elegido a quien llamó la función.
}

// --- Al ganar: el platillo deja al alien y baila (a veces guiña el ojo) ---
function mostrarAlien() {
  // Math.random() < 0.5 es una elección aleatoria entre las dos opciones.
  if (Math.random() < 0.5) {
    alien.className = 'alien-baila'; // Esta clase CSS muestra al alien y activa su baile.
  } else {
    alien.className = 'alien-baila alien-guina'; // Añade también la clase CSS del guiño.
  }
}

// --- Función principal ---
// Se ejecuta cuando el jugador pulsa «Lanzar» o la tecla Enter.
function verificarIntento() {
  let valor = Number(inputIntento.value); // .value es texto; Number intenta convertirlo a número.

  // Validar entrada
  // isNaN pregunta si el resultado no es un número; también se comprueba el rango permitido.
  if (isNaN(valor) || valor < 1 || valor > 100) {
    mostrarMensaje('🙄 ¡Del 1 al 100, genio terrícola!', colorAviso); // Avisa sin contar el intento.
    return; // Sale ahora: el resto de la función no se ejecuta para una entrada inválida.
  }

  // Incrementar contador
  intentos++; // ++ suma 1 al valor actual.
  contador.textContent = 'Intentos: ' + intentos; // Actualiza el contador que se ve en el HTML.

  // Agregar al historial
  historialIntentos.push(valor); // push agrega el intento al final de la lista.
  historial.textContent = 'Historial: ' + historialIntentos.join(', '); // join convierte la lista en texto.

  // Comparar con el número secreto
  // === compara valor y tipo; aquí ambos son números.
  if (valor === numeroSecreto) {
    mostrarMensaje('🎉 ¡Era el ' + numeroSecreto + '! ¿Hiciste trampa, verdad?', colorCorrecto);
    btnAdivinar.disabled = true; // Desactiva el botón para impedir más intentos después de ganar.
    btnReiniciar.style.display = 'inline-block'; // Hace visible el botón de otra ronda.
    // Celebración visual: la tarjeta brilla verde
    tarjeta.style.borderColor = bordeGanar; // Cambia el borde con una constante de estilos.js.
    tarjeta.style.boxShadow = sombraGanar; // Añade el brillo verde definido en estilos.js.
    mostrarAlien(); // Cambia las clases del alien para iniciar la animación CSS.
    guardarPuntaje(); // Guarda nombre e intentos en el ranking del navegador.
    // El panel sale cuando el alien ya bailó un poco
    esperaRanking = setTimeout(abrirRanking, 5500); // Llama a abrirRanking después de 5500 milisegundos.
  } else if (valor > numeroSecreto) {
    let pista = obtenerPista(valor, numeroSecreto); // Calcula qué tan cerca estuvo el intento.
    mostrarMensaje(elegirBurla(burlasAlto) + pista, colorMuyAlto); // Une burla y pista; usa el rosa.
  } else {
    let pista = obtenerPista(valor, numeroSecreto); // Si no es mayor ni igual, es menor.
    mostrarMensaje(elegirBurla(burlasBajo) + pista, colorMuyBajo); // Usa la lista y el color de «bajo».
  }

  // Limpiar input y enfocar
  inputIntento.value = ''; // Deja vacío el campo para el próximo número.
  inputIntento.focus(); // Coloca el cursor en el campo para poder escribir enseguida.
}

// --- Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1; // Elige un secreto nuevo entre 1 y 100.
  intentos = 0; // Vuelve el contador a cero.
  historialIntentos = []; // Reemplaza el historial por una lista vacía.

  contador.textContent = 'Intentos: 0'; // Restablece el texto del contador en la página.
  historial.textContent = 'Historial: '; // Borra los intentos anteriores que se mostraban.
  mostrarMensaje('😜 ¡Otro número escondido! ¿Listo para fallar?', colorBienvenida); // Mensaje inicial.

  btnAdivinar.disabled = false; // Reactiva el botón que se desactivó al ganar.
  btnReiniciar.style.display = 'none'; // Oculta el botón de reinicio hasta la próxima victoria.
  inputIntento.value = ''; // Limpia cualquier número escrito.
  inputIntento.focus(); // Deja el cursor listo para jugar.

  // Resetear celebración visual
  tarjeta.style.borderColor = bordeNormal; // Devuelve el borde a su color normal.
  tarjeta.style.boxShadow = sombraNormal; // Quita el brillo de victoria.
  alien.className = ''; // Quita las clases que mostraban y animaban al alien.
  cerrarRanking(); // Cierra el panel y cancela su temporizador si seguía pendiente.

  // También muestra el nuevo secreto en la consola para depuración.
  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Leer los puntajes guardados en el navegador ---
function leerRanking() {
  // localStorage.getItem devuelve texto o null; JSON.parse convierte el texto en una lista.
  // Si todavía no hay ranking (null), || devuelve una lista vacía para empezar.
  return JSON.parse(localStorage.getItem('ranking')) || [];
}

// --- Guardar el puntaje y dejar solo los 5 mejores ---
function guardarPuntaje() {
  let ranking = leerRanking(); // Recupera los puntajes guardados antes de añadir uno nuevo.
  ranking.push({ nombre: nombreJugador, intentos: intentos }); // Agrega un objeto con los datos del jugador.

  // Menos intentos va primero
  // sort recorre pares de objetos; un resultado negativo pone a primero, uno positivo pone a b primero.
  ranking.sort(function(a, b) {
    return a.intentos - b.intentos;
  });

  // slice(0, 5) toma desde la posición 0 hasta antes de la 5; stringify convierte la lista en texto JSON.
  localStorage.setItem('ranking', JSON.stringify(ranking.slice(0, 5)));
}

// --- Crear una celda de la tabla ---
// Recibe el contenido y devuelve una celda HTML (<td>) lista para agregar a una fila.
function crearCelda(texto) {
  let celda = document.createElement('td'); // Crea un elemento nuevo; aún no está en la página.
  celda.textContent = texto; // Escribe el texto dentro de la celda.
  return celda; // Devuelve el elemento para que otra función lo pueda agregar.
}

// --- Escribir los puntajes en la tabla ---
function mostrarRanking() {
  let ranking = leerRanking(); // Lee los puntajes actuales del almacenamiento del navegador.
  filasRanking.textContent = ''; // Vacía las filas anteriores para no duplicarlas al redibujar.

  // length indica cuántos elementos hay en la lista.
  if (ranking.length === 0) {
    tablaRanking.style.display = 'none'; // Oculta la tabla si todavía no hay puntajes.
    rankingVacio.style.display = 'block'; // Muestra el mensaje de ranking vacío.
    return; // No hay filas que crear, así que se termina la función.
  }

  tablaRanking.style.display = 'table'; // Muestra la tabla cuando sí hay puntajes.
  rankingVacio.style.display = 'none'; // Oculta el mensaje de tabla vacía.

  // for repite el bloque una vez por cada puntaje; i es el índice (empieza en 0).
  for (let i = 0; i < ranking.length; i++) {
    let fila = document.createElement('tr'); // Crea la fila de esta posición del ranking.
    let celdaNombre = crearCelda(ranking[i].nombre); // ranking[i] es el objeto del puesto actual.
    celdaNombre.className = 'nombre'; // Agrega la clase CSS que colorea el nombre.

    // El primer puesto es abducido por una copia del platillo
    if (i === 0) {
      let rayo = document.createElement('div'); // Crea el rayo decorativo del primer puesto.
      rayo.className = 'rayo-ranking'; // La clase permite animarlo con CSS.
      fila.className = 'primero'; // Marca la primera fila para aplicarle estilos especiales.
      // querySelector busca el platillo existente; cloneNode(true) copia también sus elementos internos.
      celdaNombre.append(rayo, document.querySelector('.platillo').cloneNode(true));
    }

    // Agrega puesto, nombre e intentos como celdas; i + 1 muestra puestos desde 1, no desde 0.
    fila.append(crearCelda(i + 1), celdaNombre, crearCelda(ranking[i].intentos));
    filasRanking.append(fila); // Añade la fila completa dentro del <tbody> del HTML.
  }
}

// --- Abrir y cerrar el panel ---
function abrirRanking() {
  mostrarRanking(); // Actualiza el contenido antes de mostrar el panel.
  panelRanking.className = 'abierto'; // La clase activa la animación de entrada definida en CSS.
  panelRanking.inert = false; // Permite interactuar con el panel y sus controles.
}

function cerrarRanking() {
  clearTimeout(esperaRanking); // Cancela la apertura automática si todavía no había ocurrido.
  panelRanking.className = ''; // Quita la clase que mantenía visible el panel.
  panelRanking.inert = true; // Evita interactuar con el panel mientras está cerrado.
}

// --- Crear los granos de polvo del efecto Thanos ---
function crearPolvo() {
  // El bucle crea 350 partículas; i aumenta de 1 en 1 hasta llegar a 350.
  for (let i = 0; i < 350; i++) {
    let grano = document.createElement('span'); // Crea una partícula HTML vacía.
    let posicion = Math.random() * 100; // Elige una posición horizontal entre 0% y casi 100%.

    grano.className = 'grano grano-' + (i % 3); // % da el resto y alterna entre las clases grano-0, 1 y 2.
    grano.style.left = posicion + '%'; // Coloca la partícula horizontalmente usando un porcentaje.
    grano.style.top = Math.random() * 100 + '%'; // Elige su posición vertical al azar.
    // Los granos de la izquierda vuelan primero
    grano.style.animationDelay = 0.2 + posicion / 100 * 1.1 + 's'; // Retrasa más las partículas de la derecha.
    polvo.appendChild(grano); // Inserta la partícula dentro del contenedor de polvo.
  }
}

// --- Crear el nombre del jugador en otro color ---
function crearNombre() {
  let nombre = document.createElement('span'); // Crea un elemento en línea para envolver el nombre.
  nombre.className = 'nombre'; // Usa la clase CSS que le da el color rosa.
  nombre.textContent = nombreJugador; // Inserta el nombre como texto, no como código HTML.
  return nombre; // Devuelve el elemento para agregarlo en uno o más lugares de la página.
}

// --- Quitar la bienvenida y empezar a jugar ---
function entrarAlJuego() {
  nombreJugador = inputNombre.value.trim(); // Lee el nombre y quita espacios al principio y al final.

  // Sin nombre no se entra
  if (nombreJugador === '') {
    avisoNombre.style.color = colorAviso; // Colorea el aviso con la constante de estilos.js.
    avisoNombre.textContent = '🙄 ¿Sin nombre? ¡Qué cobarde, terrícola!'; // Explica por qué no puede entrar.
    inputNombre.focus(); // Devuelve el cursor al campo del nombre.
    return; // Detiene la función para no entrar sin nombre.
  }

  mostrarMensaje('👽 ¡Hola, ', colorBienvenida); // Pone el inicio del saludo y establece su color.
  mensaje.append(crearNombre(), '! ¿Vienes a perder?'); // Añade el nombre resaltado y termina el saludo.

  jugador.textContent = 'Jugador: '; // Limpia el nombre anterior y escribe la etiqueta.
  jugador.append(crearNombre()); // Agrega una versión coloreada del nombre a la barra superior.
  avisoNombre.textContent = ''; // Borra cualquier aviso de nombre vacío.

  // Se desintegra la bienvenida y se activa el juego
  crearPolvo(); // Crea las partículas que acompañan a la animación de salida.
  bienvenida.className = 'desintegrar'; // Activa en CSS la animación de desintegración.
  bienvenida.inert = true; // Desactiva la interacción con la bienvenida que está desapareciendo.
  tarjeta.inert = false; // Activa la tarjeta del juego.
  inputIntento.focus(); // Deja listo el campo del primer intento.

  // Cuando termina la animación, se borra lo que ya no se usa
  // setTimeout ejecuta esta función después del tiempo indicado en milisegundos.
  esperaBienvenida = setTimeout(function() {
    bienvenida.style.display = 'none'; // Quita la bienvenida del diseño de la página.
    polvo.textContent = ''; // Elimina las partículas que se agregaron al contenedor.
  }, 3000);
}

// --- Volver a la bienvenida con una partida nueva ---
function cambiarJugador() {
  reiniciarJuego(); // Empieza una partida nueva y restaura los elementos del juego.
  nombreJugador = ''; // Borra el nombre guardado en la variable.
  inputNombre.value = ''; // Borra el texto del campo de nombre.

  // Por si la bienvenida todavía se estaba desintegrando
  clearTimeout(esperaBienvenida); // Cancela la limpieza programada de la bienvenida anterior.
  polvo.textContent = ''; // Quita cualquier partícula que todavía quedara.

  bienvenida.className = ''; // Quita la clase de desintegración para poder mostrarla normalmente.
  bienvenida.style.display = 'flex'; // Vuelve a mostrar la bienvenida con su diseño flexible.
  bienvenida.inert = false; // Permite escribir el nombre y pulsar el botón de entrada.
  tarjeta.inert = true; // Desactiva la tarjeta mientras se elige al siguiente jugador.
  inputNombre.focus(); // Coloca el cursor en el campo para escribir el nuevo nombre.
}

// --- Conectar eventos ---
// addEventListener indica qué función ejecutar cuando ocurre un evento, como un clic.
btnEntrar.addEventListener('click', entrarAlJuego);
// Esta función anónima recibe el evento del teclado; si la tecla es Enter, entra al juego.
inputNombre.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter') {
    entrarAlJuego();
  }
});
// Al pulsar cada botón, se ejecuta la función que corresponde a su acción.
btnAdivinar.addEventListener('click', verificarIntento);
btnReiniciar.addEventListener('click', reiniciarJuego);
btnCerrarRanking.addEventListener('click', cerrarRanking);
btnCambiar.addEventListener('click', cambiarJugador);
btnRanking.addEventListener('click', abrirRanking);

// --- Enter también funciona (menos cuando ya ganaste) ---
// Si se pulsa Enter y el botón todavía está habilitado, procesa el intento.
inputIntento.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter' && !btnAdivinar.disabled) {
    verificarIntento();
  }
});

// --- Mensaje inicial ---
// Muestra el primer saludo en el mensaje del juego al cargar la página.
mostrarMensaje('👽 ¡Hola, terrícola! ¿Vienes a perder?', colorBienvenida);
