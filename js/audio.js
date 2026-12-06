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
  let audio=null,playing=false,wasPlaying=false,muted=false;
  let mutedVolume=40;
  const controls=document.createElement("div");
  controls.className="audio-controls";
  controls.setAttribute("role","group");
  controls.setAttribute("aria-label","Audio controls");
  const button=document.createElement("button");
  button.type="button";button.className="audio-control music-button";button.setAttribute("aria-pressed","false");
  button.setAttribute("aria-label","Play music");button.title="Play music";
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  controls.appendChild(button);
  const volume=document.createElement("input");
  volume.type="range";volume.min="0";volume.max="100";volume.value="40";
  volume.className="music-volume";volume.setAttribute("aria-label","Music volume");volume.setAttribute("title","Music volume");
  controls.appendChild(volume);
  const muteButton=document.createElement("button");
  muteButton.type="button";muteButton.className="audio-control mute-button";
  muteButton.setAttribute("aria-pressed","false");
  muteButton.setAttribute("aria-label","Mute music");
  muteButton.title="Mute music";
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
    button.setAttribute("aria-pressed",playing?"true":"false");
    button.setAttribute("aria-label",playing?"Pause music":"Play music");
    button.title=playing?"Pause music":"Play music";
    button.innerHTML=playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    muteButton.setAttribute("aria-pressed",muted?"true":"false");
    muteButton.setAttribute("aria-label",muted?"Unmute music":"Mute music");
    muteButton.title=muted?"Unmute music":"Mute music";
    muteButton.classList.toggle("is-muted",muted);
  };
  window.startMusic=async()=>{
    const track=ensure();
    if(playing)return;
    try{
      await track.play();playing=true;wasPlaying=true;
      status.textContent="";
      updateControls();
      const start=performance.now();
      const ramp=(now)=>{const amount=Math.min((now-start)/3000,1);track.volume=muted?0:amount*(Number(volume.value)/100);if(amount<1)requestAnimationFrame(ramp);};
      requestAnimationFrame(ramp);
    }catch(error){playing=false;wasPlaying=false;status.textContent="Playback was blocked. Tap Play music to try again.";updateControls();}
  };
  window.pauseMusic=()=>{
    if(!audio)return;
    audio.pause();playing=false;wasPlaying=false;
    updateControls();
  };
  button.addEventListener("click",()=>playing?window.pauseMusic():window.startMusic());
  volume.addEventListener("input",()=>{mutedVolume=Number(volume.value);if(audio&&!muted)audio.volume=mutedVolume/100;if(mutedVolume===0)muted=true;else if(muted)muted=false;updateControls();});
  muteButton.addEventListener("click",()=>{
    muted=!muted;
    if(!muted&&Number(volume.value)===0)volume.value=String(mutedVolume||40);
    updateControls();
    if(audio)audio.volume=muted?0:Number(volume.value)/100;
  });
  document.addEventListener("visibilitychange",()=>{
    if(!audio)return;
    if(document.hidden&&playing){audio.pause();}
    else if(!document.hidden&&wasPlaying)trackPlay();
  });
  const trackPlay=async()=>{try{await ensure().play();playing=true;}catch(error){playing=false;}};
}
