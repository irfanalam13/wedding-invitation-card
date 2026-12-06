function initLighting() {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isMobile = document.documentElement.dataset.device === "mobile";
  let targetX = 0.25;
  let targetY = -0.15;
  let currentX = targetX;
  let currentY = targetY;
  let frame = null;
  let orientationEnabled = false;
  let driftEnabled = true;
  let paused = document.hidden;
  let startTime = performance.now();

  root.style.setProperty("--lx", String(targetX));
  root.style.setProperty("--ly", String(targetY));
  root.style.setProperty("--lx-px", `${targetX * 80}px`);
  root.style.setProperty("--ly-px", `${targetY * 80}px`);
  root.style.setProperty("--rx", `${targetY * -6}deg`);
  root.style.setProperty("--ry", `${targetX * 6}deg`);

  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

  const onPointerMove = (event) => {
    if (reduced.matches || (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
    driftEnabled = false;
    targetX = clamp((event.clientX / window.innerWidth) * 2 - 1, 1);
    targetY = clamp((event.clientY / window.innerHeight) * 2 - 1, 1);
    resume();
  };

  const onOrientation = (event) => {
    if (event.gamma === null || event.beta === null) return;
    targetX = clamp(event.gamma / 25, 1);
    targetY = clamp((event.beta - 35) / 25, 1);
    resume();
  };

  const update = (now) => {
    if (paused || document.hidden) {
      frame = null;
      return;
    }
    if (driftEnabled && !reduced.matches) {
      const elapsed = (now - startTime) / 1000;
      targetX = Math.sin(elapsed * 0.45) * 0.35;
      targetY = Math.cos(elapsed * 0.35) * 0.22 - 0.08;
    }
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    const changed = Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002;
    if (changed) {
      root.style.setProperty("--lx", currentX.toFixed(3));
      root.style.setProperty("--ly", currentY.toFixed(3));
      root.style.setProperty("--lx-px", `${(currentX * 80).toFixed(2)}px`);
      root.style.setProperty("--ly-px", `${(currentY * 80).toFixed(2)}px`);
      root.style.setProperty("--rx", `${(currentY * -6).toFixed(2)}deg`);
      root.style.setProperty("--ry", `${(currentX * 6).toFixed(2)}deg`);
    }
    if (driftEnabled || changed) frame = requestAnimationFrame(update);
    else frame = null;
  };

  const enableOrientation = async () => {
    if (orientationEnabled) return;
    try {
      if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission !== "granted") return;
      }
      if ("DeviceOrientationEvent" in window) {
        window.addEventListener("deviceorientation", onOrientation, { passive: true });
        orientationEnabled = true;
        driftEnabled = false;
      }
    } catch (error) {
      driftEnabled = !isMobile;
    }
  };

  const resume = () => {
    paused = false;
    if (!frame && !reduced.matches) frame = requestAnimationFrame(update);
  };

  const pause = () => {
    paused = true;
    if (frame) cancelAnimationFrame(frame);
    frame = null;
  };

  window.Lighting = Object.freeze({ enableOrientation, pause, resume });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("visibilitychange", () => document.hidden ? pause() : resume());
  if (reduced.matches) {
    root.style.setProperty("--lx", "0.20");
    root.style.setProperty("--ly", "-0.10");
    root.style.setProperty("--lx-px", "16px");
    root.style.setProperty("--ly-px", "-8px");
    root.style.setProperty("--rx", "0.6deg");
    root.style.setProperty("--ry", "1.2deg");
  } else if (!isMobile) resume();
}
