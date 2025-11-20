const state = {
  currentPlayer: 1,
  turn: 1,
  bulletPosition: null,
  currentChamber: 1,
  gameOver: false,
  firedSlots: []
};

const elements = {
  statusMessage: null,
  currentPlayer: null,
  turnCounter: null,
  shootBtn: null,
  resetBtn: null,
  cylinderSlots: []
};

function iniciarJuego() {
  cacheDom();
  bindEvents();
  reiniciarLogica();
  actualizarInterfaz("Listo para jugar", "neutral");
}

function cacheDom() {
  elements.statusMessage = document.getElementById("status-message");
  elements.currentPlayer = document.getElementById("current-player");
  elements.turnCounter = document.getElementById("turn-counter");
  elements.shootBtn = document.getElementById("shoot-btn");
  elements.resetBtn = document.getElementById("reset-btn");
  elements.cylinderSlots = Array.from(document.querySelectorAll(".cylinder__slot"));
}

function bindEvents() {
  elements.shootBtn.addEventListener("click", manejarDisparo);
  elements.resetBtn.addEventListener("click", reiniciarJuego);
}

function reiniciarLogica() {
  state.currentPlayer = 1;
  state.turn = 1;
  state.currentChamber = 1;
  state.gameOver = false;
  state.firedSlots = [];
  state.bulletPosition = generarPosicionBala();
}

function generarPosicionBala() {
  return Math.floor(Math.random() * 6) + 1;
}

function manejarDisparo() {
  if (state.gameOver) return;

  const chamber = state.currentChamber;
  const acierto = chamber === state.bulletPosition;
  state.firedSlots.push(chamber);

  if (acierto) {
    state.gameOver = true;
    const ganador = state.currentPlayer === 1 ? "Jugador 2" : "Jugador 1";
    actualizarInterfaz(`Disparado. Gana ${ganador}`, "danger");
  } else {
    actualizarInterfaz("Salvado", "safe");
    cambiarTurno();
    avanzarChamber();
  }

  state.turn += 1;
  actualizarContadores();
  actualizarCylinder();

  if (state.gameOver) {
    elements.shootBtn.disabled = true;
  }
}

function cambiarTurno() {
  state.currentPlayer = state.currentPlayer === 1 ? 2 : 1;
}

function avanzarChamber() {
  const siguiente = state.currentChamber + 1;
  state.currentChamber = siguiente > 6 ? 1 : siguiente;
}

function actualizarInterfaz(mensaje, tipo) {
  elements.statusMessage.textContent = mensaje;
  elements.statusMessage.className = "status__message";

  const statusClasses = {
    safe: "status__message status__message--safe",
    danger: "status__message status__message--danger",
    neutral: "status__message status__message--neutral"
  };

  elements.statusMessage.className = statusClasses[tipo] || statusClasses.neutral;
  actualizarContadores();
  actualizarCylinder(tipo === "danger");
}

function actualizarContadores() {
  elements.currentPlayer.textContent = `Jugador ${state.currentPlayer}`;
  elements.turnCounter.textContent = state.turn;
}

function actualizarCylinder(revealBullet = false) {
  elements.cylinderSlots.forEach((slot) => {
    const slotNumber = Number(slot.dataset.slot);
    slot.classList.remove("cylinder__slot--fired", "cylinder__slot--danger");

    if (state.firedSlots.includes(slotNumber)) {
      slot.classList.add("cylinder__slot--fired");
    }

    if (revealBullet && slotNumber === state.bulletPosition) {
      slot.classList.add("cylinder__slot--danger");
    }
  });
}

function reiniciarJuego() {
  reiniciarLogica();
  elements.shootBtn.disabled = false;
  actualizarInterfaz("Ronda reiniciada. Jugador 1 comienza.", "neutral");
  actualizarCylinder();
}

document.addEventListener("DOMContentLoaded", iniciarJuego);
