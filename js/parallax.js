function initParallax() {
  const lowPower = document.documentElement.dataset.power === "low";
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

function startPetals() {
  if (window.__petalRun) return;
  window.__petalRun = true;
  let field = document.querySelector(".petal-field");
  if (!field) { field=document.createElement("div");field.className="petal-field";document.body.appendChild(field); }
  const low = document.documentElement.dataset.power === "low";
  for(let i=0;i<(low?8:20);i+=1) {
    const petal=document.createElement("i");petal.className="petal";
    petal.style.left=`${Math.random()*100}%`;
    petal.style.animation=`petalFall ${5+Math.random()*4}s linear ${Math.random()*1}s forwards`;
    petal.style.transform=`rotate(${Math.random()*360}deg)`;
    field.appendChild(petal);
  }
  setTimeout(() => {field.replaceChildren();window.__petalRun=false;},9000);
}

function burstConfetti() {
  let field=document.querySelector(".confetti-field");
  if(!field){field=document.createElement("div");field.className="confetti-field";document.body.appendChild(field);}
  for(let i=0;i<40;i+=1){
    const piece=document.createElement("i");piece.className="confetti";
    piece.style.left=`${45+Math.random()*10}%`;piece.style.top="35%";
    piece.style.background=i%2?"var(--gold)": "var(--blush)";
    piece.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(${(Math.random()-.5)*260}px,${180+Math.random()*160}px) rotate(${180+Math.random()*360}deg)`,opacity:0}],{duration:1800+Math.random()*400,easing:"ease-out"});
  }
  setTimeout(()=>field.replaceChildren(),2200);
}
