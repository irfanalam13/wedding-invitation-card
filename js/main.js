function render() {
  const strings = STRINGS[INVITE.language] || STRINGS.en;
  document.documentElement.lang = INVITE.language;
  document.documentElement.dir = INVITE.language === "ur" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = ["rose-wine","emerald-gold","ivory-sage"].includes(INVITE.theme) ? INVITE.theme : "rose-wine";
  if (navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 2) document.documentElement.dataset.power = "low";

  document.querySelector("#hero").innerHTML = `
    <div class="arch-frame reveal"><img class="arch-photo" src="${INVITE.photos[0]?.src||"assets/photos/placeholder.svg"}" alt="Wedding couple portrait" width="300" height="260" loading="eager" decoding="async"></div>
    <p class="bismillah reveal" lang="ar" dir="rtl"></p><p class="formal-intro reveal"></p><p class="blessing reveal"></p>
    <div class="couple-names"><span id="gname"></span><span class="ampersand">&amp;</span><span id="bname"></span></div>
    <p class="family-name reveal" id="gparents"></p><p class="family-name reveal" id="bparents"></p>
    <p class="invite-line reveal"></p><button class="down-arrow" aria-label="Scroll down" onclick="document.querySelector('#save-date').scrollIntoView()">&#8595;</button>`;
  document.querySelector("#hero .bismillah").textContent = INVITE.bismillahText;
  document.querySelector("#hero .formal-intro").textContent = INVITE.formalIntro;
  document.querySelector("#hero .blessing").textContent = INVITE.blessingLine;
  document.querySelector("#hero .invite-line").textContent = INVITE.inviteLine;
  document.querySelector("#gparents").textContent = `${INVITE.couple.groom.fatherName} ${INVITE.couple.groom.motherName}`;
  document.querySelector("#bparents").textContent = `${INVITE.couple.bride.fatherName} ${INVITE.couple.bride.motherName}`;
  document.querySelector(".arch-photo").addEventListener("error", (event) => { event.currentTarget.src = "assets/photos/placeholder.svg"; });
  const date = new Date(INVITE.nikah.dateISO);
  const dateLabel = Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(INVITE.language,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(date);
  document.querySelector("#save-date").innerHTML = `
    <div class="section-shell"><h2 id="save-date-heading" class="reveal"></h2>
      <div class="saved-scroll"><div class="gold-rod"></div>
      <div class="tassel-wrap"><div class="tassel-cord"></div><button id="tassel" class="tassel-head" role="button" aria-label="Pull to reveal date">&#10022;</button></div>
      <p class="pull-hint">Pull the tassel</p><div class="scroll-body"><p>We are getting married</p><p class="date-value"></p><p class="weekday-value"></p><p class="time-value"></p><p class="venue-value"></p><p class="save-dress"></p></div></div>
      <div class="countdown date-grid"><div class="date-box"><strong>00</strong><span>Days</span></div><div class="date-box"><strong>00</strong><span>Hrs</span></div><div class="date-box"><strong>00</strong><span>Min</span></div><div class="date-box"><strong>00</strong><span>Sec</span></div></div>
      <a class="site-button" id="google-calendar" target="_blank" rel="noopener noreferrer"></a>
      <button class="site-button" id="ics-download"></button></div>`;
  document.querySelector("#save-date-heading").textContent = strings.saveTheDate;
  document.querySelector(".date-value").textContent = dateLabel;
  document.querySelector(".weekday-value").textContent = dateLabel;
  document.querySelector(".time-value").textContent = INVITE.nikah.timeLabel;
  document.querySelector(".venue-value").textContent = INVITE.nikah.venueName;
  document.querySelector(".save-dress").textContent = INVITE.dressGuide;
  const calendar=document.querySelector("#google-calendar");calendar.href=calendarUrl();calendar.textContent=strings.addToCalendar;
  document.querySelector("#ics-download").textContent=strings.downloadIcs;document.querySelector("#ics-download").addEventListener("click",downloadIcs);

  renderFestivities(strings);
  renderStory(strings);
  renderReception(strings);
  renderLocation(strings);
  renderClosing(strings);
  initScrollReveal();initLoader();initBook();initTassel();initCountdown();initParallax();initAudio();
  document.querySelectorAll(".reveal").forEach((element)=>element.classList.add("reveal"));
  document.addEventListener("invite:opened",async()=>{
    await typeText(document.querySelector("#gname"),INVITE.couple.groom.name,100);
    await new Promise((resolve)=>setTimeout(resolve,300));
    await typeText(document.querySelector("#bname"),INVITE.couple.bride.name,100);
  });
  initGarland();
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
      card.innerHTML='<div class="event-icon" aria-hidden="true"></div><h3></h3><p class="event-description"></p><p></p><p></p><p></p><div class="dress-row"><span class="swatch"></span><span></span></div>';
      card.querySelector(".event-icon").textContent=item.icon==="arch"?"✦":"❀";
      card.querySelector("h3").textContent=item.name||"";const p=card.querySelectorAll("p");
      card.querySelector(".event-description").textContent=item.description||"";
      p[1].textContent=item.dateLabel||"";p[2].textContent=item.timeLabel||"";p[3].textContent=item.place||"";
      card.querySelector(".swatch").style.background=item.colorHex||"var(--gold)";
      card.querySelector(".dress-row span:last-child").textContent=item.dressCode||"";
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

function renderStory(strings) {
  const section=document.querySelector("#story");
  section.innerHTML=`<div class="section-shell"><h2 id="story-heading" class="reveal"></h2><div class="carousel story-carousel" tabindex="0"></div><div class="carousel-dots story-dots" role="tablist"></div></div>`;
  section.querySelector("h2").textContent=strings.story;
  const photos=(INVITE.photos||[]);
  if(!photos.length)return;
  const container=section.querySelector(".carousel"),dots=section.querySelector(".story-dots");
  if(photos.length<3){container.className="story-simple";photos.forEach((photo)=>{const img=document.createElement("img");img.src=photo.src||"assets/photos/placeholder.svg";img.alt=photo.alt||photo.caption||"Wedding photo";img.loading="lazy";img.decoding="async";img.width=360;img.height=480;img.onerror=()=>{img.src="assets/photos/placeholder.svg";};container.appendChild(img);});return;}
  let lightbox=null,activeIndex=0,lastTrigger=null;
  const openLightbox=(photo,trigger)=>{
    lastTrigger=trigger;activeIndex=photos.indexOf(photo);
    if(!lightbox){lightbox=document.createElement("div");lightbox.className="lightbox";lightbox.setAttribute("role","dialog");lightbox.setAttribute("aria-modal","true");lightbox.hidden=true;
      lightbox.innerHTML='<button class="lightbox-close" aria-label="Close"></button><img alt="">';
      document.body.appendChild(lightbox);lightbox.querySelector(".lightbox-close").addEventListener("click",closeLightbox);
      lightbox.addEventListener("click",(event)=>{if(event.target===lightbox)closeLightbox();});
      let startX=null;
      lightbox.addEventListener("pointerdown",(event)=>{startX=event.clientX;});
      lightbox.addEventListener("pointerup",(event)=>{
        if(startX===null)return;
        const distance=event.clientX-startX;
        if(Math.abs(distance)>40){distance<0?carousel.next():carousel.prev();}
        startX=null;
      });
    }
    const img=lightbox.querySelector("img");img.src=photo.src||"assets/photos/placeholder.svg";img.alt=photo.alt||photo.caption||"Wedding photo";
    lightbox.hidden=false;document.body.style.overflow="hidden";lightbox.querySelector(".lightbox-close").focus();
  };
  const closeLightbox=()=>{if(!lightbox)return;lightbox.hidden=true;document.body.style.overflow="auto";lastTrigger?.focus();};
  const carousel=new Carousel3D({container,items:photos,loop:true,
    renderItem:(photo)=>{
      const figure=document.createElement("figure");const img=document.createElement("img");const caption=document.createElement("figcaption");
      img.src=photo.src||"assets/photos/placeholder.svg";img.alt=photo.alt||photo.caption||"Wedding photo";img.loading="lazy";img.decoding="async";img.width=360;img.height=480;
      img.onerror=()=>{img.src="assets/photos/placeholder.svg";};caption.textContent=photo.caption||"";figure.append(img,caption);return figure;
    },onChange:(index)=>{
      activeIndex=index;dots.querySelectorAll("button").forEach((dot,i)=>dot.classList.toggle("active",i===index));
      const active=container.querySelector(".is-active img");if(active)active.onclick=()=>openLightbox(photos[index],active);
      if(lightbox&&!lightbox.hidden){const img=lightbox.querySelector("img");img.src=photos[index].src||"assets/photos/placeholder.svg";img.alt=photos[index].alt||photos[index].caption||"Wedding photo";}
    }});
  photos.forEach((photo,index)=>{const dot=document.createElement("button");dot.className="carousel-dot";dot.setAttribute("aria-label",`${index+1}: ${photo.caption||"Photo"}`);dot.addEventListener("click",()=>carousel.goTo(index));dots.appendChild(dot);});
  document.addEventListener("keydown",(event)=>{
    if(!lightbox||lightbox.hidden)return;
    if(event.key==="Escape")closeLightbox();
    if(event.key==="Tab"){const close=lightbox.querySelector(".lightbox-close");event.preventDefault();close.focus();}
  });
}

function renderReception(strings) {
  const section=document.querySelector("#reception");
  section.innerHTML=`<div class="section-shell"><div class="reception-card reveal"><h2 id="reception-heading"></h2><p class="walima-date"></p><p class="walima-time"></p><p class="walima-place"></p><p class="walima-dress"></p><p class="walima-menu"></p><span class="flower-bloom" aria-hidden="true">❀</span></div></div>`;
  section.querySelector("h2").textContent=strings.reception;
  const walima=INVITE.walima||{};
  section.querySelector(".walima-date").textContent=walima.dateLabel||"";section.querySelector(".walima-time").textContent=walima.timeLabel||"";
  section.querySelector(".walima-place").textContent=walima.place||"";section.querySelector(".walima-dress").textContent=walima.dressCode||"";
  section.querySelector(".walima-menu").textContent=walima.menu||INVITE.mealNote||"";
  const flower=section.querySelector(".flower-bloom");
  if("IntersectionObserver" in window){const observer=new IntersectionObserver((entries)=>{if(entries[0].isIntersecting){flower.classList.add("in");observer.disconnect();}},{threshold:.3});observer.observe(flower);}
  else flower.classList.add("in");
  for(let i=0;i<10;i+=1){const sparkle=document.createElement("i");sparkle.className="sparkle";sparkle.style.left=`${10+i*8}%`;sparkle.style.top=`${15+(i%3)*22}%`;sparkle.style.animationDelay=`${i*.12}s`;section.querySelector(".reception-card").appendChild(sparkle);}
}

function renderLocation(strings) {
  const section=document.querySelector("#location"),nikah=INVITE.nikah||{};
  section.innerHTML=`<div class="section-shell reveal"><h2 id="location-heading"></h2><h3 class="venue-name"></h3><p class="venue-address"></p><p class="landmark"></p>
    <a class="map-card" target="_blank" rel="noopener noreferrer" aria-label="Open venue in Google Maps">
      <svg viewBox="0 0 390 220" aria-hidden="true"><rect width="390" height="220" fill="#f6dcd5"/><path d="M0 60C100 20 190 100 390 40M20 180C120 120 250 210 370 150" fill="none" stroke="#fffaf4" stroke-width="18"/><path class="route" d="M55 170 C120 130 170 170 245 100 S310 90 335 55" fill="none" stroke="#c9a24b" stroke-width="4"/><g class="pin"><path d="M335 28a20 20 0 0 1 20 20c0 20-20 38-20 38s-20-18-20-38a20 20 0 0 1 20-20z" fill="#6e1f2f"/><circle cx="335" cy="48" r="7" fill="#fffaf4"/></g></svg>
    </a><div class="address-actions"><a class="site-button direction-link" target="_blank" rel="noopener noreferrer"></a><button class="site-button copy-address"></button></div><div class="guest-notes"><p class="dress-guide"></p><p class="transport-note"></p><p class="accommodation-note"></p></div><div class="toast" role="status" aria-live="polite"></div></div>`;
  section.querySelector("h2").textContent=strings.location;section.querySelector(".venue-name").textContent=nikah.venueName||"";section.querySelector(".venue-address").textContent=nikah.address||"";section.querySelector(".landmark").textContent=nikah.landmark||"";
  section.querySelector(".dress-guide").textContent=INVITE.dressGuide||"";section.querySelector(".transport-note").textContent=INVITE.transport||"";section.querySelector(".accommodation-note").textContent=INVITE.accommodation||"";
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

function renderClosing(strings) {
  const section=document.querySelector("#closing");
  section.innerHTML=`<div class="closing-block section-shell"><svg class="closing-ornament reveal" viewBox="0 0 64 64" aria-hidden="true"><path d="M38 12a20 20 0 1 0 14 31A24 24 0 1 1 38 12z" fill="currentColor"/><path d="M48 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor"/></svg><h2 id="closing-heading" class="reveal"></h2><p class="reveal dua-line"></p><p class="reveal thanks-line"></p><p class="reveal closing-line"></p><p class="reveal family-line"></p><button class="site-button back-top">Back to top</button><p class="developer-credit reveal"></p></div>`;
  section.querySelector("h2").textContent=strings.closing;section.querySelector(".dua-line").textContent="May Allah bless the couple and unite them in goodness.";
  section.querySelector(".thanks-line").textContent="Jazakallah Khair for your prayers and presence";section.querySelector(".closing-line").textContent=INVITE.closingLine||"";section.querySelector(".family-line").textContent=INVITE.familyNames||"";
  section.querySelector(".developer-credit").textContent=INVITE.developedBy ? `Developed by ${INVITE.developedBy}` : "";
  section.querySelector(".back-top").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
}

function initGarland() {
  const garland=document.createElement("div");garland.className="garland";garland.setAttribute("aria-hidden","true");
  for(let i=0;i<9;i+=1){const string=document.createElement("i");string.className="garland-string";garland.appendChild(string);}document.body.appendChild(garland);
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
