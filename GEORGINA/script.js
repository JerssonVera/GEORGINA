// Lista de frases halagadoras sobre Georgina 🌹
const messages = [
  "Georgina, la más bella del universo 💫",
  "Georgina, tu sonrisa ilumina mis días ☀️",
  "Georgina, tu mirada detiene el tiempo 💖",
  "Georgina, cada latido lleva tu nombre 💘",
  "Georgina, eres poesía en movimiento ✨",
  "Georgina, belleza que enamora sin esfuerzo 🌹",
  "Georgina, tu voz es música para el alma 🎶",
  "Georgina, tu presencia hace el mundo más bonito 💕",
  "Georgina, la perfección tiene tu nombre 🌷",
  "Georgina, cada segundo contigo es magia 🦋"
];

// Función que crea una burbuja de texto con un mensaje aleatorio
function createTextBubble() {
  const bubble = document.createElement("div");
  bubble.className = "text-bubble";
  bubble.innerText = messages[Math.floor(Math.random() * messages.length)];

  const left = Math.random() * 80 + 10;
  const top = Math.random() * 80 + 10;
  bubble.style.left = left + "vw";
  bubble.style.top = top + "vh";

  const container = document.getElementById("bubbles-text");
  container.appendChild(bubble);

  setTimeout(() => {
    const rect = bubble.getBoundingClientRect();
    if (rect.right > window.innerWidth) bubble.style.left = `${window.innerWidth - rect.width - 10}px`;
    if (rect.bottom > window.innerHeight) bubble.style.top = `${window.innerHeight - rect.height - 10}px`;
    if (rect.left < 0) bubble.style.left = "10px";
    if (rect.top < 0) bubble.style.top = "10px";
  }, 10);

  setTimeout(() => {
    bubble.remove();
  }, 8000);
}

// Llamamos a la función cada medio segundo
setInterval(createTextBubble, 500);
