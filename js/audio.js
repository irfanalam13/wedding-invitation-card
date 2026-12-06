function initAudio() {
  const data=INVITE.music||{};
  if(!data.src && data.youtubeUrl){
    const button=document.createElement("a");
    button.className="site-button music-button";button.textContent="Our song";
    button.href=data.youtubeUrl;button.target="_blank";button.rel="noopener noreferrer";
    document.body.appendChild(button);return;
  }
  if(!data.src)return;
  let audio=null,playing=false,wasPlaying=false;
  const button=document.createElement("button");
  button.className="site-button music-button";button.setAttribute("aria-pressed","false");
  button.setAttribute("aria-label","Play music");button.textContent="Play";
  document.body.appendChild(button);
  const volume=document.createElement("input");
  volume.type="range";volume.min="0";volume.max="100";volume.value="40";
  volume.className="music-volume";volume.setAttribute("aria-label","Music volume");
  volume.style.cssText="position:fixed;z-index:700;right:max(5.5rem,env(safe-area-inset-right));bottom:max(1.45rem,env(safe-area-inset-bottom));width:82px";
  document.body.appendChild(volume);
  const ensure=()=>{if(!audio){audio=new Audio(data.src);audio.loop=data.loop!==false;audio.volume=0;}return audio;};
  window.startMusic=async()=>{
    const track=ensure();
    if(playing)return;
    try{
      await track.play();playing=true;wasPlaying=true;
      button.setAttribute("aria-pressed","true");button.setAttribute("aria-label","Pause music");button.textContent="Pause";
      const start=performance.now();
      const ramp=(now)=>{const amount=Math.min((now-start)/3000,1);track.volume=amount*.4;if(amount<1)requestAnimationFrame(ramp);};
      requestAnimationFrame(ramp);
    }catch(error){playing=false;button.textContent="Play";button.setAttribute("aria-pressed","false");}
  };
  window.pauseMusic=()=>{
    if(!audio)return;
    audio.pause();playing=false;wasPlaying=false;
    button.setAttribute("aria-pressed","false");button.setAttribute("aria-label","Play music");button.textContent="Play";
  };
  button.addEventListener("click",()=>playing?window.pauseMusic():window.startMusic());
  volume.addEventListener("input",()=>{if(audio)audio.volume=Number(volume.value)/100;});
  document.addEventListener("visibilitychange",()=>{
    if(!audio)return;
    if(document.hidden&&playing){audio.pause();}
    else if(!document.hidden&&wasPlaying)trackPlay();
  });
  const trackPlay=async()=>{try{await ensure().play();playing=true;}catch(error){playing=false;}};
}
