'use strict';
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const icons = {
  sliders:['Ajustes','M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'],
  play:['Reproduzir','M6 4.5Q6 3 7.5 4l12 7q1.5 1 0 2l-12 7Q6 21 6 19.5Z'],
  pause:['Pausar','M8 5v14M16 5v14'],left:['Anterior','M20 12H4m7-7-7 7 7 7'],right:['Próximo','M4 12h16m-7-7 7 7-7 7'],
  up:['Subir','M12 20V4m-7 7 7-7 7 7'],down:['Descer','M12 4v16m-7-7 7 7 7-7'],
  expand:['Ampliar','M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'],contract:['Reduzir','M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6'],
  close:['Fechar','M5 5l14 14M5 19 19 5'],check:['Concluir','m4 12 5 5L20 6'],plus:['Adicionar','M12 4v16M4 12h16'],
  type:['Texto','M4 8V4h16v4M12 4v16m-4 0h8'],copy:['Copiar','M9 9h12v12H9zM15 6V3H3v12h3'],
  reset:['Repetir','M3 4v6h6M3 10a9 9 0 1 1 1 7'],search:['Buscar','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6'],
  star:['Estrela','M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z'],
  sun:['Sol','M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'],
  moon:['Lua','M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z'],
  orbit:['Órbita','M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M2 17C0 12 20 3 22 7S4 22 2 17Z'],
  layers:['Camadas','M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5'],
  info:['Informação','M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v6m0-10v.5'],
  compass:['Bússola','M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M17 7l-3 7-7 3 3-7Z'],
  pulse:['Sinal','M1 12h5l3-9 5 18 3-9h6']
};
function icon(key,size=24) {
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ico" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key][1]}"/></svg>`;
}
$$('[data-icon]').forEach(node=>node.outerHTML=icon(node.dataset.icon));
let notice;
function toast(msg){
  const box=$('.toast');
  box.textContent=msg;
  box.classList.add('show');
  clearTimeout(notice);
  notice=setTimeout(()=>box.classList.remove('show'),2200);
}
async function copy(value,what) {
  try { await navigator.clipboard.writeText(value); toast(what+' copiado'); }
  catch {
    const dialog=$('#copy-fallback'), area=$('textarea',dialog);
    area.value=value;
    dialog.showModal();
    area.select();
  }
}
const families=[
  ['Cinzel','display','Títulos','TTF variável · 400–900'],
  ['Google Sans Flex','editorial','Editorial','TTF · 200, 300, 400'],
  ['Onest','ui','Interface','WOFF2 variável · 100–900'],
  ['IBM Plex Mono','mono','Dados','WOFF2 · 400']
];
const styleOf = key=>getComputedStyle(root).getPropertyValue('--'+key).trim();
$('#families').innerHTML=families.map(([name,key,role,range])=>`<article class="plate"><span class="micro">${role}</span><div style="font-family:var(--font-${key})">Aa</div><h3>${name}</h3><p>${range}</p><code>${styleOf('font-'+key)}</code></article>`).join('')+
  '<p class="loading-note">Arquivos locais com font-display: swap. A Cinzel é usada na abertura. As demais famílias carregam conforme o uso.</p>';
// Nome, exemplo, família, peso, tamanho, entrelinha, tracking, caixa.
const scale=[
  ['H1','Aether',0,400,'clamp(60px, min(13.9vw, 23vh), 320px)',1.08,.064,true],
  ['H2','Tipografia',0,400,'clamp(34px, 5.2vw, 82px)',1.02,.015,false],
  ['H3','Horizonte',1,300,'clamp(30px, 3vw, 48px)',1.12,-.025],
  ['H4','Céu aberto',1,300,'clamp(25px, 2.4vw, 36px)',1.2,-.015],
  ['H5','Luz do hemisfério',2,500,'22px',1.3,-.012],
  ['H6','Fases da Lua',2,500,'18px',1.4,0],
  ['Body-lg','O último raio de sol atravessa o vale.',1,300,'clamp(16px, 1.29vw, 23px)',1.55,.02],
  ['Body','O eclipse começa pouco antes do anoitecer.',2,400,'15px',1.6,0],
  ['Body-sm','Acompanhe a trajetória da sombra.',2,400,'13px',1.55,0],
  ['Caption','Serra da Mantiqueira, 18h42',3,400,'11px',1.5,.035],
  ['Label','Coordenadas celestes',3,400,'10.5px',1.45,.14,true],
  ['Helper','Use as setas para mudar a cena.',2,400,'12px',1.5,.01]
];
$('#types').innerHTML=scale.map(([role,example,f,w,size,lh,ls,upper],i)=>{
  const [face,key]=families[f];
  const transform=upper?'uppercase':'none';
  const css=`font-family:var(--font-${key});font-weight:${w};font-size:${size};line-height:${lh};letter-spacing:${ls}em;text-transform:${transform}`;
  return `<details class="ds-type" ${i===0?'open':''}><summary><span class="micro">${role}</span><span class="type-sample"><span class="sample" style="${css}">${example}</span></span><span class="face">${face} · ${w}</span>${icon('plus')}</summary>
    <dl>${[['Família',face],['Peso',w],['Tamanho','<output></output>'],['Entrelinha',lh],['Espaço',ls+'em'],['Caixa',transform]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <div class="spec-code"><code>${size}</code><button class="subtle" data-type="${i}">${icon('copy')}Copiar CSS</button></div></details>`;
}).join('');
function fitType(){
  const heroStyle=getComputedStyle($('#hero-cascade'));
  const titleStyle=getComputedStyle($('#tipografia-title'));
  const first=$('.sample');
  first.style.fontSize=heroStyle.fontSize;
  first.style.letterSpacing=heroStyle.letterSpacing;
  $$('.sample')[1].style.fontSize=titleStyle.fontSize;
  const small=innerWidth<=580;
  const formula=small?'19vw':innerWidth<=760?'18vw':innerHeight<=610?'min(14vw, 20vh)':scale[0][4];
  const sizes=[formula,small?'clamp(27px, 9.3vw, 48px)':scale[1][4]];
  $$('.ds-type').slice(0,2).forEach((row,i)=>$('.spec-code code',row).textContent=sizes[i]);
  $$('.ds-type dd')[4].textContent=small?'0.038em':'0.064em';
  $$('.sample').forEach((s,i)=>{
    const row=s.closest('details'), holder=s.parentElement;
    s.textContent=$('#specimen').value||scale[i][1];
    $('output',row).textContent=parseFloat(getComputedStyle(s).fontSize).toFixed(1)+'px';
    const ratio=Math.min(1,holder.clientWidth/Math.max(1,s.offsetWidth),105/s.offsetHeight);
    s.style.transform='scale('+ratio+')';
    holder.style.height=(s.offsetHeight*ratio)+'px';
  });
}
$('#specimen').oninput=fitType;
$('#reset-type').onclick=()=>{$('#specimen').value='';fitType()};
$$('[data-type]').forEach(b=>b.onclick=()=>{
  const row=b.closest('details');
  const style=$('.sample',row).style;
  const css=['font-family','font-weight','font-size','line-height','letter-spacing','text-transform'].map(key=>{
    const value=key==='font-size'?$('.spec-code code',row).textContent:key==='letter-spacing'?$$('dd',row)[4].textContent:style.getPropertyValue(key);
    return key+': '+value+';';
  }).join('\n');
  copy(css,'CSS');
});
addEventListener('resize',fitType);
document.fonts.ready.then(fitType);
fitType();

const palette=[
  ['accent-gold','Primária','Foco e destaques'],
  ['accent-cool','Secundária','Links e luz fria'],
  ['accent-warm','Acento','Ponto médio de Aurora'],
  ['gold','Decorativa','Filetes, ação e item ativo'],
  ['bg-void','Obsidiana','Neutro · fundo da página'],
  ['bg-obsidian','Basalto','Neutro · fundo dos painéis'],
  ['ink-bone','Marfim','Neutro · texto e bordas'],
  ['muted','Névoa','Neutro · texto auxiliar'],
  ['color-accent','Estável','Feedback · sucesso'],
  ['danger','Alerta','Feedback · erro']
];
const rgb=hex=>hex.match(/[0-9a-f]{2}/gi).map(c=>parseInt(c,16));
function hsl([r,g,b]){
  r/=255;g/=255;b/=255;
  const m=Math.max(r,g,b),n=Math.min(r,g,b),d=m-n,l=(m+n)/2;
  const h=!d?0:m===r?(g-b)/d:m===g?(b-r)/d+2:(r-g)/d+4;
  const s=d?d/(1-Math.abs(2*l-1)):0;
  return `${Math.round(h*60+360)%360}° ${Math.round(s*100)}% ${Math.round(l*100)}%`;
}
function luminance(hex){
  return rgb(hex).reduce((total,c,i)=>{
    c/=255;
    return total+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
  },0);
}
function renderPalette(){
  $('#palette').innerHTML=palette.map(([token,name,use])=>{
    const hex=styleOf(token).toUpperCase(),v=rgb(hex),bg=token.startsWith('bg');
    const l=[luminance(hex),luminance(styleOf(bg?'ink-bone':'bg-void'))].sort((a,b)=>b-a);
    const ratio=(l[0]+.05)/(l[1]+.05);
    return `<button class="ds-sw plate" style="--chip:${hex}" aria-label="Copiar ${name}, ${hex}" data-hex="${hex}">
      <span class="bands">${[100,60,30,10].map(o=>`<i style="opacity:${o/100}"></i>`).join('')}</span>
      <span class="steps">100%　60%　30%　10%</span>
      <strong>${name} ${icon('copy')}</strong><span>${use}</span>
      <code>--${token}</code><code>${hex}</code><code>RGB ${v.join(' ')}</code><code>HSL ${hsl(v)}</code>
      <span class="ratio">${ratio.toFixed(2)} ∶ 1 · ${ratio>=7?'AAA':ratio>=4.5?'AA':'Só decorativo'} / ${bg?'Marfim':'Obsidiana'}</span></button>`;
  }).join('');
  $$('[data-hex]').forEach(b=>b.onclick=()=>copy(b.dataset.hex,b.dataset.hex));
}
$('[data-copy-theme]').onclick=()=>copy(':root {\n'+[...palette.map(p=>p[0]),'accent-gradient','surface-glass','surface-glass-hover','border-hair','border-hair-strong'].map(key=>'  --'+key+': '+styleOf(key)+';').join('\n')+'\n}','CSS');

// Live component anatomy and interaction notes are kept with their specimens.
const examples=[
  ['Botões','.ae-btn-aurora · .ae-btn-glass',
    `<button class="ae-btn-aurora" data-open-drawer>Personalizar ${icon('sliders')}</button><button class="ae-btn-glass" data-cinema><i class="ae-ring"></i>${icon('play')} Assistir</button><button class="ae-btn-glass" disabled>Indisponível</button>`,
    'Ação principal em luz sólida e alternativa em vidro. Onest 450, 14 px, altura de 52 px, laterais de 25 px e raio de cápsula.',
    'O foco ganha contorno de 2 px. O cursor eleva 2 px com mola de 420 ms. O clique reduz a 97%. O atributo disabled bloqueia a ação.'],
  ['Campos de entrada','.field · .helper',
    `<form id="example-form" novalidate><label for="email">E-mail de contato</label><div class="field">${icon('info')}<input type="email" id="email" required placeholder="nome@exemplo.com" aria-describedby="hint" autocomplete="off"><button aria-label="Validar e-mail">${icon('right')}</button></div><p id="hint" class="helper" role="status">Teste a validação local. Nenhum e-mail será enviado.</p></form>`,
    'Rótulo Onest 13 px, campo de 48 px, raio de 12 px e ajuda de 12 px. Use um rótulo permanente e associe a ajuda por aria-describedby.',
    'Foco com brilho em 280 ms. Enter ou a seta valida o formato, sinalizando erro em coral ou sucesso em verde. Desabilitado perde opacidade e foco.'],
  ['Cards','.telemetry-card · .ae-brackets',
    `<button class="telemetry-card ae-brackets" data-step="1" aria-label="Mudar para a próxima cena"><i class="ae-c tl"></i><i class="ae-c tr"></i><i class="ae-c bl"></i><i class="ae-c br"></i><span class="micro">Cena ativa ${icon('right')}</span><strong id="card-name">Eclipse dourado</strong><span class="level"><span></span></span></button>`,
    'Painel de telemetria do IX-7 com cantos de 13 px do Aether, recuo de 24 px, título de 22 px e linha de progresso de 2 px.',
    'O cursor dirige a luz. Foco e hover destacam a moldura. Clique, Enter ou Espaço avançam a cena e a barra acompanha a seleção em 650 ms.'],
  ['Navegação','.ds-views · .ds-view-link',
    `<nav class="demo-nav" aria-label="Exemplo de navegação"><svg class="ds-brand-mark"><use href="#brand"/></svg><a class="ds-view-link" href="#inicio">Início</a><a class="ds-view-link" href="#cores">Cores</a><a class="ds-view-link is-active" href="#componentes" aria-current="location">Componentes</a></nav>`,
    'Barra fixa de 76 a 104 px no desktop e 72 px no celular. Links Onest 13 px. No exemplo, os atalhos levam às seções da página.',
    'Um filete se abre do centro em 500 ms. O destino atual recebe aria-current. Até 980 px, o menu principal abre em camadas e fecha com Escape.'],
  ['Seções','.ov-section · [data-reveal]',
    `<div class="sample-section"></div><a href="#movimento" class="section-title">Movimento ${icon('down')}</a>`,
    'Capítulos com até 1200 px e margens fluidas. A abertura ocupa 100 svh. Gradientes escuros protegem o texto e separam o cenário da leitura.',
    'Ao entrar na tela, conteúdo e título sobem 18 px e perdem desfoque em 900 ms. O fundo responde à rolagem. A seta navega até Movimento.'],
  ['Modais','dialog · #atelier',
    `<button class="ae-btn-glass" data-open-drawer aria-haspopup="dialog">${icon('layers')} Abrir ateliê</button>`,
    'Janela nativa de até 450 px, raio de 24 px e fundo escurecido. O título identifica a janela. A área interna rola em telas baixas.',
    'Entrada de 450 ms. Tab percorre os controles internos. Escape, clique fora ou Concluir fecham o painel e devolvem o foco. Ajustes entram em vigor imediatamente.'],
  ['Badges','.nominal-line · .badge',
    `<span class="badge nominal-line"><span></span>Estável</span><span class="badge">${icon('star')}Destaque</span><span class="badge error">${icon('info')}Alerta</span>`,
    'Cápsula de 30 px, recuo horizontal de 12 px, texto de 12 px e ícone de 14 px. Verde para sucesso, ouro para destaque e coral para alerta.',
    'Estado informativo sem ação ou foco. O pulso do sinal dura 2 s. O texto identifica o estado mesmo sem cor ou animação.'],
  ['Tooltips','.hint · [role=tooltip]',
    `<span class="hint"><button class="circle" aria-label="Sobre o palco" aria-describedby="tip">${icon('info')}</button><span id="tip" role="tooltip">O fundo reage à rolagem.</span></span>`,
    'Ajuda curta em Onest 13 px, com recuo de 10 × 14 px, raio de 8 px e distância de 10 px. O acionador referencia o texto com aria-describedby.',
    'Hover, foco ou toque mostram a dica em 280 ms. Escape e saída de foco ou do ponteiro a ocultam. Evite ações dentro da dica.']
];
$('#components').innerHTML=examples.map(([name,ref,demo,structure,states],i)=>`<article class="ds-spec plate" data-reveal>
  <div class="topline"><h3>${name}</h3><span class="micro">UI / 0${i+1}</span></div>
  <div class="ds-stage">${demo}</div>
  <details><summary>Especificações ${icon('plus')}</summary><code>${ref}</code><p>${structure}</p><p>${states}</p></details></article>`).join('');
$('#example-form').onsubmit=e=>{
  e.preventDefault();
  const input=$('#email'),valid=input.validity.valid;
  input.setAttribute('aria-invalid',!valid);
  $('#hint').style.color=valid?'var(--color-accent)':'var(--danger)';
  $('#hint').textContent=valid?'Formato válido. Nenhum dado foi enviado.':'Digite um endereço de e-mail válido.';
};
$('#email').oninput=()=>{
  $('#email').removeAttribute('aria-invalid');
  $('#hint').removeAttribute('style');
  $('#hint').textContent='Teste a validação local. Nenhum e-mail será enviado.';
};
const hint=$('.hint'),tipButton=$('button',hint);
hint.onpointerenter=()=>hint.classList.remove('dismissed');
tipButton.onfocus=()=>hint.classList.remove('dismissed');
tipButton.onclick=()=>{
  if(hint.classList.contains('pinned'))hideTip();
  else{hint.classList.remove('dismissed');hint.classList.add('pinned')}
};
function hideTip(){hint.classList.remove('pinned');hint.classList.add('dismissed')}
tipButton.onblur=hideTip;
tipButton.onkeydown=e=>{if(e.key==='Escape')hideTip()};
hint.onpointerleave=()=>{if(document.activeElement!==tipButton)hideTip()};
const card=$('.telemetry-card');
card.onpointermove=e=>{
  const rect=card.getBoundingClientRect();
  card.style.setProperty('--x',e.clientX-rect.left+'px');card.style.setProperty('--y',e.clientY-rect.top+'px');
};
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function showIcons(){
  const query=clean($('#search').value.trim());
  const matches=Object.entries(icons).filter(([key,[label]])=>clean(label+' '+key).includes(query));
  $('#icon-list').innerHTML=matches.map(([key,[label]])=>`<button class="ds-icon" data-svg="${key}" aria-label="Copiar ícone ${label}">${icon(key)}<span>${label}</span></button>`).join('')||'<p>Nenhum ícone encontrado.</p>';
}
$('#icon-list').onclick=e=>{
  const item=e.target.closest('[data-svg]');
  if(item)copy(icon(item.dataset.svg,$('#size').value).replace(' class="ico"',''),'SVG');
};
$('#search').oninput=showIcons;
$('#size').oninput=e=>{
  $('#size-val').textContent=e.target.value+' px';
  $('#icon-list').style.setProperty('--size',e.target.value+'px');
};
showIcons();

const gestures=[
  ['Cascata','1150 ms · intervalo de 65 ms','.25, 1, .5, 1','<span class="ae-cascade is-center">Aether</span>'],
  ['Surgimento','900 ms · 18 px','.22, 1, .36, 1','<span class="motion-rise">Horizonte</span>'],
  ['Mola','420 ms · elevação de 2 px','.3, 1.32, .5, 1','<span class="orb">'+icon('star')+'</span>'],
  ['Reflexo','3800 ms · ciclo linear','linear','<span class="ae-halo-pill"><i class="ae-ring is-aurora"></i> Aurora </span>'],
  ['Pulso','2000 ms · ciclo suave','ease-in-out','<span class="signal"></span>'],
  ['Traçado','650 ms · escala horizontal','.2, .7, .2, 1','<span class="trace"></span>']
];
$('#motions').innerHTML=gestures.map(([name,duration,curve,demo],i)=>`<article class="plate" data-reveal>
  <div class="ds-rv-stage">${demo}</div><div class="topline"><h3>${name}</h3><button class="circle ds-replay" aria-label="Repetir ${name}" data-replay="${i}">${icon('reset')}</button></div>
  <p>${duration}</p><code>${curve.includes(',')?'cubic-bezier('+curve+')':curve}</code></article>`).join('');
function replay(i){
  const el=$$('.ds-rv-stage')[i].firstElementChild;
  if(i===0){playCascade(el);return}
  const duration=[0,900,420,3800,2000,650][i];
  const frames=[null,[{opacity:0,transform:'translateY(18px)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'none'}],
    [{transform:'scale(.5)'},{transform:'translateY(-2px) scale(1.12)'},{transform:'none'}],
    [{backgroundPosition:'0% 0%'},{backgroundPosition:'240% 0%'}],
    [{opacity:1,boxShadow:'0 0 0 0 var(--gold)'},{opacity:.45,boxShadow:'0 0 0 23px transparent'},{opacity:1}],
    [{transform:'scaleX(0)'},{transform:'scaleX(1)'}]][i];
  const curve=gestures[i][2];
  const target=i===3?$('.ae-ring',el):el;
  target.getAnimations().forEach(a=>a.cancel());
  target.animate(frames,{duration,easing:curve.includes(',')?'cubic-bezier('+curve+')':curve});
}
$$('[data-replay]').forEach(b=>b.onclick=()=>replay(+b.dataset.replay));
