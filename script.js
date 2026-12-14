/* ============ PERSONALIZA AQUÍ ============ */
const CONFIG = {
  tuNombre: "TU NOMBRE",   // <- cambia esto por tu nombre
  mensaje:
    "Sé que llegué tarde, pero no quise dejar pasar tu día sin decirte que eres una persona especial. " +
    "Gracias por ser tan linda amiga. ¡Que la pases hermoso, Ramna!"
};
/* ========================================== */

const $ = (id) => document.getElementById(id);
const audio = $("audio");
const canvas = $("confetti");
const ctx = canvas.getContext("2d");

/* ---------- Confeti ---------- */
const colores = ["#ff2d87", "#ffb703", "#2ec4b6", "#fff4e0", "#ff7b00"];
let piezas = [];

function ajustarCanvas() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
addEventListener("resize", ajustarCanvas);
ajustarCanvas();

function lanzarConfeti(cantidad = 160) {
  for (let i = 0; i < cantidad; i++) {
    piezas.push({
      x: innerWidth / 2,
      y: innerHeight * 0.55,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 16 - 4,
      w: 6 + Math.random() * 8,
      h: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.4,
      color: colores[Math.floor(Math.random() * colores.length)]
    });
  }
  if (piezas.length === cantidad) animar();
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  piezas.forEach((p) => {
    p.vy += 0.28;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  piezas = piezas.filter((p) => p.y < canvas.height + 30);
  if (piezas.length) requestAnimationFrame(animar);
  else ctx.clearRect(0, 0, canvas.width, canvas.height);
}

/* ---------- Pétalos / flores cayendo ---------- */
function crearPetalos() {
  const items = ["🌼", "🌸", "✨", "🎈", "🌺"];
  const cont = $("petalos");
  for (let i = 0; i < 22; i++) {
    const el = document.createElement("span");
    el.className = "petalo";
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = 14 + Math.random() * 20 + "px";
    el.style.animationDuration = 9 + Math.random() * 11 + "s";
    el.style.animationDelay = -Math.random() * 15 + "s";
    cont.appendChild(el);
  }
}

/* ---------- Efecto de escritura ---------- */
function escribir(texto, destino, velocidad = 38) {
  let i = 0;
  (function paso() {
    if (i <= texto.length) {
      destino.textContent = texto.slice(0, i++);
      setTimeout(paso, velocidad);
    }
  })();
}

/* ---------- Abrir sorpresa ---------- */
$("abrir").addEventListener("click", () => {
  $("intro").classList.add("cerrado");
  $("contenido").classList.remove("oculto");
  $("contenido").classList.add("visible");

  audio.volume = 0.6;
  audio.play().then(() => {
    $("musica-btn").hidden = false;
  }).catch(() => {
    // Si no hay musica.mp3 o el navegador la bloquea, la página sigue funcionando
    $("musica-btn").hidden = true;
  });

  crearPetalos();
  setTimeout(() => lanzarConfeti(220), 500);
  setTimeout(() => escribir(CONFIG.mensaje, $("escribiendo")), 1200);
  $("firma").textContent = "Con cariño, " + CONFIG.tuNombre + " 💛";
});

/* ---------- Botones ---------- */
$("otra").addEventListener("click", () => lanzarConfeti(200));

$("musica-btn").addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    $("musica-btn").textContent = "🔊";
  } else {
    audio.pause();
    $("musica-btn").textContent = "🔇";
  }
});

// Confeti al tocar la foto
$("foto").addEventListener("click", () => lanzarConfeti(120));
