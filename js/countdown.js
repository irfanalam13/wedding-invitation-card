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
