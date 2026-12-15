if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display='none'}}
(()=>{
const WA='5511930494888';
const ROOT=document.body.dataset.root||'';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!document.getElementById('stage')){document.getElementById('hdr').classList.add('solid');const w=document.getElementById('waf');if(w)w.classList.add('on')}
if(document.getElementById('stage')){
/* ================= PASSEIO EM VÍDEO =================
   Para adicionar cenas: junte os clipes no ride*.mp4 e acrescente
   a parada (quadro final) em STOPS e o rótulo em LEVELS/TAGS. */
const FPS=24,N=767,STOPS=[0,143,263,383,503,623,766];
const LEVELS=[['01','Térreo','Fachada'],['02','Portaria','Portaria'],['03','Recepção','Recepção'],['04','Corredor','Limpeza'],['05','Terraço','Jardinagem'],['06','Cobertura','Manutenção'],['07','Cobertura','Ao final do dia']];
const VIDEO='assets/media/ride6.mp4';

const v=document.getElementById('stage'),root=document.documentElement,hdr=document.getElementById('hdr');
const caps=[...document.querySelectorAll('.cap')];
const num=document.getElementById('num'),word=document.getElementById('word'),tag=document.getElementById('tag');
const dash=document.getElementById('dash'),hud=document.getElementById('hud'),hint=document.getElementById('hint');
const content=document.getElementById('content'),waf=document.getElementById('waf');
for(let i=0;i<STOPS.length-1;i++)dash.appendChild(document.createElement('i'));
const dashes=[...dash.children];
let stop=0,busy=false,ready=false,mode='ride',cool=0;
const SKEY='proac_apresentacao_vista';let seen=false;try{localStorage.removeItem(SKEY);seen=sessionStorage.getItem(SKEY)==='1'}catch(e){}
const skipBtn=document.getElementById('skip');
function lock(on){root.style.overflow=on?'hidden':'';document.body.style.overflow=on?'hidden':''}
if('scrollRestoration' in history)history.scrollRestoration='manual';
const startHash=location.hash.slice(1);
function noRide(){mode='gone';lock(false);document.body.classList.add('noride');try{sessionStorage.setItem(SKEY,'1')}catch(e){}
 if(ready){v.pause();v.currentTime=t(0)}}
if(seen){mode='gone';document.body.classList.add('noride')}else{lock(true);scrollTo(0,0)}
addEventListener('scroll',()=>{
 if(mode==='ride'&&scrollY>0)scrollTo(0,0);
 
},{passive:true});
const t=f=>(f+.5)/FPS;
const frame=()=>Math.round(v.currentTime*FPS-.5);
function ui(){
 const ctop=content.getBoundingClientRect().top;
 if(mode==='gone'){hdr.classList.toggle('solid',scrollY>40);waf.classList.toggle('on',ctop<innerHeight*.5);requestAnimationFrame(ui);return}
 const f=ready?frame():0;
 const vis=Math.max(0,Math.min(1,(ctop-innerHeight*.35)/(innerHeight*.5)));
 caps.forEach(c=>{const s=STOPS[+c.dataset.stop];let o=1-Math.abs(f-s)/38;o=Math.max(0,Math.min(1,o))*vis;
  c.style.opacity=o;c.style.transform=`translate3d(0,${(1-o)*26}px,0)`;c.classList.toggle('on',o>.5)});
 let k=0;for(let i=0;i<STOPS.length;i++)if(f>=STOPS[i]-(i?60:0))k=i;
 const L=LEVELS[k];if(num.textContent!==L[0]){num.textContent=L[0];word.textContent=L[1];tag.textContent=L[2]}
 for(let i=0;i<dashes.length;i++)dashes[i].style.setProperty('--f',Math.max(0,Math.min(1,(f-STOPS[i])/(STOPS[i+1]-STOPS[i]))));
 const out=ctop<innerHeight*.92;
 hud.style.opacity=out?0:1;hint.style.opacity=(out||busy||mode!=='ride')?0:1;if(skipBtn)skipBtn.classList.toggle('off',out||mode!=='ride');
 hdr.classList.toggle('solid',ctop<80);waf.classList.toggle('on',ctop<innerHeight*.5);
 requestAnimationFrame(ui);
}
function done(){busy=false;cool=performance.now()+450}
function go(to){
 if(busy||!ready||to===stop)return;busy=true;const target=STOPS[to];
 if(reduce){v.currentTime=t(target);stop=to;done();return}
 if(to>stop){
  v.playbackRate=1.15;const p=v.play();if(p&&p.catch)p.catch(()=>{v.currentTime=t(target);stop=to;done()});
  const chk=()=>{if(v.currentTime>=t(target)-.03||v.ended){v.pause();v.currentTime=t(target);stop=to;done()}else requestAnimationFrame(chk)};chk();
 }else{
  let f=frame(),last=performance.now();
  const step=now=>{f-=Math.max(1,Math.round((now-last)/1000*FPS*1.8));last=now;
   if(f<=target){v.currentTime=t(target);stop=to;done();return}
   if(!v.seeking)v.currentTime=t(f);requestAnimationFrame(step)};requestAnimationFrame(step);
 }
}
function exitRide(id){
 noRide();
 const el=id&&id!=='topo'?document.getElementById(id):content;
 requestAnimationFrame(()=>el.scrollIntoView({behavior:reduce?'auto':'smooth'}));
}
function dir(d){
 if(performance.now()<cool||busy)return;
 if(mode==='ride'){if(d>0){stop<STOPS.length-1?go(stop+1):exitRide()}else if(stop>0)go(stop-1)}
}
addEventListener('wheel',e=>{
 if(mode!=='ride')return;
 if(document.getElementById('pillnav').hasAttribute('data-open'))return;
 e.preventDefault();if(Math.abs(e.deltaY)<8)return;dir(Math.sign(e.deltaY));
},{passive:false});
let ty=null;
addEventListener('touchstart',e=>{ty=e.touches[0].clientY},{passive:true});
addEventListener('touchmove',e=>{if(mode==='ride'&&!e.target.closest('.pn-panel'))e.preventDefault()},{passive:false});
addEventListener('touchend',e=>{if(ty===null||mode!=='ride')return;const dy=ty-e.changedTouches[0].clientY;ty=null;if(Math.abs(dy)>40)dir(Math.sign(dy))},{passive:true});
addEventListener('keydown',e=>{if(mode!=='ride'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;
 if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();dir(1)}
 if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();dir(-1)}});

/* navegação do menu: sai do passeio e vai para a seção */
document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();if(window.pnClose)pnClose();
 const id=a.dataset.go;
 if(id==='topo'){if(window.pnActive)pnActive('topo');scrollTo({top:0,behavior:reduce?'auto':'smooth'});return}
 exitRide(id);
}));

/* carrega o vídeo por trás, com a fachada já visível */
const lb=document.getElementById('lb'),lp=document.getElementById('lp');
function start(url){v.src=url;v.addEventListener('loadeddata',()=>{ready=true;v.pause();v.currentTime=t(0);
 document.getElementById('loader').classList.add('done')},{once:true});v.load()}
if(skipBtn)skipBtn.addEventListener('click',()=>{noRide();scrollTo({top:0,behavior:'auto'})});
requestAnimationFrame(ui);
if(seen)document.getElementById('loader').classList.add('done');else fetch(VIDEO).then(async r=>{
 const tot=+r.headers.get('content-length')||0;
 if(!r.body||!tot){start(URL.createObjectURL(await r.blob()));return}
 const rd=r.body.getReader(),parts=[];let got=0;
 for(;;){const {done:d,value}=await rd.read();if(d)break;parts.push(value);got+=value.length;
  const p=Math.round(got/tot*100);lb.style.width=p+'%';lp.textContent=p+'%'}
 start(URL.createObjectURL(new Blob(parts,{type:'video/mp4'})));
}).catch(()=>start(VIDEO));
if(!seen&&startHash&&document.getElementById(startHash)&&startHash!=='topo')setTimeout(()=>exitRide(startHash),60);
}


/* ================= PILLNAV ================= */
(()=>{
 const root=document.getElementById('pillnav'),track=document.getElementById('pnTrack'),dot=document.getElementById('pnDot');
 const slots=[...track.querySelectorAll('.pn-slot')],links=slots.map(s=>s.querySelector('.pn-item'));
 const toggle=document.getElementById('pnToggle'),panel=document.getElementById('pnPanel'),rowsEl=[...panel.querySelectorAll('.pn-row')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,EASE='cubic-bezier(0.22, 1, 0.36, 1)';
 const st={active:0,hover:-1,dotX:0,dotV:0,dotA:0,bounce:.3};let rects=[],raf=0,last=0;
 function measure(){rects=slots.map(s=>({left:s.offsetLeft,width:s.offsetWidth}));
  slots.forEach(s=>s.style.setProperty('--pn-fill',Math.ceil(2*Math.sqrt((s.offsetWidth/2)**2+s.offsetHeight**2))+2+'px'))}
 function sync(){slots.forEach((s,i)=>{s.toggleAttribute('data-hover',st.hover===i)});
  root.toggleAttribute('data-dot-lit',st.hover>=0&&st.hover===st.active);
  links.forEach((a,i)=>a.toggleAttribute('aria-current',i===st.active));rowsEl.forEach((a,i)=>a.toggleAttribute('aria-current',i===st.active))}
 function tick(now){raf=0;const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;let busy=false;const t=rects[st.active];
  if(t&&t.width){const c=t.left+t.width/2;if(st.dotA<.02){st.dotX=c;st.dotV=0}
   if(reduce){st.dotX=c;st.dotV=0}else{const k=360,n=Math.ceil(dt/(1/240)),hh=dt/n;
    for(let i=0;i<n;i++){st.dotV+=(-k*(st.dotX-c)-2*(1-.5*st.bounce)*Math.sqrt(k)*st.dotV)*hh;st.dotX+=st.dotV*hh}}
   st.dotA+=(1-st.dotA)*(reduce?1:1-Math.exp(-dt/.1));busy=Math.abs(st.dotX-c)>.05||Math.abs(st.dotV)>.5||st.dotA<.999}
  const pull=Math.min(2.2,Math.max(0,Math.abs(st.dotV)/700));dot.style.transform=`translate3d(${st.dotX}px,0,0) scaleX(${1+pull})`;dot.style.opacity=st.dotA;
  if(busy)raf=requestAnimationFrame(tick);else last=0}
 const wake=()=>{if(!raf){last=0;raf=requestAnimationFrame(tick)}};
 slots.forEach((s,i)=>{s.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;st.hover=i;sync()});
  s.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){st.hover=i;sync()}});s.addEventListener('focusout',()=>{st.hover=-1;sync()})});
 track.addEventListener('pointerleave',()=>{st.hover=-1;sync()});
 window.pnActive=id=>{id=id==='topo'?'apresentacao':id;const i=links.findIndex(a=>a.dataset.id===id);if(i<0||i===st.active)return;st.active=i;sync();wake()};
 {st.active=links.findIndex(a=>a.dataset.id===document.body.dataset.nav)}
 // logo spin
 const mark=document.getElementById('pnMark');
 document.getElementById('pnLogo').addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||reduce||mark.getAnimations().length)return;
  mark.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:900,easing:'cubic-bezier(0.65, 0, 0.25, 1)'})});
 // painel recolhido
 let open=false;
 function setOpen(v){if(v===open)return;open=v;root.toggleAttribute('data-open',v);toggle.setAttribute('aria-expanded',v);toggle.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');
  const h=toggle.offsetHeight;
  if(v){panel.hidden=false;if(reduce)return;const w=panel.offsetWidth,ph=panel.offsetHeight;
   panel.animate([{clipPath:`inset(0px 0px ${ph-h}px ${w-h}px round ${h/2}px)`},{clipPath:'inset(0px 0px 0px 0px round 24px)'}],{duration:560,easing:EASE});
   panel.querySelectorAll('li').forEach((li,i)=>li.animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:420,delay:90+i*40,easing:EASE,fill:'backwards'}))}
  else{if(reduce){panel.hidden=true;return}const w=panel.offsetWidth,ph=panel.offsetHeight;
   const an=panel.animate([{clipPath:'inset(0px 0px 0px 0px round 24px)'},{clipPath:`inset(0px 0px ${ph-h}px ${w-h}px round ${h/2}px)`}],{duration:380,easing:'cubic-bezier(0.4,0,0.2,1)',fill:'forwards'});
   an.onfinish=()=>{panel.hidden=true;an.cancel()}}}
 window.pnClose=()=>setOpen(false);
 toggle.addEventListener('click',()=>setOpen(!open));
 document.addEventListener('pointerdown',e=>{if(open&&!root.contains(e.target))setOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open){setOpen(false);toggle.focus()}});
 // intro
 measure();sync();
 new ResizeObserver(()=>{measure();wake()}).observe(track);
 document.fonts&&document.fonts.ready.then(()=>{measure();wake()});
 if(!reduce){
  const pop=(el,d)=>el.animate([{opacity:0,transform:'scale(0.6)'},{opacity:1,transform:'scale(1)'}],{duration:700,delay:d,easing:'cubic-bezier(0.34, 1.56, 0.64, 1)',fill:'backwards'});
  pop(document.getElementById('pnLogo'),0);
  const bar=document.getElementById('pnBar');
  if(getComputedStyle(bar).display!=='none'){const w=bar.offsetWidth,hh=bar.offsetHeight;
   bar.animate([{clipPath:`inset(0px ${Math.max(0,w-hh)}px 0px 0px round ${hh/2}px)`},{clipPath:`inset(0px 0px 0px 0px round ${hh/2}px)`}],{duration:760,delay:90,easing:EASE,fill:'backwards'});
   slots.forEach((s,i)=>s.animate([{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],{duration:560,delay:200+i*50,easing:EASE,fill:'backwards'}));
   setTimeout(wake,420)}else{pop(toggle,120);wake()}
 }else wake();
})();

/* ================= REVELAÇÕES ================= */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.35});
document.querySelectorAll('.rv,.dif-list li,.wide').forEach(el=>io.observe(el));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&window.pnActive)pnActive(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'});
['topo','apresentacao','contato'].forEach(id=>{const el=document.getElementById(id);if(el)so.observe(el)});

/* ================= CARROSSEL DE SERVIÇOS ================= */
{const el=document.getElementById('cc');
 if(el&&window.CircularCarousel){const num=document.getElementById('ccNum'),btn=document.getElementById('ccPause');
  const cc=CircularCarousel(el,{counter:i=>{num.textContent=String(i+1).padStart(2,'0')}});
  if(btn)btn.addEventListener('click',()=>{const p=!cc.paused;cc.pause(p);btn.setAttribute('aria-pressed',p);btn.querySelector('span').textContent=p?'Retomar o giro':'Pausar o giro'});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches&&btn)btn.hidden=true}}
/* ================= MANIFESTO (palavras acendendo com a rolagem) ================= */
{const lead=document.querySelector('.mf-lead');
 if(lead){const words=[];lead.querySelectorAll('[data-split]').forEach(el=>{const t=el.textContent.split(/(\s+)/);el.textContent='';
  t.forEach(x=>{if(/^\s+$/.test(x)||!x){el.append(x);return}const s=document.createElement('span');s.className='w';s.textContent=x;el.append(s);words.push(s)})});
  if(reduce)words.forEach(w=>w.classList.add('on'));
  else{const tick=()=>{const r=lead.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(innerHeight*.55+r.height*.4)));
   const k=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<k));requestAnimationFrame(tick)};requestAnimationFrame(tick)}}}
/* ================= GENTE QUE FICA (parallax suave) ================= */
{const g=document.getElementById('gente');
 if(g&&!reduce){const tick=()=>{const r=g.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){
  const p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height*.6)));g.style.setProperty('--gp',(p*2-1).toFixed(3))}requestAnimationFrame(tick)};requestAnimationFrame(tick)}}
/* ================= DOCK DE BENEFÍCIOS ================= */
{const dock=document.getElementById('dock');
 if(dock){const bs=[...dock.querySelectorAll('.dock-b')],T=document.getElementById('dockT'),D=document.getElementById('dockD'),txt=dock.querySelector('.dock-txt');
  let i=0,timer=0,user=false;
  const set=k=>{i=k;bs.forEach((b,j)=>{b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',j===k)});
   T.textContent=bs[k].dataset.t;D.textContent=bs[k].dataset.d;txt.classList.remove('swap');void txt.offsetWidth;txt.classList.add('swap')};
  const loop=()=>{clearTimeout(timer);if(user||reduce)return;dock.classList.remove('run');void dock.offsetWidth;dock.classList.add('run');
   timer=setTimeout(()=>{set((i+1)%bs.length);loop()},3400)};
  bs.forEach((b,k)=>{b.addEventListener('click',()=>{user=true;dock.classList.remove('run');clearTimeout(timer);set(k)});
   b.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){user=true;dock.classList.remove('run');clearTimeout(timer);set(k)}})});
  new IntersectionObserver(([e])=>{if(e.isIntersecting)loop();else clearTimeout(timer)}).observe(dock)}}
/* ================= PERGUNTAS FREQUENTES ================= */
document.querySelectorAll('.faq-q').forEach(b=>b.addEventListener('click',()=>{
 const it=b.closest('.faq-item'),open=!it.classList.contains('open');
 it.parentElement.querySelectorAll('.faq-item.open').forEach(o=>{o.classList.remove('open');o.querySelector('.faq-q').setAttribute('aria-expanded','false')});
 if(open){it.classList.add('open');b.setAttribute('aria-expanded','true')}}));
/* ================= LOGO ELÉTRICA ================= */
if(window.ElectricLogo){
 const FULL={color:'#a9c1ff',glowColor:'#2c56e0',scale:.62,strands:4,bend:.6,crackle:1.5,arcs:1,speed:2.5,interactive:true,intensity:1,glow:1,thickness:1.5,flicker:.6,fill:0,cursorIntensity:.75,cursorRadius:100};
 const SOFT={strands:2,crackle:.7,bend:.35,intensity:.55,glow:.45,thickness:1.1,flicker:.25,speed:1.4,arcs:.4,cursorIntensity:.5};
 document.querySelectorAll('[data-electric]').forEach(el=>ElectricLogo(el,Object.assign({src:ROOT+'assets/img/logo.png'},FULL,el.dataset.electric==='soft'?SOFT:{},el.dataset.scale?{scale:+el.dataset.scale}:{})));
}
/* ================= ÁGUIA ================= */
if(document.getElementById('eagle')){

const sym=[...document.querySelectorAll('#sym button')],parts=[...document.querySelectorAll('#eagle .part')];
let symI=0,symT;
function setSym(i){symI=i;sym.forEach((b,j)=>b.classList.toggle('on',j===i));parts.forEach(p=>p.classList.toggle('on',p.classList.contains(sym[i].dataset.p)))}
sym.forEach((b,i)=>{b.addEventListener('mouseenter',()=>{clearInterval(symT);setSym(i)});b.addEventListener('click',()=>{clearInterval(symT);setSym(i)})});
setSym(0);
new IntersectionObserver(es=>es.forEach(e=>{clearInterval(symT);if(e.isIntersecting&&!reduce)symT=setInterval(()=>setSym((symI+1)%3),2600)}),{threshold:.4}).observe(document.getElementById('eagle'));

}
/* ================= SERVIÇOS ================= */
const svcB=[...document.querySelectorAll('#svcList button')],svcI=[...document.querySelectorAll('#svcView img')],svcLab=document.getElementById('svcLab');
function setSvc(b){
 if(b.classList.contains('on'))return;
 svcB.forEach(x=>{x.classList.toggle('on',x===b);x.parentElement.classList.toggle('open',x===b)});
 svcI.forEach(im=>{im.classList.remove('was');if(im.classList.contains('on')){im.classList.remove('on');im.classList.add('was')}});
 const im=svcI.find(i=>i.dataset.k===b.dataset.img);void im.offsetWidth;im.classList.add('on');
 svcLab.textContent=b.querySelector('.t').textContent;
}
svcB.forEach(b=>{b.addEventListener('click',()=>setSvc(b));b.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)setSvc(b)})});

/* ================= O DIA (sol em arco) ================= */
const day=document.getElementById('dia'),sky=document.getElementById('sky'),sun=document.getElementById('sun');
const steps=[...document.querySelectorAll('.step')],ticks=[...document.querySelectorAll('#ticks i')];
const arcPath=document.getElementById('arcPath'),arcBox=document.querySelector('.arc');
const SKY=[[[255,183,128],[96,72,140],[16,22,52]],[[150,196,255],[74,120,214],[14,36,92]],[[120,180,255],[44,86,224],[11,22,51]],[[255,140,90],[88,52,120],[7,14,34]]];
const lerp=(a,b,k)=>a.map((x,i)=>Math.round(x+(b[i]-x)*k));
function dayTick(){
 const r=day?day.getBoundingClientRect():null,tot=r?r.height-innerHeight:0;
 if(r&&r.top<innerHeight&&r.bottom>0){
  const p=Math.max(0,Math.min(1,-r.top/tot));
  const sp=p*3,i=Math.min(2,Math.floor(sp)),k=sp-i;
  const c=[0,1,2].map(j=>lerp(SKY[i][j],SKY[i+1][j],k));
  sky.style.background=`radial-gradient(120% 90% at 50% 100%,rgb(${c[0]}) 0%,rgb(${c[1]}) 38%,rgb(${c[2]}) 78%)`;
  const L=arcPath.getTotalLength(),pt=arcPath.getPointAtLength(L*(.04+p*.92));
  const bw=arcBox.clientWidth,bh=arcBox.clientHeight;
  sun.style.left=(pt.x/1000*bw)+'px';sun.style.top=(pt.y/500*bh)+'px';
  const si=Math.min(3,Math.floor(p*4));
  steps.forEach((s,j)=>s.classList.toggle('on',j===si));
  ticks.forEach((tk,j)=>tk.style.setProperty('--f',Math.max(0,Math.min(1,p*4-j))));
 }
 const g=document.getElementById('giant'),gr=g?g.getBoundingClientRect():null;
 if(gr&&gr.top<innerHeight)g.style.setProperty('--x',(-(innerHeight-gr.top)*.25).toFixed(1));
 requestAnimationFrame(dayTick);
}
requestAnimationFrame(dayTick);

/* ================= BOTÕES DE ENVIAR ================= */
if(window.Specular)document.querySelectorAll('[data-specular]').forEach(b=>Specular(b,{radius:18,lineColor:'#ffffff',baseColor:'#525252',intensity:1,idleIntensity:.35,shineSize:10,shineFade:34,thickness:1.2,glow:1,followMouse:true,proximity:250}));
/* ================= FORMULÁRIOS → WHATSAPP ================= */
/* envio direto para o Google Forms (fica salvo lá; o Google avisa por e-mail) */
const GF_MAP={ppForm:{local:'1844470504',servico:'1430833039',nome:'1247700170',cargo:'193351976',org:'270727669',endereco:'1844816364',email:'116886011',tel:'2104533531',msg:'1429057427',desafio:'1058520835'},
 orcForm:{local:'1844470504',servico:'1430833039',nome:'1247700170',cargo:'193351976',org:'270727669',endereco:'1844816364',email:'116886011',tel:'2104533531',msg:'1429057427'},
 work:{nome:'870746635',email:'1478144198',tel:'972278181',bairro:'955754726',area:'1191217999',cv:'46878503',nasc:'259851737'}};
function gformSend(form){const map=GF_MAP[form.id],fd=new FormData(form),body=new URLSearchParams();
 Object.entries(map).forEach(([k,id])=>{fd.getAll(k).map(x=>String(x).trim()).filter(Boolean).forEach(v=>{
  if(k==='nasc'){const [y,m,d]=v.split('-');body.append('entry.'+id+'_year',y);body.append('entry.'+id+'_month',String(+m));body.append('entry.'+id+'_day',String(+d))}
  else body.append('entry.'+id,v)})});
 const url=form.dataset.gform.replace(/\/viewform.*$/,'/formResponse');
 return fetch(url,{method:'POST',mode:'no-cors',body})}
function collect(form){const fd=new FormData(form),out=[];
 form.querySelectorAll('[data-k]').forEach(el=>{const k=el.dataset.k,v=fd.getAll(k).map(x=>String(x).trim()).filter(Boolean).join(', ');if(v)out.push([el.dataset.label,v])});return out}
function waText(form){return [form.dataset.intro].concat(collect(form).map(([l,v])=>l+': '+v)).join('\n')}
function check(scope,err){
 for(const el of scope.querySelectorAll('[data-req]')){const k=el.dataset.k,form=el.closest('form'),fd=new FormData(form),v=fd.getAll(k).map(x=>String(x).trim()).filter(Boolean);
  if(!v.length){err.textContent=el.dataset.req;const f=scope.querySelector(`[name="${k}"]`);if(f&&f.focus)f.focus({preventScroll:false});return false}
  if(el.dataset.type==='tel'&&v[0].replace(/\D/g,'').length<10){err.textContent='Informe um telefone com DDD.';return false}
  if(el.dataset.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v[0])){err.textContent='Informe um e-mail válido.';return false}}
 const c=scope.querySelector('input[name=consent]');if(c&&!c.checked){err.textContent='Marque a autorização para continuar.';return false}
 err.textContent='';return true}
function openWA(form){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(waText(form)),'_blank','noopener,noreferrer')}
const sim=document.getElementById('sim');
if(sim){
 const fs=[...sim.querySelectorAll('fieldset')],back=document.getElementById('simBack'),next=document.getElementById('simNext'),err=document.getElementById('simErr');
 const bar=document.getElementById('simBar'),stepL=document.getElementById('simStep'),bubble=document.getElementById('bubble'),nextT=document.getElementById('simNextT');
 const N=fs.length;let s=1;
 const q=new URLSearchParams(location.search).get('servico');
 if(q){const m={portaria:'Portaria e controle de acesso',limpeza:'Limpeza e conservação',jardinagem:'Jardinagem e paisagismo',manutencao:'Manutenção',facilities:'Facilities',recepcao:'Portaria e controle de acesso'}[q];
  const box=m&&[...sim.querySelectorAll('input[name=servico]')].find(i=>i.value===m);if(box)box.checked=true}
 let shown='',tt;
 function render(){if(!bubble)return;const target=waText(sim);clearInterval(tt);
  if(reduce||!target.startsWith(shown)){shown=target;bubble.textContent=target;bubble.insertAdjacentHTML('beforeend','<span class="cur"></span>');return}
  tt=setInterval(()=>{if(shown.length>=target.length){clearInterval(tt);return}shown=target.slice(0,shown.length+2);bubble.textContent=shown;bubble.insertAdjacentHTML('beforeend','<span class="cur"></span>')},18)}
 sim.addEventListener('input',render);sim.addEventListener('change',render);
 function show(n){s=n;fs.forEach(f=>f.classList.toggle('on',+f.dataset.s===n));bar.style.width=(n/N*100)+'%';stepL.textContent=`Etapa ${n} de ${N}`;
  back.style.visibility=n>1?'visible':'hidden';nextT.textContent=n===N?'Enviar pelo WhatsApp':'Continuar';err.textContent=''}
 back.addEventListener('click',()=>show(Math.max(1,s-1)));
 next.addEventListener('click',()=>{if(!check(fs[s-1],err))return;if(s<N){show(s+1);return}openWA(sim);
  err.classList.add('ok');err.textContent='Mensagem pronta! Confirme o envio no WhatsApp.';setTimeout(()=>err.classList.remove('ok'),4000)});
 show(1);render();
}
const orc=document.getElementById('orcForm');
if(orc){const err=document.getElementById('orcErr'),bubble=document.getElementById('bubble');
 const q=new URLSearchParams(location.search).get('servico');
 if(q){const m={portaria:'Portaria 24h',recepcao:'Recepcionista',limpeza:'Auxiliar de Limpeza',jardinagem:'Jardinagem',manutencao:'Manutenção Predial',facilities:'Serviços Personalizados'}[q];
  const box=m&&[...orc.querySelectorAll('input[name=servico]')].find(i=>i.value===m);if(box)box.checked=true}
 let shown='',tt;
 const render=()=>{const target=waText(orc);clearInterval(tt);
  if(reduce||!target.startsWith(shown)){shown=target;bubble.textContent=target;bubble.insertAdjacentHTML('beforeend','<span class="cur"></span>');return}
  tt=setInterval(()=>{if(shown.length>=target.length){clearInterval(tt);return}shown=target.slice(0,shown.length+2);bubble.textContent=shown;bubble.insertAdjacentHTML('beforeend','<span class="cur"></span>')},18)};
 orc.addEventListener('input',render);orc.addEventListener('change',render);render();
 const secs=[...orc.querySelectorAll('.of-sec')],steps=[...orc.querySelectorAll('.of-steps li')],bk=document.getElementById('ofBack'),nx=document.getElementById('ofNext');let st=0;
 const go=i=>{st=i;secs.forEach((x,k)=>x.classList.toggle('cur',k===i));steps.forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('done',k<i)});
  orc.classList.toggle('first',i===0);orc.classList.toggle('last',i===secs.length-1);err.textContent=''};
 if(secs.length>1&&bk&&nx){orc.classList.add('stepped');go(0);
  const top=()=>{const y=orc.getBoundingClientRect().top+scrollY-110;if(orc.getBoundingClientRect().top<0)scrollTo({top:y,behavior:reduce?'auto':'smooth'})};
  nx.addEventListener('click',()=>{if(!check(secs[st],err))return;go(st+1);top()});
  bk.addEventListener('click',()=>{if(st>0){go(st-1);top()}})}
 const valid=()=>{if(check(orc,err))return true;const bad=secs.findIndex(x=>!check(x,err));if(bad>=0&&orc.classList.contains('stepped')){go(bad);check(secs[bad],err)}return false};
 const wa=document.getElementById('orcWA');if(wa)wa.addEventListener('click',()=>{if(valid())openWA(orc)});
 const send=document.getElementById('orcSend'),ok=document.getElementById('orcOk');
 orc.addEventListener('submit',e=>{e.preventDefault();if(orc.classList.contains('stepped')&&st<secs.length-1){if(check(secs[st],err))go(st+1);return}
  if(!valid())return;
  const hp=orc.querySelector('[name=_honey]');if(hp&&hp.value)return;
  send.disabled=true;const lbl=send.textContent;send.textContent='Enviando…';err.textContent='';
  gformSend(orc).then(()=>{orc.classList.add('sent');ok.hidden=false;ok.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})})
   .catch(()=>{err.textContent='Não foi possível enviar agora. Verifique sua internet ou use o botão do WhatsApp.'})
   .finally(()=>{send.disabled=false;send.textContent=lbl})})
 if(new URLSearchParams(location.search).get('enviado')==='1'){orc.classList.add('sent');ok.hidden=false}}

/* formulário de proposta em 3 etapas */
const pp=document.getElementById('ppForm');
if(pp){const steps=[...pp.querySelectorAll('.pp-step')],dots=[...pp.querySelectorAll('.pp-prog li')],bar=document.getElementById('ppBar'),
 err=document.getElementById('ppErr'),cnt=document.getElementById('ppCount'),ta=pp.querySelector('[name=msg]'),tc=document.getElementById('ppTc'),ok=document.getElementById('ppOk'),send=document.getElementById('ppSend');let st=0;
 const go=(i,scroll=true)=>{st=i;steps.forEach((s,k)=>{s.hidden=k!==i});dots.forEach((d,k)=>{d.classList.toggle('on',k===i);d.classList.toggle('done',k<i)});
  bar.style.width=((i+1)/steps.length*100)+'%';err.textContent='';
  if(scroll){const t=pp.getBoundingClientRect().top;if(t<70)scrollTo({top:scrollY+t-100,behavior:reduce?'auto':'smooth'})}
  const f=steps[i].querySelector('input:not([type=checkbox]),select,textarea');if(scroll&&f&&i>0)f.focus({preventScroll:true})};
 const upd=()=>{const v=[...pp.querySelectorAll('[name=servico]:checked')].map(x=>x.value);cnt.textContent='';
  if(v.length){const b=document.createElement('b');b.textContent=v.length;cnt.append(b,' selecionado(s): '+v.join(', '))}};
 pp.addEventListener('change',e=>{if(e.target.name==='servico'){upd();err.textContent=''}});
 if(ta&&tc)ta.addEventListener('input',()=>{tc.textContent=ta.value.length+'/600'});
 pp.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{if(check(steps[st],err))go(st+1)}));
 pp.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>go(Math.max(0,st-1))));
 const map={portaria:'Portaria 24h',controle:'Controlador de Acesso',recepcao:'Recepcionista',limpeza:'Auxiliar de Limpeza',jardinagem:'Jardinagem',manutencao:'Manutenção Predial',facilities:'Serviços Personalizados',zeladoria:'Zeladoria Predial'};
 const q=new URLSearchParams(location.search).get('servico');if(q&&map[q]){const c=pp.querySelector(`[name=servico][value="${map[q]}"]`);if(c){c.checked=true;upd()}}
 go(0,false);
 pp.addEventListener('submit',e=>{e.preventDefault();
  if(st<steps.length-1){if(check(steps[st],err))go(st+1);return}
  for(let k=0;k<steps.length;k++){if(!check(steps[k],err)){const m=err.textContent;go(k);err.textContent=m;return}}
  const hp=pp.querySelector('[name=_honey]');if(hp&&hp.value)return;
  send.disabled=true;const lbl=send.innerHTML;send.textContent='Enviando…';err.textContent='';
  gformSend(pp).then(()=>{pp.classList.add('sent');ok.hidden=false;bar.style.width='100%';dots.forEach(d=>{d.classList.remove('on');d.classList.add('done')});ok.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})})
   .catch(()=>{err.textContent='Não foi possível enviar agora. Verifique sua internet ou fale com a gente pelo WhatsApp.'})
   .finally(()=>{send.disabled=false;send.innerHTML=lbl})})
}
const work=document.getElementById('work');
if(work){const err=document.getElementById('workErr'),wok=document.getElementById('workOk'),b=document.getElementById('workSend');
 work.addEventListener('submit',e=>{e.preventDefault();
  if(!check(work,err))return;
  const cv=work.querySelector('[name=cv]');if(cv&&!/^https?:\/\/\S+\.\S+/i.test(cv.value.trim())){err.textContent='Cole um link válido do currículo (começando com https://).';cv.focus();return}
  const hp=work.querySelector('[name=_honey]');if(hp&&hp.value)return;
  b.disabled=true;const lbl=b.textContent;b.textContent='Enviando…';err.textContent='';
  gformSend(work).then(()=>{work.classList.add('sent');wok.hidden=false;wok.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'})})
   .catch(()=>{err.textContent='Não foi possível enviar agora. Verifique sua internet ou mande pelo WhatsApp.'})
   .finally(()=>{b.disabled=false;b.textContent=lbl})})
}
document.querySelectorAll('[data-yt]').forEach(c=>{const b=c.querySelector('.yt-play');if(!b)return;
 const play=()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+c.dataset.yt+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';
  f.title='Vídeo de apresentação da PROAC';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  c.classList.add('on');c.appendChild(f);b.remove()};
 b.addEventListener('click',play)});
})();
