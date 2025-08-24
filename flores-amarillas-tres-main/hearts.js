// Hearts.js - Corazones flotantes encima del fondo

const canvas = document.getElementById("hearts-canvas");
const ctx = canvas.getContext("2d");

// Ajusta tamaño al viewport
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Array para almacenar los corazones
const hearts = [];

// Crear un corazón
function createHeart() {
  hearts.push({
    x: Math.random() * canvas.width,
    y: canvas.height + 10,
    size: 10 + Math.random() * 20,
    speed: 0.5 + Math.random() * 1.5,
    alpha: 0.3 + Math.random() * 0.7,
  });
}

// Dibujar un corazón
function drawHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 20, size / 20);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(0, -3, -5, -5, -5, -10);
  ctx.bezierCurveTo(-5, -15, 0, -15, 0, -12);
  ctx.bezierCurveTo(0, -15, 5, -15, 5, -10);
  ctx.bezierCurveTo(5, -5, 0, -3, 0, 0);
  ctx.fill();
  ctx.restore();
}

// Animación
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height); // solo limpiar canvas, transparente
  hearts.forEach((heart, index) => {
    heart.y -= heart.speed;
    drawHeart(heart.x, heart.y, heart.size, heart.alpha);

    // eliminar corazón cuando sale de la pantalla
    if (heart.y + heart.size < 0) {
      hearts.splice(index, 1);
    }
  });

  // Generar nuevos corazones aleatoriamente
  if (hearts.length < 30 && Math.random() < 0.05) {
    createHeart();
  }

  requestAnimationFrame(animate);
}

animate();
