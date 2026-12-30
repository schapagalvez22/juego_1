// === COLORES DEL JUEGO - El Alien Burlón ===
// Este archivo centraliza los colores que JavaScript cambia durante la partida.
// Las constantes se pueden usar en script.js porque este archivo se carga primero en index.html.

// --- Colores de los mensajes ---
const colorBienvenida = '#F4EEFF'; // Color del saludo inicial y del mensaje al reiniciar.
const colorAviso = '#FFB3D6'; // Color de los avisos, por ejemplo, cuando falta el nombre.
const colorCorrecto = '#7CFF4F'; // Verde para el mensaje de victoria.
const colorMuyAlto = '#FF4FA3'; // Rosa para indicar que el intento fue demasiado alto.
const colorMuyBajo = '#C7A8FF'; // Lila para indicar que el intento fue demasiado bajo.

// --- Tarjeta normal (iguales a los de .game-card en styles.css) ---
const bordeNormal = '#1B1035'; // Color del borde antes de ganar o después de reiniciar.
const sombraNormal = 'inset 0 0 0 rgba(124, 255, 79, 0)'; // Sombra transparente: la tarjeta no brilla.

// --- Tarjeta cuando ganas ---
const bordeGanar = '#7CFF4F'; // Borde verde que destaca la victoria.
const sombraGanar = 'inset 0 0 80px rgba(124, 255, 79, 0.45)'; // Brillo verde por dentro de la tarjeta.
