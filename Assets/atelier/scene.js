'use strict';
// Adapted from Aether/app.js: preserve .ae-word, .ae-ch and the masked trailing edge.
function prepareCascade(el){
  const label=el.textContent.trim();
  el.setAttribute('aria-label',label);
  el.replaceChildren();
  label.split(/\s+/).forEach(word=>{
    const run=document.createElement('span');
    run.className='ae-word';
    run.setAttribute('aria-hidden','true');
    for(const letter of word){
      const ch=document.createElement('span');
      ch.className='ae-ch';
      ch.textContent=ch.dataset.letter=letter;
      run.append(ch);
    }
    el.append(run);
  });
}
function playCascade(el,delay=0){
  if(!$('.ae-ch',el)) prepareCascade(el);
  if(reduced.matches)return;
  $$('.ae-ch',el).forEach((ch,i)=>ch.animate([
    {opacity:0,filter:'blur(14px)',transform:'translateY(36px)'},{opacity:1,filter:'blur(0px)',transform:'none'}
  ],{duration:1150,delay:delay+i*65,easing:'cubic-bezier(.25,1,.5,1)',fill:'backwards'}));
}
playCascade($('#hero-cascade'),185);
const hero=$('#inicio'),theater=$('#theater'),stageBox=$('#aether-stage');
const realms=[['aether','Eclipse dourado','Dourado','#ecc587'],['solstice','Solstício rubro','Rubro','#ff916e'],['eclipse','Véu astral','Astral','#b5a5ff']];
let scene=0,stage,wordmark,ambient=!reduced.matches;
const toggle=$('#animation');
toggle.checked=ambient;
function initStage(){
  if(stage)return;
  stage=AetherStage.create($('#aether-canvas'));
  stage.setRealm(realms[scene][0]);
  stage.setBloom($('#bloom').checked);
  stage.setMotion(ambient);
}
$$('.ds-realm-pills').forEach(group=>{
  group.innerHTML=realms.map(([key,name,short,color])=>`<button class="ds-realm-btn" data-set-realm="${key}" title="${name}"><i style="--dot:${color}"></i>${short}</button>`).join('');
});
function setRealm(index){
  scene=(index+3)%3;
  const [key,name]=realms[scene];
  root.dataset.realm=key;
  stage?.setRealm(key);
  wordmark?.setRealm(key);
  $('#scene-name').textContent=name;
  $('#card-name').textContent=name;
  $('.level span',card).style.width=((scene+1)/3*100)+'%';
  $('#scene-no').textContent='0'+(scene+1);
  $$('[data-set-realm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.setRealm===key));
  if(ambient)$('.scene-info').animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'});
  renderPalette();
}
$$('[data-set-realm]').forEach(b=>b.onclick=()=>setRealm(realms.findIndex(r=>r[0]===b.dataset.setRealm)));
$$('[data-step]').forEach(b=>b.onclick=()=>setRealm(scene+Number(b.dataset.step)));
setRealm(0);
$('#bloom').onchange=e=>{
  root.style.setProperty('--intensity',e.target.checked?1:.66);
  stage?.setBloom(e.target.checked);
};
const menu=$('#ds-burger');
$$('#ds-menu a').forEach((a,i)=>a.style.setProperty('--order',i));
function closeMenu(){
  document.body.classList.remove('ds-menu-open');
  menu.setAttribute('aria-expanded','false');
}
menu.onclick=()=>menu.setAttribute('aria-expanded',document.body.classList.toggle('ds-menu-open'));
$('#ds-nav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('ds-menu-open')){closeMenu();menu.focus()}});
matchMedia('(min-width: 981px)').onchange=closeMenu;
document.addEventListener('click',e=>{
  if(e.target.closest('[data-open-drawer]')){closeMenu();$('#atelier').showModal()}
  if(e.target.closest('[data-close]'))e.target.closest('dialog').close();
  if(e.target.matches('dialog:not(#theater)')){
    const r=e.target.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();
  }
});
const full=$('.fullscreen');
full.hidden=!document.fullscreenEnabled;
full.onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}
  catch{toast('Tela cheia indisponível neste navegador')}
};
document.onfullscreenchange=()=>{
  full.innerHTML=icon(document.fullscreenElement?'contract':'expand');
  full.setAttribute('aria-label',document.fullscreenElement?'Sair da tela cheia':'Tela cheia');
};
// Slow detuned sine chords, audible only after an explicit action.
let audio,bus,suspendTimer;
async function setAudio(on){
  clearTimeout(suspendTimer);
  try{
    if(!audio){
      audio=new AudioContext();
      bus=audio.createGain();
      bus.gain.value=0;bus.connect(audio.destination);
      [110,164.81,220.2,277.18,329.63,440.8].forEach((hz,i)=>{
        const tone=audio.createOscillator(),volume=audio.createGain(),lfo=audio.createOscillator(),depth=audio.createGain();
        tone.frequency.value=hz;volume.gain.value=.12/(i+1);lfo.frequency.value=.035+.013*i;depth.gain.value=.085/(i+1);
        lfo.connect(depth).connect(volume.gain);tone.connect(volume).connect(bus);
        tone.start();lfo.start();
      });
    }
    if(on)await audio.resume();
    bus.gain.setTargetAtTime(on ? .48 : 0,audio.currentTime,.28);
    if(!on)suspendTimer=setTimeout(()=>audio.suspend(),1450);
  }catch{on=false;toast('Áudio indisponível neste navegador')}
  $('#audio').checked=on;
  $('.sound').setAttribute('aria-pressed',on);
  $('.sound span:last-child').textContent=on?'Som ligado':'Som desligado';
}
$('.sound').onclick=()=>setAudio(!$('#audio').checked);
$('#audio').onchange=e=>setAudio(e.target.checked);
const dust=$('#dust'),ctx=dust.getContext('2d');
const points=Array.from({length:280},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
let mx=0,my=0,tx=0,ty=0,raf=0,lastFrame=0;
function resizeDust(){
  const dpr=Math.min(devicePixelRatio,1.5);
  dust.width=innerWidth*dpr;dust.height=innerHeight*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
}
function drawDust(now){
  raf=requestAnimationFrame(drawDust);
  if(now-lastFrame<32)return;
  lastFrame=now;
  const t=now*.001,w=innerWidth,h=innerHeight;
  mx+=(tx-mx)*.085;my+=(ty-my)*.085;
  hero.style.setProperty('--mx',mx*6+'px');
  hero.style.setProperty('--my',my*5+'px');
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle=realms[scene][3];ctx.shadowColor=ctx.fillStyle;
  for(const [x,y,z,phase] of points){
    const px=((x*w+t*(2+z*3)+mx*z*14+w)%(w+12))-6;
    const py=((y*h-t*(1.8+z*5)+Math.sin(t*.29+phase)*10+my*z*9)%(h+12)+h+12)%(h+12)-6;
    const center=Math.hypot(px/w-.5,py/h-.48);
    ctx.globalAlpha=(.52+.43*Math.sin(t*.94+phase))*Math.min(1,center*2.4);
    ctx.shadowBlur=z>.89?6:0;
    ctx.beginPath();ctx.arc(px,py,.32+1.18*z**4,0,Math.PI*2);ctx.fill();
  }
}
resizeDust();
addEventListener('resize',resizeDust);
addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!ambient)return;
  tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;
  hero.style.setProperty('--reflection',(50+tx*23)+'%');
},{passive:true});
function setMotion(on){
  ambient=on;toggle.checked=on;
  root.classList.toggle('quiet',!on);
  stage?.setMotion(on);
  cancelAnimationFrame(raf);
  if(on){raf=requestAnimationFrame(drawDust);if(scrollY>innerHeight*.12)initStage()}
  else ctx.clearRect(0,0,innerWidth,innerHeight);
}
toggle.onchange=()=>setMotion(toggle.checked);
reduced.onchange=()=>setMotion(!reduced.matches);
setMotion(ambient);

// Scroll spy based on the IX-7 catalog, adapted to a single, continuous page.
const chapters=$$('main>section'),navLinks=$$('.ds-view-link',$('#ds-menu'));
let current=-1,scrollPending=false;
function updateOverviewScroll(){
  scrollPending=false;
  const y=scrollY,h=innerHeight;
  $('#ds-nav').classList.toggle('scrolled',y>30);
  $('#progress').style.transform='scaleX('+y/Math.max(1,root.scrollHeight-h)+')';
  const active=Math.max(0,chapters.findLastIndex(s=>s.getBoundingClientRect().top<=h*.34));
  if(current!==active){
    current=active;
    navLinks.forEach((a,i)=>{
      a.classList.toggle('is-active',i===active);
      if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
  }
  if(!theater.open){
    if(y>h*.12&&ambient)initStage();
    stage?.setProgress(y/Math.max(1,root.scrollHeight-h));
  }
}
function queueScroll(){
  if(!scrollPending)requestAnimationFrame(updateOverviewScroll);
  scrollPending=true;
}
addEventListener('scroll',queueScroll,{passive:true});
addEventListener('resize',queueScroll);
updateOverviewScroll();
const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(isIntersecting){
      if(!target.classList.contains('revealed')&&ambient){
        target.animate([{opacity:0,translate:'0 18px',filter:'blur(8px)'},{opacity:1,translate:'none',filter:'none'}],{duration:900,easing:'cubic-bezier(.22,1,.36,1)'});
        const replayBtn=$('[data-replay]',target);
        if(replayBtn)replay(+replayBtn.dataset.replay);
      }
      target.classList.add('revealed');
    }else target.classList.remove('revealed');
  }
},{threshold:0});
$$('[data-reveal]').forEach(el=>observer.observe(el));
new IntersectionObserver(([entry],o)=>{
  if(entry.isIntersecting&&ambient){
    wordmark=AetherWordmark.create($('#wordmark'));
    o.disconnect();
  }
},{rootMargin:'180px'}).observe($('#wordmark'));

// One stage is shared by the catalog and the five-act player.
const acts=['Eclipse','Hélice','Ondas','Vórtice','Galáxia'];
const stops=[0,.25,.52,.78,1];
let seconds=0,actIndex=-1,playing=false,frameId,start;
function seek(value,instant=false){
  seconds=Math.max(0,Math.min(20,value));
  const i=Math.min(4,Math.floor(seconds/4));
  const phase=Math.max(0,Math.min(1,(seconds%4-2.6)/1.4));
  const blend=phase*phase*(3-2*phase);
  stage.setProgress(stops[i]+((stops[i+1]??1)-stops[i])*blend,instant);
  if(i!==actIndex){
    actIndex=i;
    $('#act').textContent='Ato 0'+(i+1)+' / 05';
    $('#act-name').textContent=acts[i];
    playCascade($('#act-name'));
    theater.style.setProperty('--act-tint',i*32+'deg');
  }
  $('#scrub').value=seconds;
  $('#time').textContent='00:'+String(Math.floor(seconds)).padStart(2,'0')+' / 00:20';
}
function tick(now){
  if(!playing)return;
  seek((now-start)/1000);
  if(seconds>=20)setPlaying(false);else frameId=requestAnimationFrame(tick);
}
function setPlaying(state){
  playing=state;
  cancelAnimationFrame(frameId);
  if(playing){
    if(seconds>=20)seek(0,true);
    start=performance.now()-seconds*1000;
    frameId=requestAnimationFrame(tick);
  }
  const ended=seconds>=20;
  $('#playback').innerHTML=icon(playing?'pause':ended?'reset':'play');
  $('#playback').setAttribute('aria-label',playing?'Pausar':ended?'Repetir':'Reproduzir');
  stage.setMotion(playing);
  theater.classList.toggle('paused',!playing);
}
$$('[data-cinema]').forEach(b=>b.onclick=()=>{
  initStage();
  theater.prepend(stageBox);
  theater.showModal();
  actIndex=-1;
  seek(0,true);
  if(ambient)stage.replayIntro();
  setPlaying(ambient);
});
$('#playback').onclick=()=>setPlaying(!playing);
$('#scrub').oninput=e=>{
  seek(Number(e.target.value),true);
  if(playing)start=performance.now()-seconds*1000;
  else setPlaying(false);
};
theater.onclose=()=>{
  setPlaying(false);
  document.body.insertBefore(stageBox,dust);
  stage.setMotion(ambient);
  updateOverviewScroll();
};
