/* =========================================================
   AI Risk Quest — Lógica del juego
   ========================================================= */

/* ---------- NEO, el personaje narrador (pixel art SVG) ----------
   Generamos el sprite una vez y lo inyectamos en todos los huecos.
*/
const NEO_SVG = `
<svg viewBox="0 0 56 80" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-label="NEO, inspector IA">
  <!-- pelo trasero -->
  <rect x="12" y="0"  width="32" height="6"  fill="#14224d"/>
  <rect x="8"  y="6"  width="40" height="22" fill="#14224d"/>
  <!-- cara -->
  <rect x="18" y="10" width="20" height="18" fill="#f4cfa3"/>
  <!-- flequillo -->
  <rect x="28" y="10" width="10" height="4"  fill="#14224d"/>
  <rect x="34" y="14" width="4"  height="2"  fill="#14224d"/>
  <!-- sombra mejilla -->
  <rect x="36" y="20" width="2"  height="6"  fill="#d4a577"/>
  <!-- ojos -->
  <rect x="22" y="18" width="3"  height="3"  fill="#14224d"/>
  <rect x="32" y="18" width="3"  height="3"  fill="#14224d"/>
  <!-- boca -->
  <rect x="26" y="24" width="6"  height="2"  fill="#a85a3a"/>
  <!-- cuello -->
  <rect x="24" y="28" width="10" height="3"  fill="#f4cfa3"/>
  <!-- chaqueta (torso) -->
  <rect x="10" y="31" width="36" height="22" fill="#1d6dcf"/>
  <!-- chaqueta - sombra exterior -->
  <rect x="10" y="31" width="3"  height="22" fill="#134a8e"/>
  <rect x="43" y="31" width="3"  height="22" fill="#134a8e"/>
  <!-- camiseta blanca centro -->
  <rect x="23" y="31" width="10" height="20" fill="#e8e8f0"/>
  <!-- rayas rojas camiseta -->
  <rect x="23" y="33" width="10" height="2"  fill="#d33333"/>
  <rect x="23" y="39" width="10" height="2"  fill="#d33333"/>
  <rect x="23" y="45" width="10" height="2"  fill="#d33333"/>
  <!-- bordes chaqueta interior -->
  <rect x="21" y="31" width="2"  height="20" fill="#134a8e"/>
  <rect x="33" y="31" width="2"  height="20" fill="#134a8e"/>
  <!-- brazos -->
  <rect x="6"  y="33" width="6"  height="20" fill="#1d6dcf"/>
  <rect x="44" y="33" width="6"  height="20" fill="#1d6dcf"/>
  <rect x="6"  y="33" width="2"  height="20" fill="#134a8e"/>
  <rect x="48" y="33" width="2"  height="20" fill="#134a8e"/>
  <!-- manos -->
  <rect x="6"  y="53" width="6"  height="4"  fill="#f4cfa3"/>
  <rect x="44" y="53" width="6"  height="4"  fill="#f4cfa3"/>
  <!-- pantalones -->
  <rect x="14" y="53" width="12" height="20" fill="#8b6914"/>
  <rect x="30" y="53" width="12" height="20" fill="#8b6914"/>
  <rect x="14" y="53" width="3"  height="20" fill="#6b4f0f"/>
  <rect x="39" y="53" width="3"  height="20" fill="#6b4f0f"/>
  <!-- zapatos -->
  <rect x="12" y="73" width="14" height="5"  fill="#f0f0f0"/>
  <rect x="30" y="73" width="14" height="5"  fill="#f0f0f0"/>
  <rect x="12" y="76" width="14" height="2"  fill="#c0c0c0"/>
  <rect x="30" y="76" width="14" height="2"  fill="#c0c0c0"/>
</svg>`;

document.querySelectorAll(".neo-sprite").forEach((el) => {
  el.innerHTML = NEO_SVG;
});


/* ---------- Datos: niveles de la pirámide ---------- */
const LEVELS = {
  1: {
    name: "Riesgo mínimo o nulo",
    color: "var(--c-level-1)",
    rule: "Sin obligaciones específicas",
    legal: "Reglamento (UE) 2024/1689",
    desc: "La base de la pirámide. La gran mayoría de sistemas de IA actuales. No tienen cargas obligatorias bajo el Reglamento, aunque se fomentan códigos de conducta voluntarios. Siempre deben cumplir la legislación general de seguridad de productos.",
    examples: ["Filtros de spam", "Videojuegos", "Recomendadores", "Asistentes simples"],
  },
  2: {
    name: "Riesgo de transparencia",
    color: "var(--c-level-2)",
    rule: "Deber de informar",
    legal: "Artículo 50",
    desc: "Sistemas con riesgo de suplantación o engaño. Quien los despliega debe informar de forma clara para que el usuario sepa que interactúa con una IA o que el contenido es sintético.",
    examples: ["Chatbots con personas", "Deepfakes (imagen, audio, vídeo)", "Voces clonadas", "Imágenes sintéticas"],
  },
  3: {
    name: "Alto riesgo",
    color: "var(--c-level-3)",
    rule: "Requisitos estrictos previos",
    legal: "Anexo III",
    desc: "Permitidos, pero pueden afectar gravemente la salud, seguridad o derechos fundamentales. Requieren gestión de riesgos, datos de calidad, documentación técnica y supervisión humana efectiva.",
    examples: ["Infraestructuras críticas (agua, luz, tráfico)", "Educación y evaluación", "Selección de personal", "Apoyo a tribunales", "Control fronterizo y asilo"],
  },
  4: {
    name: "Riesgo inaceptable",
    color: "var(--c-level-4)",
    rule: "PROHIBIDO",
    legal: "Artículo 5",
    desc: "Contravienen los valores de la Unión y los derechos fundamentales. El Artículo 5 las prohíbe directamente.",
    examples: ["Puntuación social (social scoring)", "Manipulación subliminal", "Scraping masivo de caras (CCTV/internet)", "Identificación biométrica en tiempo real en espacios públicos"],
  },
};

/* ---------- Datos: casos del juego ---------- */
const CASES = [
  { emoji: "🎬", text: "Una IA recomienda películas según tus gustos.",
    answer: 1, feedback: "Tiene bajo impacto sobre derechos o seguridad.",
    hint: "Piensa: ¿este sistema afecta a tu trabajo, salud o derechos?" },
  { emoji: "🎓", text: "Un chatbot atiende a estudiantes en una web universitaria.",
    answer: 2, feedback: "El usuario debe saber que está hablando con una IA.",
    hint: "Si interactúa con personas, ¿qué deberíamos avisar?" },
  { emoji: "🧑‍💼", text: "Una IA ayuda a seleccionar candidatos para un puesto de trabajo.",
    answer: 3, feedback: "Afecta al empleo y a las oportunidades personales.",
    hint: "El empleo es un ámbito muy sensible 👀" },
  { emoji: "📝", text: "Una IA evalúa exámenes y decide si un alumno supera una asignatura.",
    answer: 3, feedback: "La educación es un ámbito sensible.",
    hint: "Recuerda los ámbitos sensibles de la pirámide." },
  { emoji: "🖼️", text: "Una IA genera una imagen falsa de una persona pública.",
    answer: 2, feedback: "El contenido sintético debe identificarse claramente.",
    hint: "Contenido generado = ¿qué obligación hay?" },
  { emoji: "📊", text: "Un sistema público asigna puntuaciones sociales a ciudadanos.",
    answer: 4, feedback: "La puntuación social está prohibida.",
    hint: "Esto es de las prácticas que la UE NO permite." },
  { emoji: "🚦", text: "Una IA se usa para gestionar el tráfico de una ciudad.",
    answer: 3, feedback: "Puede afectar a infraestructuras críticas y seguridad.",
    hint: "Infraestructuras críticas = piénsalo bien." },
  { emoji: "📧", text: "Un filtro automático elimina correos spam.",
    answer: 1, feedback: "Es una aplicación común con bajo riesgo.",
    hint: "Cosa de cada día, ¿supone algún peligro real?" },
  { emoji: "🗣️", text: "Una herramienta clona la voz de un político y le hace decir frases que nunca dijo.",
    answer: 2, feedback: "Es una ultrasuplantación (deepfake) de audio: el Art. 50 obliga a revelar que el contenido es generado por IA.",
    hint: "Voz sintética que se parece a una persona real…" },
  { emoji: "👁️", text: "La policía usa cámaras con reconocimiento facial en tiempo real en una plaza llena de gente, sin causa justificada.",
    answer: 4, feedback: "Identificación biométrica remota en tiempo real en espacios públicos: prohibida salvo excepciones muy concretas (Art. 5).",
    hint: "Cámaras + reconocimiento + tiempo real + sin causa…" },
  { emoji: "🛂", text: "Una IA evalúa el riesgo de seguridad de personas que solicitan asilo en una frontera.",
    answer: 3, feedback: "Control fronterizo y migración figuran en el Anexo III: alto riesgo, requiere supervisión humana.",
    hint: "Frontera + asilo + IA = ámbito sensible." },
];

/* ---------- Diálogos de NEO ---------- */
const NEO_CORRECT = [
  "¡Bien hecho! 🎯",
  "¡Crack! Sigues mi ritmo 💪",
  "¡Eso es! Bordándolo ✨",
  "¡Perfecto! ⭐",
  "¡Otra para la saca! 🚀",
];
const NEO_WRONG = [
  "¡Casi! No pasa nada, aprendemos 💡",
  "Uy… revisa la pirámide 👀",
  "No era esa, ¡seguimos! 🔄",
  "Tranqui, queda mucho juego 🎮",
];
const NEO_STREAK = [
  null, null,
  "¡Racha de 3! 🔥",
  "¡4 seguidas! Imparable 🚀",
  "¡5 EN LÍNEA! Combo legendario 👑",
];
const NEO_LEVEL_INTRO = {
  1: "La base de todo: la mayoría de IAs viven aquí. Sin obligaciones específicas, solo códigos voluntarios 😎",
  2: "Si una IA habla contigo o genera contenido falso, el Art. 50 dice: avisa siempre 🗣️",
  3: "Aquí están los ámbitos sensibles del Anexo III. Requieren supervisión humana real 👀",
  4: "El Art. 5 lo deja claro: estas prácticas la UE las prohíbe sin negociación 🚫",
};

/* ---------- Estado ---------- */
const state = {
  currentCase: 0,
  score: 0,
  streak: 0,
  answered: false,
};

/* Frase aleatoria de un array */
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

/* Cambia el texto del bocadillo de NEO en el juego con animación */
function neoSay(text) {
  const bubble = document.getElementById("neo-bubble-game");
  if (!bubble) return;
  bubble.style.animation = "none";
  void bubble.offsetWidth;
  bubble.style.animation = "bubblePop 0.4s ease both";
  bubble.innerHTML = text;
}

/* ---------- Helpers de navegación ---------- */
function goTo(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (screenId === "game") resetGame();
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => goTo(btn.dataset.go));
});

/* =========================================================
   PIRÁMIDE INTERACTIVA
   ========================================================= */
const levelCard = document.getElementById("level-card");

document.querySelectorAll(".tier").forEach((el) => {
  const open = () => openLevel(el);
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });
});

function openLevel(el) {
  const lvl = el.dataset.level;
  const data = LEVELS[lvl];

  document.querySelectorAll(".tier").forEach((p) => p.classList.remove("active"));
  el.classList.add("active");

  levelCard.classList.remove("hidden");
  levelCard.style.borderLeftColor = data.color;
  levelCard.innerHTML = `
    <div class="neo-mini-row">
      <div class="neo-sprite neo-xs"></div>
      <div class="neo-bubble neo-bubble-mini">${NEO_LEVEL_INTRO[lvl]}</div>
    </div>
    <div class="level-head">
      <h4>${data.name}</h4>
      <span class="level-rule rule-${lvl}">${data.rule}</span>
    </div>
    <p>${data.desc}</p>
    <div class="examples-mini">
      ${data.examples.map((ex) => `<span class="chip">${ex}</span>`).join("")}
    </div>
    <div class="level-legal">📘 Base legal: <strong>${data.legal}</strong></div>
  `;
  // Inyectar sprite en el clon nuevo
  levelCard.querySelector(".neo-sprite").innerHTML = NEO_SVG;
  // Forzar re-animación
  levelCard.style.animation = "none";
  void levelCard.offsetWidth;
  levelCard.style.animation = "";
}

/* =========================================================
   JUEGO
   ========================================================= */
const caseEmoji   = document.getElementById("case-emoji");
const caseText    = document.getElementById("case-text");
const answersGrid = document.getElementById("answers-grid");
const feedbackEl  = document.getElementById("feedback");
const nextBtn     = document.getElementById("next-btn");
const progressFill= document.getElementById("progress-fill");
const scoreEl     = document.getElementById("score");
const stepEl      = document.getElementById("game-step");

const streakEl = document.getElementById("streak");
const streakPill = document.getElementById("streak-pill");

function resetGame() {
  state.currentCase = 0;
  state.score = 0;
  state.streak = 0;
  state.answered = false;
  scoreEl.textContent = "0";
  streakEl.textContent = "0";
  streakPill.classList.remove("on");
  showCase();
}

function showCase() {
  state.answered = false;
  const c = CASES[state.currentCase];

  caseEmoji.textContent = c.emoji;
  caseText.textContent  = c.text;

  // NEO da una pista contextual
  neoSay(`<strong>Caso ${state.currentCase + 1}:</strong> ${c.hint}`);

  // Reset visual de los botones
  document.querySelectorAll(".answer-btn").forEach((b) => {
    b.disabled = false;
    b.classList.remove("correct", "wrong");
  });

  feedbackEl.classList.add("hidden");
  feedbackEl.innerHTML = "";
  nextBtn.classList.add("hidden");

  stepEl.textContent = `${state.currentCase + 1}/${CASES.length}`;
  const pct = (state.currentCase / CASES.length) * 100;
  progressFill.style.width = pct + "%";

  // Re-animar tarjeta
  const card = document.getElementById("game-card");
  card.style.animation = "none";
  void card.offsetWidth;
  card.style.animation = "";
}

/* Lanza una animación de "+10" flotando sobre la tarjeta */
function popPoints(text, isOk) {
  const pop = document.getElementById("points-pop");
  pop.textContent = text;
  pop.classList.toggle("ok", isOk);
  pop.classList.toggle("err", !isOk);
  pop.classList.remove("show");
  void pop.offsetWidth;
  pop.classList.add("show");
}

/* Click en una respuesta */
document.querySelectorAll(".answer-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (state.answered) return;
    state.answered = true;

    const chosen = parseInt(btn.dataset.answer, 10);
    const c = CASES[state.currentCase];
    const isCorrect = chosen === c.answer;

    // Marcar visual
    document.querySelectorAll(".answer-btn").forEach((b) => (b.disabled = true));
    if (isCorrect) {
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
      // Resaltar la correcta
      document.querySelector(`.answer-btn[data-answer="${c.answer}"]`).classList.add("correct");
    }

    // Puntos + racha
    if (isCorrect) {
      state.score += 10;
      state.streak += 1;
      scoreEl.textContent = state.score;
      streakEl.textContent = state.streak;
      streakPill.classList.toggle("on", state.streak >= 2);
      popPoints("+10", true);
      // NEO comenta — mensaje especial si hay racha alta
      const streakMsg = NEO_STREAK[state.streak];
      neoSay(streakMsg || pick(NEO_CORRECT));
    } else {
      state.streak = 0;
      streakEl.textContent = "0";
      streakPill.classList.remove("on");
      popPoints("✗", false);
      // Vibración de la tarjeta
      document.getElementById("game-card").classList.add("shake");
      setTimeout(() => document.getElementById("game-card").classList.remove("shake"), 450);
      neoSay(pick(NEO_WRONG));
    }

    // Feedback
    feedbackEl.classList.remove("hidden");
    feedbackEl.classList.toggle("ok", isCorrect);
    feedbackEl.classList.toggle("err", !isCorrect);
    feedbackEl.innerHTML = `
      <h4>${isCorrect ? "✅ ¡Correcto!" : "❌ No es correcto"}</h4>
      <p>${isCorrect ? c.feedback : `La respuesta correcta era <strong>${LEVELS[c.answer].name}</strong>. ${c.feedback}`}</p>
    `;

    nextBtn.classList.remove("hidden");
    // Avanzar progreso a la posición tras esta respuesta
    const pct = ((state.currentCase + 1) / CASES.length) * 100;
    progressFill.style.width = pct + "%";
  });
});

/* Siguiente caso o resultado final */
nextBtn.addEventListener("click", () => {
  state.currentCase++;
  if (state.currentCase >= CASES.length) {
    showResult();
  } else {
    showCase();
  }
});

/* =========================================================
   RESULTADO FINAL
   ========================================================= */
function showResult() {
  const finalScoreEl = document.getElementById("final-score");
  const badgeEl      = document.getElementById("result-badge");
  const titleEl      = document.getElementById("result-title");
  const emojiEl      = document.getElementById("result-emoji");
  const msgEl        = document.getElementById("result-message");

  finalScoreEl.textContent = state.score;
  // Actualizar el denominador (puede haber casos extra)
  const totalPts = CASES.length * 10;
  const denom = document.querySelector(".result-score");
  if (denom) denom.innerHTML = `Puntuación: <span id="final-score">${state.score}</span> / ${totalPts}`;

  let badge, msg, emoji, title;
  const ratio = state.score / totalPts;
  if (ratio < 0.5) {
    badge = "Aprendiz IA";
    emoji = "🌱";
    title = "¡Buen primer paso!";
    msg = "Has empezado a entender el Reglamento (UE) 2024/1689. Repasa la pirámide y vuelve a intentarlo.";
  } else if (ratio < 0.85) {
    badge = "Inspector IA en prácticas";
    emoji = "🛡️";
    title = "¡Vas por buen camino!";
    msg = "Distingues bien la mayoría de niveles. Recuerda el Art. 5, Art. 50 y el Anexo III.";
  } else {
    badge = "Inspector IA experto";
    emoji = "🏆";
    title = "¡Misión completada con honores!";
    msg = "Dominas el enfoque proporcional al riesgo del Reglamento (UE) 2024/1689.";
  }

  badgeEl.textContent = badge;
  emojiEl.textContent = emoji;
  titleEl.textContent = title;
  msgEl.textContent   = msg;

  goTo("result");
}

/* Botón "Jugar otra vez" */
document.getElementById("play-again").addEventListener("click", () => goTo("game"));
