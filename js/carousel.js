class Carousel3D {
  constructor({ container, items, renderItem, loop=true, onChange=()=>{} }) {
    this.container = container;
    this.items = items || [];
    this.renderItem = renderItem;
    this.loop = loop;
    this.onChange = onChange;
    this.index = 0;
    this.cards = [];
    this.cleanups = [];
    this.build();
  }
  get size() { return this.items.length; }
  build() {
    this.container.textContent = "";
    if (!this.size) { this.container.innerHTML = '<p class="empty-state">More details coming soon.</p>'; return; }
    this.items.forEach((item, i) => {
      const card = this.renderItem(item, i);
      card.className = `${card.className} carousel-card`.trim();
      card.setAttribute("role","group");
      card.setAttribute("aria-roledescription","slide");
      this.container.appendChild(card);
      this.cards.push(card);
      card.addEventListener("click", () => { if (i !== this.index) this.goTo(i); });
    });
    this.bindInput();
    this.update();
  }
  offset(i) {
    let d = i - this.index;
    if (this.loop && this.size > 1) {
      if (d > this.size / 2) d -= this.size;
      if (d < -this.size / 2) d += this.size;
    }
    return d;
  }
  update() {
    const compact = window.matchMedia("(max-width: 600px)").matches;
    this.cards.forEach((card, i) => {
      const d = this.offset(i);
      card.classList.toggle("is-active", d === 0);
      card.setAttribute("aria-hidden", d === 0 ? "false":"true");
      card.tabIndex = d === 0 ? 0 : -1;
      if (d === 0) card.style.cssText = "transform:translateX(0) translateZ(0) scale(1) rotateY(0);opacity:1;pointer-events:auto;";
      else if (Math.abs(d) === 1) card.style.cssText = `transform:translateX(${d * (compact ? 92 : 62)}%) translateZ(-120px) scale(${compact ? .82 : .86}) rotateY(${-d * (compact ? 20 : 32)}deg);opacity:${compact ? .45 : .7};pointer-events:auto;`;
      else card.style.cssText = "transform:translateZ(-300px) scale(.7);opacity:0;pointer-events:none;";
    });
    this.onChange(this.index);
  }
  next() { if (this.size) this.goTo(this.loop ? (this.index + 1) % this.size : Math.min(this.index + 1,this.size - 1)); }
  prev() { if (this.size) this.goTo(this.loop ? (this.index - 1 + this.size) % this.size : Math.max(this.index - 1,0)); }
  goTo(i) { if (this.size) { this.index = (i + this.size) % this.size; this.update(); } }
  bindInput() {
    let startX = null; let startY = null;
    const down = (event) => { startX=event.clientX; startY=event.clientY; };
    const up = (event) => {
      if (startX === null) return;
      const dx=event.clientX-startX, dy=event.clientY-startY;
      if (Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)) dx<0 ? this.next():this.prev();
      startX=null;
    };
    const key = (event) => { if(event.key==="ArrowRight"){event.preventDefault();this.next();} if(event.key==="ArrowLeft"){event.preventDefault();this.prev();} };
    this.container.addEventListener("pointerdown",down); this.container.addEventListener("pointerup",up);
    this.container.addEventListener("keydown",key);
    this.cleanups.push(() => {this.container.removeEventListener("pointerdown",down);this.container.removeEventListener("pointerup",up);this.container.removeEventListener("keydown",key);});
  }
  destroy() { this.cleanups.forEach((cleanup) => cleanup()); }
}
