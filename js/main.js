function render() {
  const query = new URLSearchParams(window.location.search);
  const languageParam = ["en","ur","hi"].includes(query.get("lang")) ? query.get("lang") : INVITE.language;
  const guestName = sanitizeGuestName(query.get("to"));
  const strings = STRINGS[languageParam] || STRINGS.en;
  document.documentElement.lang = languageParam;
  document.documentElement.dir = languageParam === "ur" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = ["rose-wine","emerald-gold","ivory-sage"].includes(INVITE.theme) ? INVITE.theme : "rose-wine";
  const isMobile = matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  if (isMobile) document.documentElement.dataset.device = "mobile";
  if (isMobile || navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 2) document.documentElement.dataset.power = "low";

  document.querySelector("#hero").innerHTML = `
    <div class="hero-drapes" aria-hidden="true">
      <span class="hero-curtain-left"></span><span class="hero-curtain-right"></span>
    </div>
    <div class="hero-floral-frame" aria-hidden="true">
      <img class="hero-flower-corner left" src="assets/flowers/hero-flower-corner.svg" alt="" width="220" height="270" decoding="async">
      <img class="hero-flower-corner right" src="assets/flowers/hero-flower-corner.svg" alt="" width="220" height="270" decoding="async">
    </div>
    <div class="hero-floral-spacer" aria-hidden="true"></div>
    <p class="guest-greeting reveal" hidden></p><p class="bismillah reveal" lang="ar" dir="rtl"></p><p class="formal-intro reveal"></p><p class="blessing reveal"></p>
    <div class="couple-names"><span id="gname"></span><span class="couple-heart" role="img" aria-label="Shadi Mubarak, hamro"><svg class="couple-heart-art" viewBox="0 0 180 132" aria-hidden="true"><defs><path id="shadi-mubarak-arc" d="M24 39Q90-5 156 39"/></defs><text class="heart-caption"><textPath href="#shadi-mubarak-arc" startOffset="50%" text-anchor="middle">Shadi Mubarak</textPath></text><path class="heart-outline" d="M90 116C72 99 32 74 32 51c0-15 12-25 27-25 13 0 24 8 31 21 7-13 18-21 31-21 15 0 27 10 27 25 0 23-40 48-58 65Z"/><path class="heart-inner" d="M90 97C78 86 55 71 55 59c0-8 7-14 16-14 8 0 15 5 19 12 4-7 11-12 19-12 9 0 16 6 16 14 0 12-23 27-35 38Z"/><text class="heart-word" x="90" y="76" text-anchor="middle">hamro</text></svg></span><span id="bname"></span></div>
    <div class="family-details">
      <p class="family-name reveal" id="gparents"></p>
      <span class="family-separator" aria-hidden="true">❦</span>
      <p class="family-name reveal" id="bparents"></p>
    </div>
    <p class="invite-line reveal"></p><button class="down-arrow" aria-label="Scroll down" onclick="document.querySelector('#save-date').scrollIntoView()">&#8595;</button>`;
  document.querySelector("#hero .bismillah").textContent = INVITE.bismillahText;
  if (guestName) {
    const greeting = document.querySelector("#hero .guest-greeting");
    greeting.textContent = `${strings.dear} ${guestName}`;
    greeting.hidden = false;
  }
  document.querySelector("#hero .formal-intro").textContent = INVITE.formalIntro;
  document.querySelector("#hero .blessing").textContent = INVITE.blessingLine;
  document.querySelector("#hero .invite-line").textContent = INVITE.inviteLine;
  renderFamilyDetails("#gparents", "Groom's family", INVITE.couple.groom);
  renderFamilyDetails("#bparents", "Bride's family", INVITE.couple.bride);
  const date = new Date(INVITE.nikah.dateISO);
  const dateLabel = Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(INVITE.language,{day:"numeric",month:"long",year:"numeric"}).format(date);
  const weekdayLabel = Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(INVITE.language,{weekday:"long"}).format(date);
  document.querySelector("#save-date").innerHTML = `
    <div class="section-shell"><h2 id="save-date-heading" class="reveal"></h2>
      <div class="saved-scroll"><div class="gold-rod"></div>
      <div class="scratch-card">
        <div class="scratch-reveal">
          <p>We are getting married</p><p class="date-value"></p><p class="weekday-value"></p>
          <p class="time-value"></p><p class="venue-value"></p>
        </div>
        <canvas class="scratch-overlay" role="button" tabindex="0"></canvas>
      </div>
      <p class="scratch-hint"></p></div>
      <div class="countdown date-grid"><div class="date-box"><strong>00</strong><span>Days</span></div><div class="date-box"><strong>00</strong><span>Hrs</span></div><div class="date-box"><strong>00</strong><span>Min</span></div><div class="date-box"><strong>00</strong><span>Sec</span></div></div>
      <a class="site-button" id="google-calendar" target="_blank" rel="noopener noreferrer"></a>
      <button class="site-button" id="ics-download"></button></div>`;
  document.querySelector("#save-date-heading").textContent = strings.saveTheDate;
  document.querySelector(".date-value").textContent = dateLabel;
  document.querySelector(".weekday-value").textContent = weekdayLabel;
  document.querySelector(".time-value").textContent = INVITE.nikah.timeLabel;
  document.querySelector(".venue-value").textContent = INVITE.nikah.venueName;
  const scratchCanvas = document.querySelector(".scratch-overlay");
  scratchCanvas.setAttribute("aria-label", strings.scratchAria);
  scratchCanvas.dataset.prompt = strings.scratchPrompt;
  scratchCanvas.dataset.revealed = strings.scratchRevealed;
  scratchCanvas.dataset.unavailable = strings.scratchUnavailable;
  document.querySelector(".scratch-hint").textContent = strings.scratchHint;
  const calendar=document.querySelector("#google-calendar");calendar.href=calendarUrl();calendar.textContent=strings.addToCalendar;
  document.querySelector("#ics-download").textContent=strings.downloadIcs;document.querySelector("#ics-download").addEventListener("click",downloadIcs);

  renderFestivities(strings);
  renderReception(strings);
  renderLocation(strings);
  renderClosing(strings);
  document.querySelectorAll(".section-shell h2").forEach((heading) => heading.classList.add("mat-gold", "emboss"));
  initScrollReveal();initScrollProgress();initLoader();initBook();initCountdown();initScratch();initLighting();
  if(document.documentElement.dataset.device==="mobile")initMobileDepth();
  initAudio();
  document.querySelectorAll(".reveal").forEach((element)=>element.classList.add("reveal"));
  document.addEventListener("invite:opened",async()=>{
    await typeText(document.querySelector("#gname"),INVITE.couple.groom.name,100);
    await new Promise((resolve)=>setTimeout(resolve,300));
    await typeText(document.querySelector("#bname"),INVITE.couple.bride.name,100);
    fitCoupleNames();
  });
  window.addEventListener("resize",fitCoupleNames,{passive:true});
}

function renderFamilyDetails(selector, label, family) {
  const container = document.querySelector(selector);
  const familyLabel = document.createElement("span");
  familyLabel.className = "family-label";
  familyLabel.textContent = label;

  const parentNames = document.createElement("span");
  parentNames.className = "family-parent";
  parentNames.textContent = [family.fatherName, family.motherName].filter(Boolean).join(" · ");

  const address = document.createElement("span");
  address.className = "family-address";
  address.textContent = family.familyAddress;

  container.replaceChildren(familyLabel, parentNames, address);
}

function renderFestivities(strings) {
  const section=document.querySelector("#festivities");
  section.innerHTML=`<div class="section-shell"><h2 id="festivities-heading" class="reveal"></h2><div class="carousel" tabindex="0" aria-label="${strings.festivities}"></div><div class="carousel-dots" role="tablist"></div></div>`;
  section.querySelector("h2").textContent=strings.festivities;
  const items=(INVITE.events||[]).filter((item)=>item.enabled!==false);
  const dots=section.querySelector(".carousel-dots");
  const carousel = new Carousel3D({
    container:section.querySelector(".carousel"),items,loop:true,
    renderItem:(item)=>{
      const card=document.createElement("article");
      card.className="mat-paper";
      card.innerHTML='<div class="event-icon" aria-hidden="true"></div><h3></h3><p class="event-description"></p><p></p><p></p><p></p>';
      card.querySelector(".event-icon").textContent=item.icon==="arch"?"✦":"❀";
      card.querySelector("h3").textContent=item.name||"";const p=card.querySelectorAll("p");
      card.querySelector(".event-description").textContent=item.description||"";
      p[1].textContent=item.dateLabel||"";p[2].textContent=item.timeLabel||"";p[3].textContent=item.place||"";
      return card;
    },
    onChange:(index)=>{dots.querySelectorAll("button").forEach((dot,i)=>{dot.classList.toggle("active",i===index);dot.setAttribute("aria-selected",i===index?"true":"false");});}
  });
  items.forEach((item,index)=>{const dot=document.createElement("button");dot.className="carousel-dot";dot.setAttribute("role","tab");dot.setAttribute("aria-label",`${index+1}: ${item.name||""}`);dots.appendChild(dot);});
  dots.firstElementChild?.classList.add("active");
  dots.querySelectorAll("button").forEach((dot,index)=>dot.addEventListener("click",()=>{
    carousel.goTo(index);
  }));
}

function renderReception(strings) {
  const section=document.querySelector("#reception");
  section.innerHTML=`<div class="section-shell"><div class="reception-card mat-velvet reactive-card reveal"><h2 id="reception-heading"></h2><p class="walima-date"></p><p class="walima-time"></p><p class="walima-place"></p><span class="flower-bloom" aria-hidden="true">❀</span></div></div>`;
  section.querySelector("h2").textContent=strings.reception;
  const walima=INVITE.walima||{};
  section.querySelector(".walima-date").textContent=walima.dateLabel||"";section.querySelector(".walima-time").textContent=walima.timeLabel||"";
  section.querySelector(".walima-place").textContent=walima.place||"";
  const flower=section.querySelector(".flower-bloom");
  if("IntersectionObserver" in window){const observer=new IntersectionObserver((entries)=>{if(entries[0].isIntersecting){flower.classList.add("in");observer.disconnect();}},{threshold:.3});observer.observe(flower);}
  else flower.classList.add("in");
  if(document.documentElement.dataset.device!=="mobile"){
    for(let i=0;i<10;i+=1){const sparkle=document.createElement("i");sparkle.className="sparkle";sparkle.style.left=`${10+i*8}%`;sparkle.style.top=`${15+(i%3)*22}%`;sparkle.style.animationDelay=`${i*.12}s`;section.querySelector(".reception-card").appendChild(sparkle);}
  }
}

function renderLocation(strings) {
  const section=document.querySelector("#location"),nikah=INVITE.nikah||{};
  section.innerHTML=`<div class="section-shell reveal"><h2 id="location-heading"></h2><h3 class="venue-name"></h3><p class="venue-address"></p><p class="landmark" hidden></p>
    <a class="map-card" target="_blank" rel="noopener noreferrer" aria-label="Open venue in Google Maps">
      <svg viewBox="0 0 390 220" aria-hidden="true"><rect width="390" height="220" fill="#f6dcd5"/><path d="M0 60C100 20 190 100 390 40M20 180C120 120 250 210 370 150" fill="none" stroke="#fffaf4" stroke-width="18"/><path class="route" d="M55 170 C120 130 170 170 245 100 S310 90 335 55" fill="none" stroke="#c9a24b" stroke-width="4"/><g class="pin"><path d="M335 28a20 20 0 0 1 20 20c0 20-20 38-20 38s-20-18-20-38a20 20 0 0 1 20-20z" fill="#6e1f2f"/><circle cx="335" cy="48" r="7" fill="#fffaf4"/></g></svg>
    </a><div class="address-actions"><a class="site-button direction-link" target="_blank" rel="noopener noreferrer"></a><button class="site-button copy-address"></button></div><div class="guest-notes"><p class="contact-note"></p></div><div class="toast" role="status" aria-live="polite"></div></div>`;
  section.querySelector("h2").textContent=strings.location;section.querySelector(".venue-name").textContent=nikah.venueName||"";section.querySelector(".venue-address").textContent=nikah.address||"";section.querySelector(".landmark").textContent=nikah.landmark||"";
  const phoneNumbers=INVITE.contact?.phoneNumbers||[];
  section.querySelector(".contact-note").textContent=phoneNumbers.length
    ? `For details: ${INVITE.contact.name} · ${phoneNumbers.join(" / ")}`
    : "";
  const map=section.querySelector(".map-card"),direction=section.querySelector(".direction-link");
  if(nikah.mapsUrl){map.href=nikah.mapsUrl;direction.href=nikah.mapsUrl;}else{map.hidden=true;direction.hidden=true;}
  direction.textContent=strings.getDirections;
  section.querySelector(".copy-address").textContent=strings.copyAddress;
  section.querySelector(".copy-address").addEventListener("click",()=>copyAddress(nikah.address||"",section.querySelector(".toast"),strings.copied));
}

async function copyAddress(text,toast,message) {
  let success=false;
  try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);success=true;}}catch(error){success=false;}
  if(!success){const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.appendChild(area);area.select();success=document.execCommand("copy");area.remove();}
  toast.textContent=success?message:"Unable to copy";
  toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1600);
}

function sanitizeGuestName(value) {
  if (typeof value !== "string") return "";
  return value
    .normalize("NFKC")
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
}

function renderClosing(strings) {
  const section=document.querySelector("#closing");
  section.innerHTML=`<div class="closing-block section-shell"><svg class="closing-ornament reveal" viewBox="0 0 64 64" aria-hidden="true"><path d="M38 12a20 20 0 1 0 14 31A24 24 0 1 1 38 12z" fill="currentColor"/><path d="M48 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor"/></svg><h2 id="closing-heading" class="reveal"></h2><p class="reveal dua-line"></p><p class="reveal thanks-line"></p><p class="reveal closing-line"></p><p class="reveal family-line"></p><button class="site-button back-top">Back to top</button><p class="developer-credit reveal"><span class="developer-label">Developed by</span><span class="developer-name"></span></p></div>`;
  section.querySelector("h2").textContent=strings.closing;section.querySelector(".dua-line").textContent="May Allah bless the couple and unite them in goodness.";
  section.querySelector(".thanks-line").textContent="Jazakallah Khair for your prayers and presence";section.querySelector(".closing-line").textContent=INVITE.closingLine||"";section.querySelector(".family-line").textContent=INVITE.familyNames||"";
  const developerCredit=section.querySelector(".developer-credit");
  if(INVITE.developedBy)developerCredit.querySelector(".developer-name").textContent=INVITE.developedBy;
  else developerCredit.hidden=true;
  section.querySelector(".back-top").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
}

function fitCoupleNames() {
  const row = document.querySelector(".couple-names");
  if (!row) return;
  const maxWidth = row.clientWidth - 8;
  const names = [...row.children].filter((child) => !child.classList.contains("couple-heart"));
  names.forEach((name) => { name.style.fontSize = ""; });
  const widestName = Math.max(...names.map((name) => name.getBoundingClientRect().width));
  if (widestName <= maxWidth) return;
  const fontSize = Number.parseFloat(getComputedStyle(names[0]).fontSize) * maxWidth / widestName;
  names.forEach((name) => { name.style.fontSize = `${fontSize}px`; });
}

function validateInvite() {
  if (!INVITE.couple?.groom?.name || !INVITE.couple?.bride?.name) console.warn("Missing couple name");
  if (!INVITE.nikah?.dateISO || Number.isNaN(new Date(INVITE.nikah.dateISO).getTime())) console.warn("Invalid wedding date");
  if (INVITE.nikah?.mapsUrl) {
    try { const url=new URL(INVITE.nikah.mapsUrl); if(!["http:","https:"].includes(url.protocol)) console.warn("Invalid Maps URL"); }
    catch(error){ console.warn("Invalid Maps URL"); }
  }
  if (!Array.isArray(INVITE.photos)) console.warn("Photos must be an array");
}

document.addEventListener("DOMContentLoaded", () => { validateInvite(); render(); });

function burstTapSparkles(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = event.target.closest("button,a");
  if (!target || !target.classList.contains("site-button")) return;
  for (let i = 0; i < 6; i += 1) {
    const sparkle = document.createElement("i");
    sparkle.className = "tap-sparkle";
    const angle = (Math.PI * 2 * i) / 6;
    const distance = 18 + (i % 2) * 8;
    sparkle.style.left = `${event.clientX + 2}px`;
    sparkle.style.top = `${event.clientY + 2}px`;
    sparkle.style.setProperty("--spark-x", `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty("--spark-y", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 520);
  }
}
document.addEventListener("pointerdown", burstTapSparkles);
