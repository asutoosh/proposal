const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const v=$('#main'),snd=$('.sound'),now=$('.now'),picks=$$('.pick button'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(b,play){picks.forEach(x=>x.setAttribute('aria-current',x===b));v.poster=b.dataset.poster;v.src=b.dataset.src;now.innerHTML='';const t=document.createElement('b');t.textContent=b.dataset.title+(/[?!)]$/.test(b.dataset.title)?' ':'. ');now.append(t,b.dataset.line+' '+b.dataset.truth);snd.hidden=!v.muted;if(play)v.play().catch(()=>{})}
picks.forEach(b=>b.onclick=()=>{v.muted=false;show(b,true);if(innerWidth<760)$('.stage').scrollIntoView({block:'center'})});
snd.onclick=()=>{v.muted=false;v.currentTime=0;v.play()};
v.onvolumechange=()=>snd.hidden=!v.muted;
v.onended=()=>{if(v.muted){const i=picks.findIndex(x=>x.getAttribute('aria-current')==='true');show(picks[(i+1)%picks.length],true)}};
if(!still)v.play().catch(()=>{});
const d=$('dialog'),box=$('.in',d);let back;
function open(el,from){back=from;v.pause();box.replaceChildren(el);d.showModal()}
d.onclose=()=>{box.replaceChildren();back&&back.focus()};$('.x',d).onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
$$('[data-video]').forEach(b=>b.onclick=()=>{const m=document.createElement('video');m.controls=m.playsInline=true;m.src=b.dataset.video;if(+b.dataset.at)m.onloadedmetadata=()=>m.currentTime=+b.dataset.at;m.poster=b.dataset.poster||'';open(m,b);m.play().catch(()=>{})});
$$('[data-image]').forEach(b=>b.onclick=()=>{const m=new Image;m.src=b.dataset.image;m.alt=$('img',b).alt;open(m,b)});
const yt=$('.yt');function rec(s){v.pause();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+yt.dataset.id+'?autoplay=1&rel=0&start='+s;f.allow='autoplay; encrypted-media; fullscreen';f.allowFullscreen=true;f.title='Recording of my workflow';yt.replaceChildren(f)}
$('.yt button').onclick=()=>rec(0);$$('.chap button').forEach(b=>b.onclick=()=>{rec(b.dataset.s);yt.scrollIntoView({block:'nearest'})});
const all=$('.all'),rest=$('#rest');function openAll(on){rest.hidden=!on;all.setAttribute('aria-expanded',on);all.textContent=on?'Show fewer':all.dataset.t;const t=$('#all h2');t.dataset.t=t.dataset.t||t.textContent;t.textContent=on?'All my works':t.dataset.t}
// pictures above are still loading while it jumps, so it lands again until the page is steady or the visitor scrolls
function goAll(){openAll(true);const s=$('#all');let n=0,stop=false;const q=()=>stop=true;['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,q,{once:true,passive:true}));$$('img[loading]').forEach(i=>i.loading='eager');const t=setInterval(()=>{if(stop||n++>24)return clearInterval(t);if(Math.abs(s.getBoundingClientRect().top)>3)s.scrollIntoView({behavior:'instant'})},120)}if(all){all.dataset.t=all.textContent;all.onclick=()=>{const on=rest.hidden;openAll(on);if(on)$('button',rest).focus({preventScroll:true});else all.scrollIntoView({block:'center'})}}
$$('[data-all]').forEach(b=>b.onclick=ev=>{if(all){ev.preventDefault();history.replaceState(null,'','#all');goAll()}});if(location.hash==='#all'&&all)goAll();
const h=location.hash.slice(1),hit=h&&(picks.find(b=>b.dataset.id===h)||$$('[data-video]').find(b=>b.dataset.id===h));if(hit){if(rest&&rest.contains(hit))openAll(true);hit.classList.contains('ad')?hit.click():show(hit,false);$('.stage').scrollIntoView({block:'center'})}
