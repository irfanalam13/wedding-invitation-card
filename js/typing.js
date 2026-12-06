function typeText(element, text, delayPerChar = 90) {
  return new Promise((resolve) => {
    if (!element) { resolve(); return; }
    element.textContent = "";
    element.setAttribute("aria-label", text);
    element.setAttribute("aria-live", "polite");
    const rtl = document.documentElement.dir === "rtl";
    const pieces = rtl ? text.split(/\s+/).filter(Boolean) : Array.from(text);
    let index = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { element.textContent = text; resolve(); return; }
    const timer = setInterval(() => {
      const piece = pieces[index];
      const span = document.createElement("span");
      span.textContent = rtl ? `${piece}${index < pieces.length - 1 ? "\u00a0" : ""}` : (piece === " " ? "\u00a0" : piece);
      span.style.opacity = "0";
      element.appendChild(span);
      requestAnimationFrame(() => { span.style.opacity = "1"; span.style.transition = "opacity 160ms"; });
      index += 1;
      if (index >= pieces.length) { clearInterval(timer); resolve(); }
    }, rtl ? 180 : delayPerChar);
  });
}
