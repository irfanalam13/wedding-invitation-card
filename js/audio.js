function initAudio() {
  const data=INVITE.music||{};
  if(data.mode==="none"){return;}
  if(!data.src && data.youtubeUrl){
    const button=document.createElement("a");
    button.className="site-button music-button";button.textContent="Our song";
    button.href=data.youtubeUrl;button.target="_blank";button.rel="noopener noreferrer";
    document.body.appendChild(button);return;
  }
  if(!data.src)return;
  let audio=null,playing=false,starting=false,wasPlaying=false,muted=false;
  const defaultVolume=.4;
  const controls=document.createElement("div");
  controls.className="audio-controls";
  controls.setAttribute("role","group");
  controls.setAttribute("aria-label","Audio controls");
  const muteButton=document.createElement("button");
  muteButton.type="button";muteButton.className="audio-control mute-button";
  muteButton.setAttribute("aria-pressed","false");
  muteButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4 4 0 0 0-2-3.46v6.92a4 4 0 0 0 2-3.46z" fill="currentColor"/><path class="mute-slash" d="m17 8 5 8m0-8-5 8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  controls.appendChild(muteButton);
  const status=document.createElement("span");
  status.className="sr-only";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
  controls.appendChild(status);
  document.body.appendChild(controls);
  const ensure=()=>{if(!audio){
    audio=new Audio(data.src);
    audio.loop=data.loop!==false;
    audio.volume=0;
    audio.preload="metadata";
    audio.addEventListener("ended",()=>{
      if(!playing||document.hidden)return;
      try{
        audio.currentTime=0;
        const restart=audio.play();
        if(restart&&typeof restart.catch==="function")restart.catch(()=>{});
      }catch(error){/* The browser blocked the restart. */}
    });
  }return audio;};
  const updateControls=()=>{
    const label=playing?(muted?"Unmute music":"Mute music"):starting?"Starting music":"Start music";
    muteButton.setAttribute("aria-pressed",muted?"true":"false");
    muteButton.setAttribute("aria-label",label);
    muteButton.title=label;
    muteButton.classList.toggle("is-muted",muted);
  };
  window.startMusic=async()=>{
    const track=ensure();
    if(playing||starting)return;
    starting=true;
    updateControls();
    try{
      await track.play();playing=true;wasPlaying=true;starting=false;
      status.textContent="";
      updateControls();
      const start=performance.now();
      const ramp=(now)=>{const amount=Math.min((now-start)/3000,1);track.volume=muted?0:amount*defaultVolume;if(amount<1)requestAnimationFrame(ramp);};
      requestAnimationFrame(ramp);
    }catch(error){playing=false;starting=false;wasPlaying=false;status.textContent="Music could not start automatically. Press the speaker button to retry.";updateControls();}
  };
  window.pauseMusic=()=>{
    if(!audio)return;
    audio.pause();playing=false;wasPlaying=false;
    updateControls();
  };
  muteButton.addEventListener("click",()=>{
    if(!playing){void window.startMusic();return;}
    muted=!muted;
    updateControls();
    if(audio)audio.volume=muted?0:defaultVolume;
  });
  document.addEventListener("visibilitychange",()=>{
    if(!audio)return;
    if(document.hidden&&playing){audio.pause();}
    else if(!document.hidden&&wasPlaying)trackPlay();
  });
  const trackPlay=async()=>{
    try{await ensure().play();playing=true;status.textContent="";updateControls();}
    catch(error){playing=false;status.textContent="Music could not resume. Press the speaker button to retry.";updateControls();}
  };
}
