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

// --- Variables del juego ---
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let historialIntentos = [];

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
  } else if (valor > numeroSecreto) {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje('🚀 ¡Te pasaste, cohete loco! ' + pista, colorMuyAlto);
  } else {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje('🐌 ¡Te quedaste corto, caracol espacial! ' + pista, colorMuyBajo);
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

  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Conectar eventos ---
btnAdivinar.addEventListener('click', verificarIntento);
btnReiniciar.addEventListener('click', reiniciarJuego);

// --- Enter también funciona (menos cuando ya ganaste) ---
inputIntento.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter' && !btnAdivinar.disabled) {
    verificarIntento();
  }
});

// --- Mensaje inicial ---
mostrarMensaje('👽 ¡Hola, terrícola! ¿Vienes a perder?', colorBienvenida);
