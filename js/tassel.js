function initTassel() {
  const tassel = document.querySelector("#tassel");
  const scrollBody = document.querySelector(".scroll-body");
  const hint = document.querySelector(".pull-hint");
  let startY = 0;
  let dragging = false;
  let down = false;
  let revealed = false;
  if (!tassel) return;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    scrollBody.classList.add("unrolled");
    navigator.vibrate?.(10);
    if (hint) hint.hidden = true;
    window.startPetals?.();
    window.burstConfetti?.();
  };
  tassel.addEventListener("pointerdown", (event) => {
    if (revealed) return;
    dragging = true; down = true; startY = event.clientY;
    tassel.setPointerCapture?.(event.pointerId);
  });
  tassel.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const distance = Math.max(0, Math.min(70, event.clientY - startY));
    tassel.style.transform = `translateY(${distance}px)`;
  });
  tassel.addEventListener("pointerup", (event) => {
    if (!dragging) return;
    const distance = event.clientY - startY;
    dragging = false;
    if (distance >= 45 || (down && distance < 10)) reveal();
    else tassel.animate([{transform:tassel.style.transform},{transform:"translateY(0)"}], {duration:260,easing:"ease-out"});
    down = false;
  });
  tassel.addEventListener("pointercancel", () => { dragging = false; tassel.style.transform = "translateY(0)"; });
  tassel.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); reveal(); }
  });
}
