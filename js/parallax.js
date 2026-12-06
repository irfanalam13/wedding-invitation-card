function initParallax() {
  const lowPower = document.documentElement.dataset.power === "low";
  const isMobile = document.documentElement.dataset.device === "mobile";
  if (isMobile) initMobileDepth();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div");
  layer.className = "parallax-layer"; layer.setAttribute("aria-hidden","true");
  [0.2,0.4,0.6].forEach((speed, groupIndex) => {
    if (lowPower && groupIndex === 2) return;
    const group = document.createElement("div");
    group.className = "parallax-group"; group.dataset.speed = String(speed);
    group.innerHTML = '<i class="parallax-rose left"></i><i class="parallax-rose right"></i><i class="parallax-rose bottom"></i>';
    layer.appendChild(group);
  });
  document.body.appendChild(layer);
  let velocity = 0;
  let frame = null;
  let lastY = window.scrollY;
  const groups = [...layer.querySelectorAll(".parallax-group")];
  const garlands = [...document.querySelectorAll(".garland-string")];
  const animate = () => {
    const y = window.scrollY;
    groups.forEach((group) => { group.style.transform = `translate3d(0,${y * Number(group.dataset.speed) * -0.12}px,0)`; });
    if (!lowPower) garlands.forEach((string) => { string.style.transform = `rotate(${Math.max(-8,Math.min(8,velocity * 0.08))}deg)`; });
    velocity *= 0.82;
    if (Math.abs(velocity) > 0.1 || y !== lastY) frame = requestAnimationFrame(animate);
    else frame = null;
  };
  const onScroll = () => {
    const y = window.scrollY;
    velocity = y - lastY; lastY = y;
    if (!frame) frame = requestAnimationFrame(animate);
  };
  window.addEventListener("scroll",onScroll,{passive:true});
}

function initMobileDepth() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const sections = [...document.querySelectorAll("body > section:not(#loader):not(#cover)")];
  const targets = sections.map((section) => {
    const target = section.querySelector(".section-shell") || section.querySelector(".arch-frame");
    target?.classList.add("mobile-depth");
    return { section, target };
  }).filter(({ target }) => target);
  let opened = false;
  let frame = null;
  const update = () => {
    frame = null;
    const height = window.innerHeight;
    targets.forEach(({ section, target }) => {
      const bounds = section.getBoundingClientRect();
      const inView = bounds.bottom > -height * .15 && bounds.top < height * 1.15;
      target.classList.toggle("is-in-view", inView);
      if (!inView) return;
      const center = bounds.top + bounds.height / 2;
      const offset = (center - height * .52) / Math.max(height, bounds.height);
      const tilt = Math.max(-3, Math.min(3, offset * -4.4));
      target.style.setProperty("--scroll-tilt", `${tilt.toFixed(2)}deg`);
    });
  };
  const scheduleUpdate = () => {
    if (opened && !frame) frame = requestAnimationFrame(update);
  };
  document.addEventListener("invite:opened", () => {
    opened = true;
    scheduleUpdate();
  }, { once: true });
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
}

function startPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.__scrollPetalsStarted) return;
  window.__scrollPetalsStarted = true;
  let field = document.querySelector(".petal-field");
  if (!field) {
    field=document.createElement("div");
    field.className="petal-field";
    field.setAttribute("aria-hidden","true");
    document.body.appendChild(field);
  }
  const mobile = document.documentElement.dataset.device === "mobile";
  const burstSize = mobile ? 4 : 7;
  const particleLimit = mobile ? 14 : 24;
  const sizes = ["small","medium","large"];
  const colors = ["blush","rose","ivory"];
  const spawn = () => {
    const count = Math.max(0, Math.min(burstSize, particleLimit - field.childElementCount));
    for (let i = 0; i < count; i += 1) {
      const outer = document.createElement("i");
      const inner = document.createElement("i");
      outer.className = "petal-outer";
      inner.className = `petal-inner petal-${sizes[i % sizes.length]} petal-${colors[(i + Math.floor(Math.random() * colors.length)) % colors.length]}`;
      if (i === 0 || Math.random() < .18) inner.classList.add("petal-bloom");
      outer.style.setProperty("--petal-left", `${10 + Math.random() * 80}%`);
      outer.style.setProperty("--petal-duration", `${5.4 + Math.random() * 1.4}s`);
      outer.style.setProperty("--petal-delay", `${i * .18}s`);
      outer.style.setProperty("--petal-drift", `${(Math.random() * 72 - 36).toFixed(0)}px`);
      outer.style.setProperty("--petal-sway", `${2 + Math.random() * 1.5}s`);
      outer.addEventListener("animationend", () => outer.remove(), { once: true });
      outer.appendChild(inner);
      field.appendChild(outer);
    }
    return count;
  };
  const lastBurst = new WeakMap();
  const burstForSection = (section) => {
    const now = performance.now();
    const previous = lastBurst.get(section);
    if (previous !== undefined && now - previous < 5500) return;
    if (!spawn()) return;
    lastBurst.set(section, now);
    section.dataset.petalsShown = "true";
  };
  const sections = [...document.querySelectorAll("body > section:not(#loader):not(#cover)")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) burstForSection(entry.target);
      });
    }, { threshold: .12 });
    sections.forEach((section) => observer.observe(section));
  } else {
    const checkSections = () => {
      sections.forEach((section) => {
        const bounds = section.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
        burstForSection(section);
      });
    };
    window.addEventListener("scroll", checkSections, { passive: true });
    checkSections();
  }
}

function burstConfetti() {
  let field=document.querySelector(".confetti-field");
  if(!field){field=document.createElement("div");field.className="confetti-field";document.body.appendChild(field);}
  const low=document.documentElement.dataset.power==="low";
  for(let i=0;i<(low?15:30);i+=1){
    const piece=document.createElement("i");piece.className="confetti";
    piece.style.left=`${45+Math.random()*10}%`;piece.style.top="35%";
    piece.style.background=i%2?"var(--gold)": "var(--blush)";
    piece.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${(Math.random()-.5)*260}px,${180+Math.random()*160}px) rotate(${180+Math.random()*360}deg)`,opacity:0}],{duration:1800+Math.random()*400,easing:"ease-out"});
  }
  setTimeout(()=>field.replaceChildren(),2200);
}
