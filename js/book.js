function initBook() {
  const cover = document.querySelector("#cover");
  if (INVITE.opening === "curtain") {
    initCurtain(cover);
    return;
  }
  if (INVITE.opening === "envelope") {
    initEnvelope(cover);
    return;
  }
  cover.innerHTML = `
    <div class="scene">
      <div class="flower-decor a" aria-hidden="true"></div><div class="flower-decor b" aria-hidden="true"></div>
      <button class="book" id="invitation-book" aria-label="Open invitation">
        <span class="book-back"></span><span class="book-pages"></span><span class="book-spine"></span><span class="book-ribbon"></span>
        <span class="book-cover mat-velvet react-light">
          <svg class="book-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M38 12a20 20 0 1 0 14 31A24 24 0 1 1 38 12z" fill="#c9a24b"/><path d="M48 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#c9a24b"/></svg>
          <span class="monogram"></span><strong class="cover-names"></strong>
        </span>
      </button>
    </div>`;
  cover.querySelector(".monogram").textContent = INVITE.monogram || "";
  cover.querySelector(".cover-names").classList.add("mat-gold", "emboss");
  cover.querySelector(".cover-names").textContent = `${INVITE.couple.groom.name} & ${INVITE.couple.bride.name}`;
  let ready = false;
  let opening = false;
  document.addEventListener("invite:ready", () => { ready = true; });
  const openBook = () => {
    if (!ready || opening) return;
    opening = true;
    window.Lighting?.enableOrientation?.();
    window.Lighting?.resume();
    const book = cover.querySelector(".book");
    const scene = cover.querySelector(".scene");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) book.classList.add("anticipating");
    window.startMusic?.();
    book.classList.add("opening");
    document.body.classList.add("opened");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const openDuration = reduced ? 120 : 1400;
    setTimeout(() => {
      scene.classList.add("zooming");
      setTimeout(() => {
        cover.style.display = "none";
        document.body.style.overflow = "auto";
        window.scrollTo({ top:0, behavior:"auto" });
        document.dispatchEvent(new CustomEvent("invite:opened"));
        window.startPetals?.();
      }, reduced ? 80 : 900);
    }, openDuration);
  };
  const bookButton = cover.querySelector(".book");
  bookButton.addEventListener("click", openBook);
  bookButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openBook(); }
  });
}

function initCurtain(cover) {
  const language = new URLSearchParams(window.location.search).get("lang");
  const strings = STRINGS[language] || STRINGS[INVITE.language] || STRINGS.en;
  cover.innerHTML = `
    <div class="curtain-stage" aria-label="Wedding invitation">
      <div class="curtain-panel curtain-panel-left" aria-hidden="true"></div>
      <div class="curtain-panel curtain-panel-right" aria-hidden="true"></div>
      <img class="curtain-flower left" src="assets/flowers/edge.svg" alt="" aria-hidden="true">
      <img class="curtain-flower right" src="assets/flowers/edge.svg" alt="" aria-hidden="true">
      <button class="curtain-plaque" type="button">
        <svg class="curtain-emblem" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M32 6c3 13 9 19 22 22-13 3-19 9-22 22C29 37 23 31 10 28 23 25 29 19 32 6Z" fill="currentColor"/>
          <circle cx="32" cy="28" r="4" fill="#e3d9c7"/>
        </svg>
        <span class="curtain-instruction"></span>
        <span class="curtain-rule" aria-hidden="true"></span>
        <span class="curtain-couple"></span>
        <span class="curtain-date"></span>
      </button>
      <p class="curtain-hint" aria-hidden="true"></p>
    </div>`;
  const plaque = cover.querySelector(".curtain-plaque");
  plaque.setAttribute("aria-label", strings.tapToOpen);
  cover.querySelector(".curtain-instruction").textContent = strings.tapToOpen;
  cover.querySelector(".curtain-hint").textContent = strings.openingHint;
  cover.querySelector(".curtain-couple").textContent =
    `${INVITE.couple.groom.name} & ${INVITE.couple.bride.name}`;
  const date = new Date(INVITE.nikah.dateISO);
  cover.querySelector(".curtain-date").textContent = Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat(INVITE.language, { day: "numeric", month: "long", year: "numeric" }).format(date);

  let ready = false;
  let opening = false;
  document.addEventListener("invite:ready", () => { ready = true; });
  plaque.addEventListener("click", () => {
    if (!ready || opening) return;
    opening = true;
    window.Lighting?.enableOrientation?.();
    window.Lighting?.resume();
    window.startMusic?.();
    document.body.classList.add("opened");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cover.classList.add("curtain-opening");
    const finish = () => {
      cover.style.display = "none";
      document.body.style.overflow = "auto";
      window.scrollTo({ top: 0, behavior: "auto" });
      document.dispatchEvent(new CustomEvent("invite:opened"));
      window.startPetals?.();
    };
    if (reduced) finish();
    else window.setTimeout(finish, 1850);
  });
}

function initEnvelope(cover) {
  const strings = STRINGS[INVITE.language] || STRINGS.en;
  cover.innerHTML = `
    <button class="envelope" id="invitation-envelope" type="button" aria-label="Tap to break the invitation seal">
      <span class="envelope-back"></span>
      <span class="envelope-lining" aria-hidden="true"></span>
      <span class="invitation-card">
        <span class="card-monogram">${INVITE.monogram || ""}</span>
        <strong>${INVITE.couple.groom.name}<br>&amp; ${INVITE.couple.bride.name}</strong>
      </span>
      <span class="envelope-pocket" aria-hidden="true"></span>
      <span class="envelope-flap" aria-hidden="true"></span>
      <span class="wax-seal" aria-hidden="true">
        <span class="wax-half wax-left"></span><span class="wax-half wax-right"></span>
        <span class="seal-mark">AZ</span>
      </span>
      <span class="seal-hint">${strings.tapToOpen}</span>
    </button>`;
  let ready = false;
  let opening = false;
  const envelope = cover.querySelector(".envelope");
  const flap = envelope.querySelector(".envelope-flap");
  const seal = envelope.querySelector(".wax-seal");
  const card = envelope.querySelector(".invitation-card");

  document.addEventListener("invite:ready", () => { ready = true; });
  const finish = () => {
    cover.style.display = "none";
    document.body.style.overflow = "auto";
    window.scrollTo({ top: 0, behavior: "auto" });
    document.dispatchEvent(new CustomEvent("invite:opened"));
    window.startPetals?.();
  };
  const openEnvelope = () => {
    if (!ready || opening) return;
    opening = true;
    window.Lighting?.enableOrientation?.();
    window.Lighting?.resume();
    envelope.classList.add("opening");
    seal.classList.add("breaking");
    navigator.vibrate?.(15);
    window.startMusic?.();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      flap.classList.add("open");
      card.classList.add("slide");
      finish();
      return;
    }
    seal.addEventListener("transitionend", () => {
      flap.classList.add("open");
    }, { once: true });
    flap.addEventListener("transitionend", () => {
      card.classList.add("slide");
      card.addEventListener("transitionend", finish, { once: true });
    }, { once: true });
  };

  envelope.addEventListener("click", openEnvelope);
  envelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnvelope();
    }
  });
}
