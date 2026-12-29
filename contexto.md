# Contexto del proyecto: El Alien Burlón

## 1. El proyecto
- Es un juego web de adivinar un número secreto del 1 al 100, hecho con HTML, CSS y JavaScript, sin librerías ni imágenes: el alien y el platillo son dibujos SVG animados con CSS.
- Empieza con una bienvenida a pantalla completa que pide el nombre. Sin nombre no se entra; al entrar, se desintegra en polvo.
- El jugador lanza un número con el botón o Enter. Cada fallo muestra una burla, que dice si se pasó o se quedó corto, y una de cuatro pistas de cercanía. Las burlas se ponen más pesadas con los intentos.
- Al acertar, un platillo deja a un alien que baila y a veces guiña el ojo. Después sale un panel lateral con los 5 mejores puntajes, de menos a más intentos, que no se borran al recargar.
- Arriba se ven el nombre del jugador, un botón para ver el ranking cuando quiera y otro para cambiar de jugador.

## 2. Sobre mí
- Soy estudiante principiante de un curso de desarrollo web.
- Ya sé usar: let y const, if / else, funciones con parámetros y return, getElementById, textContent, style y addEventListener.
- Está en mi código y me lo explicaron, pero es nuevo para mí: for, listas de objetos, createElement, append, className, setTimeout y localStorage.

## 3. La temática
Un alien esconde su número favorito del 1 al 100.
Reta al jugador a encontrarlo y se ríe de él cada vez que falla. Si el jugador gana, dice que fue suerte o trampa.
Quien le habla al jugador es siempre el alien, que a veces lo llama «terrícola».

## 4. Voz
- Cómo habla: es El Bromista; se ríe de ti con chistes, como un amigo pesado.
- Evita: mensajes de más de 8 palabras (sin contar la pista), mensajes o botones sin emoji y fallos que no aclaren si te pasaste o te quedaste corto.
- Ejemplos: «🤫 ¡Escondí mi número y jamás lo encontrarás!», «🙄 ¡Muy alto! ¿Cuentas con los pies?» y «🎉 ¡Era el 50! ¿Hiciste trampa, verdad?»

## 5. Diseño
- Morado noche `#1B1035`: fondo y texto de los botones. Morado `#2E1C58`: fondo de los campos y del panel de ranking.
- Verde alien `#7CFF4F`: títulos, botones principales, mensaje y borde al ganar, y piel del alien.
- Rosa chicle `#FF4FA3`: nombre del jugador, borde de los campos y del panel, botón de otra ronda, mensaje «te pasaste» y platillo.
- Lila `#C7A8FF`: mensaje «te quedaste corto» y botones pequeños de arriba. Rosa claro `#FFB3D6`: avisos.
- Lila claro `#F4EEFF`: texto general y saludo. Lila suave `#D2C2F5`: subtítulo, historial y encabezados de la tabla.
- Tonos de apoyo: `#3C9A1E` y `#A82566` (sombras de botones), `#A4FF85` y `#FF7DBB` (botones al pasar el mouse), `#C9FFB5` (barriga del alien).
- Fuente: Bangers, de Google Fonts, también en botones y campos.
- Ambiente: caricatura espacial de colores planos y letra gruesa, oscura y desafiante. Ocupa toda la pantalla y el mensaje del alien es lo más grande del juego.

## 6. Decisiones (si no hay motivo, es que no lo dije)
- Temática: El Alien Burlón. Descarté Capitán Meteoro, Agujero Negro Glotón, Robot Guardián X-100 y Planeta Perdido.
- Voz: El Bromista. Descarté El Emperador Presumido y El Científico Loco.
- Diseño: pantalla completa en vez de tarjeta pequeña, para que se note a primera vista el cambio. Pedí mensajes más pequeños, y campo y botón más grandes.
- Bienvenida: pantalla completa que se desvanece con efecto Thanos. Descarté modal, drawer y dentro de la tarjeta.
- Ranking: drawer que sale solo al ganar, con el primer puesto abducido por un platillo. Descarté debajo del juego, modal, ventana nueva, corona y supernova. Luego sumé un botón, para verlo cuando yo quiera.
- Mejora propia: burlas que suben de tono, porque quería que se sintiera presión y hubiera más variedad al fallar. Descarté el alien impaciente y la alarma en la nave.

## 7. Reglas de trabajo para tus respuestas
- Responde en español y trabaja solo sobre mi código, sin cambiar nombres de variables, funciones ni id, y sin romper lo que ya funciona.
- Dame solo lo nuevo o lo que cambia, con archivo y lugar exacto; si cambia una función que ya existe, dámela completa. No uses librerías ni archivos nuevos, salvo que lo pida.
- Usa JavaScript sencillo y las constantes de color que ya existen en estilos.js. Si algo no está en mi lista, explícalo en una o dos líneas.
- Que todo se vea bien también en el celular. Al final, dime cómo probarlo en pasos cortos.
