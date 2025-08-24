const night = document.querySelector('.night');

// Animación de movimiento suave para estrellas
const style = document.createElement('style');
style.innerHTML = `
@keyframes floatStars {
  0% { transform: translateY(0px) translateX(0px);}
  50% { transform: translateY(-10px) translateX(5px);}
  100% { transform: translateY(0px) translateX(0px);}
}

@keyframes floatGlow {
  0% { transform: translateY(0px) translateX(0px);}
  50% { transform: translateY(-50px) translateX(30px);}
  100% { transform: translateY(0px) translateX(0px);}
}
`;
document.head.appendChild(style);

// Estrellas pequeñas y medianas
for (let i = 0; i < 100; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  const sizeClass = ['star--small','star--medium','star--large'][Math.floor(Math.random()*3)];
  star.classList.add(sizeClass);
  star.style.top = Math.random() * 100 + '%';
  star.style.left = Math.random() * 100 + '%';
  const twinkleDuration = 1.5 + Math.random() * 2; // duración entre 1.5s y 3.5s
  const floatDuration = 3 + Math.random() * 3;     // duración entre 3s y 6s
  star.style.animation = `twinkle ${twinkleDuration}s infinite ease-in-out, floatStars ${floatDuration}s infinite ease-in-out`;
  star.style.animationDelay = Math.random() * 5 + 's';
  night.appendChild(star);
}

// Luces grandes flotantes
for (let i = 0; i < 10; i++) {
  const glow = document.createElement('div');
  glow.classList.add('glow');
  glow.style.top = Math.random() * 100 + '%';
  glow.style.left = Math.random() * 100 + '%';
  const moveDuration = 10 + Math.random() * 10; // duración entre 10s y 20s
  const colorDelay = Math.random() * 10;         // para el cambio de color
  glow.style.animation = `floatGlow ${moveDuration}s infinite alternate ease-in-out, colorChange 10s ${colorDelay}s infinite alternate`;
  night.appendChild(glow);
}

var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Lista de subtítulos con los tiempos exactos en segundos
var lyricsData = [
  { text: "You are my church, you are my place of worship", time: 18 },
  { text: "I heard you're the plug, can I be the circuit?", time: 22.6 },
  { text: "When I got court, I hope that you're the verdict", time: 27 },
  { text: "When you're around, my insides turn inverted", time: 30.9 },
  { text: "My blood starts to rush when I see you, darling", time: 34.8 },
  { text: "I know you're nearby and I know your purpose", time: 39.2 },
  { text: "Take one look at you, you're Heaven's incarnate", time: 43.8 },
  { text: "What is this spell, baby? Please show some mercy", time: 47.7 },
  { text: "Melting like an ice cream", time: 51.5 },
  { text: "when you smileeEeeEee", time: 57.7 },
  { text: "Melting, you're a daydream", time: 68.2 },
  { text: "stay a whileeeEeee", time: 74.6 },
  { text: "I pray that I can learn to be funny", time: 85.5 },
  { text: "I'm watching every stand-up comedy", time: 89.8 },
  { text: "Just hoping that it'll rub off on me", time: 93.7 },
  { text: "So you'll smile at everything I say", time: 97.8 },
  { text: "You got some soft lips and some pearly whites", time: 101.9 },
  { text: "I wanna touch them in the dead of night", time: 106.2 },
  { text: "Your smile ignites just like a candlelight", time: 110.7 },
  { text: "Then somehow I know everything's alright", time: 114.9 },
  { text: "Melting like an ice cream", time: 118.3 },
  { text: "when you smileeEeeEee", time: 124.8 },
  { text: "Melting, you're a daydream", time: 135 },
  { text: "stay a whileeeEeee", time: 141.2 },
  { text: "i love so much", time: 150 },
];

// Estilos iniciales para transiciones suaves
lyrics.style.transition = "opacity 0.6s ease, transform 0.6s ease";
lyrics.style.opacity = 0;
lyrics.style.transform = "translateY(20px)";

var lastLineIndex = -1;

// Función para actualizar los subtítulos
function updateLyrics() {
  var time = audio.currentTime;
  var currentLineIndex = -1;

  for (var i = 0; i < lyricsData.length; i++) {
    var line = lyricsData[i];
    var nextLine = lyricsData[i + 1];
    if (time >= line.time && (!nextLine || time < nextLine.time)) {
      currentLineIndex = i;
      break;
    }
  }

  if (currentLineIndex !== -1 && currentLineIndex !== lastLineIndex) {
    // Efecto de fade + slide
    lyrics.style.opacity = 0;
    lyrics.style.transform = "translateY(20px)";

    setTimeout(() => {
      lyrics.innerHTML = lyricsData[currentLineIndex].text;
      lyrics.style.opacity = 1;
      lyrics.style.transform = "translateY(0px)";
    }, 100);

    lastLineIndex = currentLineIndex;
  }
}

// Actualización frecuente para mantener fluidez
setInterval(updateLyrics, 50);

// Función para ocultar título suavemente
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.transition = "opacity 3s";
  titulo.style.opacity = 0;
  setTimeout(() => {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);

// Opcional: efecto tipo karaoke que ilumina progresivamente la línea
function karaokeEffect() {
  if (lastLineIndex === -1) return;
  // Aquí se podría agregar un span por palabra y usar clip-path o width para "iluminar"
  // Esto se puede implementar más adelante si quieres el efecto visual exacto
}

function createParticle() {
  const container = document.querySelector(".particle-container");
  const particle = document.createElement("div");
  particle.classList.add("particle");

  const startX = Math.random() * window.innerWidth;
  particle.style.left = `${startX}px`;
  particle.style.bottom = `0px`;
  particle.style.setProperty('--x', `${(Math.random() - 0.5) * 100}px`);

  const duration = 4000 + Math.random() * 2000; // más lento para flotar suavemente
  particle.style.animationDuration = `${duration}ms`;

  container.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, duration);
}

setInterval(createParticle, 200);
