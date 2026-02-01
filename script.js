const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const area = document.getElementById("btnArea");

let yesScale = 1;

function moveNoButton() {
  const areaRect = area.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 10;

  const maxX = areaRect.width - btnRect.width - padding;
  const maxY = areaRect.height - btnRect.height - padding;

  // Evita valores negativos
  const randomX = Math.max(0, Math.random() * maxX);
  const randomY = Math.max(0, Math.random() * maxY);

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  // Asegura que el botón NO no crezca
  noBtn.style.transform = "scale(1)";

  // Solo el botón YES crece
  yesScale = Math.min(yesScale + 0.15, 2.6);
  yesBtn.style.transform = `scale(${yesScale})`;
}

// El botón NO huye siempre
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

// Botón YES → CONFETI + REDIRECCIÓN
yesBtn.addEventListener("click", () => {
  confetti({
    particleCount: 120,
    spread: 90,
    origin: { y: 0.6 }
  });

  confetti({
    particleCount: 80,
    angle: 60,
    spread: 70,
    origin: { x: 0 }
  });

  confetti({
    particleCount: 80,
    angle: 120,
    spread: 70,
    origin: { x: 1 }
  });

  setTimeout(() => {
    window.location.href = "yes.html";
  }, 900);
});
