function initCountdown() {
  const section = document.querySelector("#save-date");
  const target = new Date(INVITE.nikah.dateISO);
  const boxes = section.querySelectorAll(".date-box strong");
  let interval = null;
  const marriedText = (STRINGS[INVITE.language] || STRINGS.en).married;
  const update = () => {
    if (!boxes.length || Number.isNaN(target.getTime())) {
      section.querySelector(".countdown").textContent = marriedText;
      return;
    }
    const remaining = target.getTime() - Date.now();
    if (remaining <= 0) {
      section.querySelector(".countdown").textContent = marriedText;
      return;
    }
    const seconds = Math.floor(remaining / 1000);
    const values = [
      Math.floor(seconds / 86400),
      Math.floor(seconds % 86400 / 3600),
      Math.floor(seconds % 3600 / 60),
      seconds % 60
    ];
    values.forEach((value, index) => { boxes[index].textContent = String(value).padStart(2,"0"); });
  };
  const start = () => { if (!interval) { update(); interval = setInterval(update, 1000); } };
  const stop = () => { if (interval) { clearInterval(interval); interval = null; } };
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries[0].isIntersecting ? start() : stop();
    }, { threshold:0.15 });
    observer.observe(section);
  } else start();
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  update();
}

function initScratch() {
  const canvas = document.querySelector(".scratch-overlay");
  if (!canvas) return;
  const hint = document.querySelector(".scratch-hint");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    canvas.remove();
    hint.textContent = canvas.dataset.unavailable;
    return;
  }
  const card = canvas.closest(".scratch-card");
  let scratching = false;
  let scratchedPoints = 0;
  let revealed = false;

  const paintCover = () => {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#eee5d3");
    gradient.addColorStop(0.5, "#d8cbb2");
    gradient.addColorStop(1, "#e9dfcf");
    context.globalCompositeOperation = "source-over";
    context.fillStyle = gradient;
    context.fillRect(0, 0, rect.width, rect.height);
    context.strokeStyle = "rgba(142, 116, 65, .24)";
    context.lineWidth = 1;
    for (let x = 14; x < rect.width; x += 22) {
      for (let y = 12; y < rect.height; y += 22) {
        context.beginPath();
        context.arc(x, y, 1, 0, Math.PI * 2);
        context.stroke();
      }
    }
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = "#000";
    context.font = "500 15px Montserrat, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(`✦  ${canvas.dataset.prompt}  ✦`, rect.width / 2, rect.height / 2);
    context.globalCompositeOperation = "source-over";
  };
  const scratch = (event) => {
    const rect = canvas.getBoundingClientRect();
    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    context.arc(event.clientX - rect.left, event.clientY - rect.top, 22, 0, Math.PI * 2);
    context.fill();
    context.globalCompositeOperation = "source-over";
    scratchedPoints += 1;
    if (scratchedPoints % 8 === 0) {
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] < 16) transparent += 1;
      }
      if (transparent / (pixels.length / 4) > 0.38) {
        revealed = true;
        canvas.classList.add("scratched-away");
        canvas.setAttribute("aria-label", canvas.dataset.revealed);
        card.classList.add("is-revealed");
        hint.hidden = true;
      }
    }
  };

  const revealAll = () => {
    if (revealed) return;
    revealed = true;
    canvas.classList.add("scratched-away");
    canvas.setAttribute("aria-label", canvas.dataset.revealed);
    card.classList.add("is-revealed");
    hint.hidden = true;
  };

  paintCover();
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => { if (!revealed) paintCover(); }).observe(card);
  } else {
    window.addEventListener("resize", () => { if (!revealed) paintCover(); });
  }
  canvas.addEventListener("pointerdown", (event) => {
    if (revealed) return;
    scratching = true;
    canvas.setPointerCapture(event.pointerId);
    scratch(event);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (scratching && !revealed) scratch(event);
  });
  canvas.addEventListener("pointerup", () => { scratching = false; });
  canvas.addEventListener("pointercancel", () => { scratching = false; });
  canvas.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      revealAll();
    }
  });
}

function calendarUrl() {
  const strings = STRINGS[INVITE.language] || STRINGS.en;
  const title = `${INVITE.couple.groom.name} & ${INVITE.couple.bride.name} Wedding`;
  const start = new Date(INVITE.nikah.dateISO);
  const end = new Date(start.getTime() + 3 * 3600000);
  const fmt = (date) => date.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const params = new URLSearchParams({
    action:"TEMPLATE", text:title, dates:`${fmt(start)}/${fmt(end)}`,
    details:`${strings.saveTheDate}: ${INVITE.couple.groom.name} & ${INVITE.couple.bride.name}`,
    location: `${INVITE.nikah.venueName}, ${INVITE.nikah.address}`
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadIcs() {
  try {
    const start = new Date(INVITE.nikah.dateISO);
    const end = new Date(start.getTime() + 3 * 3600000);
    const stamp = (date) => date.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
    const escapeIcs = (value) => String(value).replace(/\\/g,"\\\\").replace(/\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;");
    const title = `${INVITE.couple.groom.name} & ${INVITE.couple.bride.name} Wedding`;
    const data = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","BEGIN:VEVENT",
      `DTSTART:${stamp(start)}`,`DTEND:${stamp(end)}`,`SUMMARY:${escapeIcs(title)}`,
      `LOCATION:${escapeIcs(`${INVITE.nikah.venueName}, ${INVITE.nikah.address}`)}`,
      "DESCRIPTION:Wedding celebration","END:VEVENT","END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([data], { type:"text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url; link.download = "wedding.ics"; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) { console.warn("Calendar download unavailable", error); }
}
