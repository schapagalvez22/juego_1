// === ADIVINA EL NÚMERO - Versión DOM ===

// --- Seleccionar elementos del HTML ---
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

// --- Variables del juego ---
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let historialIntentos = [];
let nombreJugador = '';
let esperaRanking;
let esperaBienvenida;

// --- Burlas al fallar: de la más suave a la más pesada ---
const burlasAlto = [
  '🚀 ¡Te pasaste, cohete loco! ',
  '🪐 ¡Te pasaste de planeta, turista espacial! ',
  '🙄 ¡Muy alto! ¿Cuentas con los pies? ',
  '😂 ¡Te pasaste! Mi mascota adivina mejor. ',
  '🤡 ¡Muy alto! Hasta un meteorito acierta más. ',
  '💀 ¡Te pasaste! Ríndete, vergüenza de la galaxia. '
];
const burlasBajo = [
  '🐌 ¡Te quedaste corto, caracol espacial! ',
  '🌑 ¡Te quedaste corto, dormilón lunar! ',
  '🙄 ¡Muy bajo! ¿Se te acabó el combustible? ',
  '😂 ¡Te quedaste corto! Mi abuela lanza mejor. ',
  '🤡 ¡Muy bajo! Hasta una piedra lunar acierta. ',
  '💀 ¡Te quedaste corto! Ríndete, desastre galáctico. '
];

console.log('(DEBUG) Número secreto:', numeroSecreto);

// --- Mostrar un mensaje en la página ---
function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

// --- Pista de cercanía ---
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);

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
function elegirBurla(burlas) {
  let posicion = intentos - 1;

  // Si ya no quedan burlas nuevas, se repite la más pesada
  if (posicion >= burlas.length) {
    posicion = burlas.length - 1;
  }

  return burlas[posicion];
}

// --- Al ganar: el platillo deja al alien y baila (a veces guiña el ojo) ---
function mostrarAlien() {
  if (Math.random() < 0.5) {
    alien.className = 'alien-baila';
  } else {
    alien.className = 'alien-baila alien-guina';
  }
}

// --- Función principal ---
function verificarIntento() {
  let valor = Number(inputIntento.value);

  // Validar entrada
  if (isNaN(valor) || valor < 1 || valor > 100) {
    mostrarMensaje('🙄 ¡Del 1 al 100, genio terrícola!', colorAviso);
    return;
  }

  // Incrementar contador
  intentos++;
  contador.textContent = 'Intentos: ' + intentos;

  // Agregar al historial
  historialIntentos.push(valor);
  historial.textContent = 'Historial: ' + historialIntentos.join(', ');

  // Comparar con el número secreto
  if (valor === numeroSecreto) {
    mostrarMensaje('🎉 ¡Era el ' + numeroSecreto + '! ¿Hiciste trampa, verdad?', colorCorrecto);
    btnAdivinar.disabled = true;
    btnReiniciar.style.display = 'inline-block';
    // Celebración visual: la tarjeta brilla verde
    tarjeta.style.borderColor = bordeGanar;
    tarjeta.style.boxShadow = sombraGanar;
    mostrarAlien();
    guardarPuntaje();
    // El panel sale cuando el alien ya bailó un poco
    esperaRanking = setTimeout(abrirRanking, 5500);
  } else if (valor > numeroSecreto) {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje(elegirBurla(burlasAlto) + pista, colorMuyAlto);
  } else {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje(elegirBurla(burlasBajo) + pista, colorMuyBajo);
  }

  // Limpiar input y enfocar
  inputIntento.value = '';
  inputIntento.focus();
}

// --- Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  historialIntentos = [];

  contador.textContent = 'Intentos: 0';
  historial.textContent = 'Historial: ';
  mostrarMensaje('😜 ¡Otro número escondido! ¿Listo para fallar?', colorBienvenida);

  btnAdivinar.disabled = false;
  btnReiniciar.style.display = 'none';
  inputIntento.value = '';
  inputIntento.focus();

  // Resetear celebración visual
  tarjeta.style.borderColor = bordeNormal;
  tarjeta.style.boxShadow = sombraNormal;
  alien.className = '';
  cerrarRanking();

  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Leer los puntajes guardados en el navegador ---
function leerRanking() {
  return JSON.parse(localStorage.getItem('ranking')) || [];
}

// --- Guardar el puntaje y dejar solo los 5 mejores ---
function guardarPuntaje() {
  let ranking = leerRanking();
  ranking.push({ nombre: nombreJugador, intentos: intentos });

  // Menos intentos va primero
  ranking.sort(function(a, b) {
    return a.intentos - b.intentos;
  });

  localStorage.setItem('ranking', JSON.stringify(ranking.slice(0, 5)));
}

// --- Crear una celda de la tabla ---
function crearCelda(texto) {
  let celda = document.createElement('td');
  celda.textContent = texto;
  return celda;
}

// --- Escribir los puntajes en la tabla ---
function mostrarRanking() {
  let ranking = leerRanking();
  filasRanking.textContent = '';

  if (ranking.length === 0) {
    tablaRanking.style.display = 'none';
    rankingVacio.style.display = 'block';
    return;
  }

  tablaRanking.style.display = 'table';
  rankingVacio.style.display = 'none';

  for (let i = 0; i < ranking.length; i++) {
    let fila = document.createElement('tr');
    let celdaNombre = crearCelda(ranking[i].nombre);
    celdaNombre.className = 'nombre';

    // El primer puesto es abducido por una copia del platillo
    if (i === 0) {
      let rayo = document.createElement('div');
      rayo.className = 'rayo-ranking';
      fila.className = 'primero';
      celdaNombre.append(rayo, document.querySelector('.platillo').cloneNode(true));
    }

    fila.append(crearCelda(i + 1), celdaNombre, crearCelda(ranking[i].intentos));
    filasRanking.append(fila);
  }
}

// --- Abrir y cerrar el panel ---
function abrirRanking() {
  mostrarRanking();
  panelRanking.className = 'abierto';
  panelRanking.inert = false;
}

function cerrarRanking() {
  clearTimeout(esperaRanking);
  panelRanking.className = '';
  panelRanking.inert = true;
}

// --- Crear los granos de polvo del efecto Thanos ---
function crearPolvo() {
  for (let i = 0; i < 350; i++) {
    let grano = document.createElement('span');
    let posicion = Math.random() * 100;

    grano.className = 'grano grano-' + (i % 3);
    grano.style.left = posicion + '%';
    grano.style.top = Math.random() * 100 + '%';
    // Los granos de la izquierda vuelan primero
    grano.style.animationDelay = 0.2 + posicion / 100 * 1.1 + 's';
    polvo.appendChild(grano);
  }
}

// --- Crear el nombre del jugador en otro color ---
function crearNombre() {
  let nombre = document.createElement('span');
  nombre.className = 'nombre';
  nombre.textContent = nombreJugador;
  return nombre;
}

// --- Quitar la bienvenida y empezar a jugar ---
function entrarAlJuego() {
  nombreJugador = inputNombre.value.trim();

  // Sin nombre no se entra
  if (nombreJugador === '') {
    avisoNombre.style.color = colorAviso;
    avisoNombre.textContent = '🙄 ¿Sin nombre? ¡Qué cobarde, terrícola!';
    inputNombre.focus();
    return;
  }

  mostrarMensaje('👽 ¡Hola, ', colorBienvenida);
  mensaje.append(crearNombre(), '! ¿Vienes a perder?');

  jugador.textContent = 'Jugador: ';
  jugador.append(crearNombre());
  avisoNombre.textContent = '';

  // Se desintegra la bienvenida y se activa el juego
  crearPolvo();
  bienvenida.className = 'desintegrar';
  bienvenida.inert = true;
  tarjeta.inert = false;
  inputIntento.focus();

  // Cuando termina la animación, se borra lo que ya no se usa
  esperaBienvenida = setTimeout(function() {
    bienvenida.style.display = 'none';
    polvo.textContent = '';
  }, 3000);
}

// --- Volver a la bienvenida con una partida nueva ---
function cambiarJugador() {
  reiniciarJuego();
  nombreJugador = '';
  inputNombre.value = '';

  // Por si la bienvenida todavía se estaba desintegrando
  clearTimeout(esperaBienvenida);
  polvo.textContent = '';

  bienvenida.className = '';
  bienvenida.style.display = 'flex';
  bienvenida.inert = false;
  tarjeta.inert = true;
  inputNombre.focus();
}

// --- Conectar eventos ---
btnEntrar.addEventListener('click', entrarAlJuego);
inputNombre.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter') {
    entrarAlJuego();
  }
});
btnAdivinar.addEventListener('click', verificarIntento);
btnReiniciar.addEventListener('click', reiniciarJuego);
btnCerrarRanking.addEventListener('click', cerrarRanking);
btnCambiar.addEventListener('click', cambiarJugador);
btnRanking.addEventListener('click', abrirRanking);

// --- Enter también funciona (menos cuando ya ganaste) ---
inputIntento.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter' && !btnAdivinar.disabled) {
    verificarIntento();
  }
});

// --- Mensaje inicial ---
mostrarMensaje('👽 ¡Hola, terrícola! ¿Vienes a perder?', colorBienvenida);
