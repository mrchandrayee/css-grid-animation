const tiltGrid = document.querySelector(".tilt-grid");
const tiltStage = document.querySelector(".tilt-stage");

function resetTilt() {
  tiltGrid.style.transform = "rotateX(0deg) rotateY(0deg)";
}

tiltStage.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch") return;

  const rect = tiltStage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;

  const rotateY = (x - 0.5) * 26;
  const rotateX = (0.5 - y) * 26;

  tiltGrid.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

tiltStage.addEventListener("pointerleave", resetTilt);
tiltStage.addEventListener("pointercancel", resetTilt);
