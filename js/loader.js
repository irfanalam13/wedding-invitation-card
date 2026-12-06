function initLoader() {
  const loader = document.querySelector("#loader");
  const strings = STRINGS[INVITE.language] || STRINGS.en;
  document.body.style.overflow = "hidden";
  loader.innerHTML = `
    <div class="loader-inner" role="status" aria-live="polite">
      <svg class="loader-mark" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M38 12a20 20 0 1 0 14 31A24 24 0 1 1 38 12z" fill="#c9a24b"/>
        <path d="M48 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#c9a24b"/>
      </svg>
      <div class="loader-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
      <div class="loader-text">${strings.loading}</div>
    </div>`;
  const bar = loader.querySelector(".loader-progress span");
  const progress = loader.querySelector(".loader-progress");
  let complete = false;
  const assets = [
    ...INVITE.photos.map((photo) => photo.src),
    "assets/photos/placeholder.svg",
    "assets/icons/favicon.svg",
    INVITE.music && INVITE.music.src
  ].filter(Boolean);
  const flowerAssets = ["assets/flowers/rose.svg", "assets/flowers/marigold.svg"];
  const tasks = [document.fonts.ready, ...assets.map(loadImage), ...flowerAssets.map(loadOptional)];
  let done = 0;
  const update = () => {
    done += 1;
    const ratio = Math.min(done / tasks.length, 1);
    bar.style.transform = `scaleX(${ratio})`;
    progress.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
  };
  tasks.forEach((task) => Promise.resolve(task).then(update).catch(update));
  const finish = () => {
    if (complete) return;
    complete = true;
    bar.style.transform = "scaleX(1)";
    progress.setAttribute("aria-valuenow", "100");
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.style.display = "none";
        const cover = document.querySelector("#cover");
        cover.style.display = "grid";
        const hint = document.createElement("div");
        hint.className = "tap-hint";
        hint.textContent = strings.tapToOpen;
        cover.appendChild(hint);
        window.__inviteReady = true;
        document.dispatchEvent(new CustomEvent("invite:ready"));
      }, 500);
    }, 180);
  };
  setTimeout(finish, 8000);
  Promise.allSettled(tasks).then(finish);
}

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}
function loadOptional(src) {
  return fetch(src, { method:"HEAD" }).then((response) => response.ok).catch(() => false);
}
