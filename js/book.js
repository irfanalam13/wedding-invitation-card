function initBook() {
  const cover = document.querySelector("#cover");
  cover.innerHTML = `
    <div class="scene">
      <div class="flower-decor a" aria-hidden="true"></div><div class="flower-decor b" aria-hidden="true"></div>
      <button class="book" id="invitation-book" aria-label="Open invitation">
        <span class="book-back"></span><span class="book-pages"></span><span class="book-spine"></span><span class="book-ribbon"></span>
        <span class="book-cover">
          <svg class="book-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M38 12a20 20 0 1 0 14 31A24 24 0 1 1 38 12z" fill="#c9a24b"/><path d="M48 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#c9a24b"/></svg>
          <span class="monogram"></span><strong class="cover-names"></strong>
        </span>
      </button>
    </div>`;
  cover.querySelector(".monogram").textContent = INVITE.monogram || "";
  cover.querySelector(".cover-names").textContent = `${INVITE.couple.groom.name} & ${INVITE.couple.bride.name}`;
  let ready = false;
  let opening = false;
  document.addEventListener("invite:ready", () => { ready = true; });
  const openBook = () => {
    if (!ready || opening) return;
    opening = true;
    const book = cover.querySelector(".book");
    const scene = cover.querySelector(".scene");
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
        window.startMusic?.();
      }, reduced ? 80 : 900);
    }, openDuration);
  };
  const bookButton = cover.querySelector(".book");
  bookButton.addEventListener("click", openBook);
  bookButton.addEventListener("pointermove", (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = bookButton.getBoundingRect?.() || bookButton.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    bookButton.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg)`;
  });
  bookButton.addEventListener("pointerleave", () => { bookButton.style.transform = ""; });
  bookButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openBook(); }
  });
}
