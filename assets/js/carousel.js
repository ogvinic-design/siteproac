/* ===== Carrossel circular 3D (porte em JS puro do CircularCarousel, preset "cylinder") ===== */
(()=>{
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const wrap=d=>((((d+180)%360)+360)%360)-180;
const easeOutQuint=t=>1-Math.pow(1-t,5);
const SPRING=118,SETTLE=9,DRAG_T=5,TO_RAD=Math.PI/180;

function CircularCarousel(root,o){
 const s=Object.assign({cardW:390,cardH:530,gap:44,tilt:-5,perspective:2500,speed:14,direction:'left',momentum:.6,snap:true,
  pauseOnHover:true,parallax:.3,stretch:.5,depthFade:.55,introMs:1400},o);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduce){s.speed=0;s.parallax=0;s.stretch=0}
 const view=root.querySelector('.cc-view'),stage=root.querySelector('.cc-stage'),cam=root.querySelector('.cc-cam'),ring=root.querySelector('.cc-ring');
 const cards=[...ring.children],n=cards.length,step=360/n;
 const R=Math.max((s.cardW+s.gap)/(2*Math.sin(Math.PI/Math.max(n,3))),s.cardW*.6);
 cards.forEach(c=>{c.style.width=s.cardW+'px';c.style.height=s.cardH+'px';c.style.left=-s.cardW/2+'px';c.style.top=-s.cardH/2+'px'});
 const st={angle:0,vel:0,target:null,dir:s.direction==='right'?1:-1,press:null,drag:false,hover:false,paused:false,
  pointer:{inside:false,x:0,y:0},yaw:0,pitch:0,intro:null,fit:1,last:0,hold:0,suppress:false,active:-1};
 let raf=0,visible=false,started=false;
 const counter=o.counter,onChange=o.onChange;
 function measure(){const r=root.getBoundingClientRect();if(!r.width)return;
  const span=2*R+s.cardW;let fit=Math.min(1,r.width*1.22/span,(r.height*.86)/(s.cardH*1.15));if(r.width<760)fit=Math.min(1,r.width*.78/s.cardW,(r.height*.9)/s.cardH);st.fit=fit;
  view.style.perspective=s.perspective+'px';stage.style.transform=`scale(${fit})`}
 const nearest=a=>Math.round(a/step)*step;
 function advance(dt,now){
  const paused=st.paused||(s.pauseOnHover&&st.hover)||st.drag||now<st.hold;
  const cruise=!paused&&!st.intro?s.speed*st.dir:0;let busy=!!st.intro||st.drag;
  if(st.drag||st.intro){if(!st.drag)st.vel=0}
  else if(st.target!==null){let rem=dt;const damp=2*Math.sqrt(SPRING);
   while(rem>0){const h=Math.min(rem,1/240);st.vel+=(SPRING*(st.target-st.angle)-damp*st.vel)*h;st.angle+=st.vel*h;rem-=h}
   if(Math.abs(st.target-st.angle)<.004&&Math.abs(st.vel)<.03){st.angle=st.target;st.vel=0;st.target=null}busy=true}
  else{const tau=.18+s.momentum*1.5;st.vel+=(cruise-st.vel)*(1-Math.exp(-dt/tau));st.angle+=st.vel*dt;
   if(cruise===0&&s.snap&&Math.abs(st.vel)<SETTLE)st.target=nearest(st.angle);
   busy=busy||cruise!==0||Math.abs(st.vel)>.01||st.target!==null}
  if(now<st.hold)busy=true;
  const e=1-Math.exp(-dt/.35),ay=st.pointer.inside?st.pointer.x*s.parallax*9:0,ap=st.pointer.inside?-st.pointer.y*s.parallax*6:0;
  st.yaw+=(ay-st.yaw)*e;st.pitch+=(ap-st.pitch)*e;if(Math.abs(ay-st.yaw)>.01||Math.abs(ap-st.pitch)>.01)busy=true;
  if(st.intro&&now-st.intro>=s.introMs+500)st.intro=null;
  return busy}
 function render(now){
  const swell=1+s.stretch*.12*Math.min(1,Math.abs(st.vel)/420),r=R*swell,el=st.intro?now-st.intro:1e9;
  cam.style.transform=`translate3d(0,0,${-r}px) rotateX(${s.tilt+st.pitch}deg) rotateY(${st.yaw}deg)`;
  ring.style.transform=`rotateY(${st.angle}deg)`;
  const drop=(root.clientHeight/st.fit)*.55+s.cardH;
  cards.forEach((c,i)=>{const base=i*step,world=wrap(base+st.angle),reach=Math.abs(world);
   const p=easeOutQuint(clamp((el-(reach/180)*480)/900,0,1)),lift=(1-p)*drop;
   c.style.transform=`rotateY(${base}deg) translateZ(${r}px)`+(lift?` translateY(${lift}px)`:'');
   const facing=Math.cos(world*TO_RAD);c.style.setProperty('--cc-depth',(s.depthFade*Math.pow((1-facing)/2,1.25)).toFixed(3));
   c.classList.toggle('front',reach<step/2)});
  const idx=((Math.round(-st.angle/step)%n)+n)%n;
  if(idx!==st.active){st.active=idx;if(counter)counter(idx,n);if(onChange)onChange(idx)}}
 function frame(now){raf=0;const dt=st.last?Math.min((now-st.last)/1000,.05):1/60;st.last=now;
  const busy=advance(dt,now);render(now);if(busy&&visible&&!document.hidden)raf=requestAnimationFrame(frame);else st.last=0}
 const wake=()=>{if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(frame)};
 new ResizeObserver(()=>{measure();wake()}).observe(root);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;
  if(visible&&!started){started=true;st.intro=reduce?null:performance.now()}
  if(visible)wake();else{cancelAnimationFrame(raf);raf=0;st.last=0}},{threshold:.15}).observe(root);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;st.last=0}else wake()});
 const focus=i=>{let t=-i*step;t+=360*Math.round((st.angle-t)/360);st.target=t;st.hold=performance.now()+2800;wake()};
 const stepBy=d=>{const b=st.target??nearest(st.angle);st.target=b-d*step;st.hold=performance.now()+2800;wake()};
 root.addEventListener('pointerdown',e=>{st.suppress=false;if(e.button!==0)return;
  st.press={id:e.pointerId,x:e.clientX,y:e.clientY,angle:st.angle,moved:false,origin:0,samples:[{t:performance.now(),a:st.angle}]}});
 root.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){const r=root.getBoundingClientRect();st.pointer.inside=true;
   st.pointer.x=clamp((e.clientX-r.left)/r.width*2-1,-1,1);st.pointer.y=clamp((e.clientY-r.top)/r.height*2-1,-1,1)}
  const p=st.press;if(!p||p.id!==e.pointerId){wake();return}
  const d=e.clientX-p.x,cross=e.clientY-p.y;
  if(!p.moved){if(Math.abs(d)<DRAG_T)return;if(Math.abs(cross)>Math.abs(d)*1.2&&e.pointerType!=='mouse'){st.press=null;return}
   p.moved=true;p.origin=d;st.drag=true;st.target=null;st.vel=0;root.setAttribute('data-dragging','');try{root.setPointerCapture(e.pointerId)}catch(_){}}
  const per=180/(Math.PI*R*st.fit);st.angle=p.angle+(d-p.origin)*per;const now=performance.now();
  p.samples.push({t:now,a:st.angle});while(p.samples.length>2&&now-p.samples[0].t>110)p.samples.shift();wake()});
 const release=e=>{const p=st.press;if(!p||p.id!==e.pointerId)return;st.press=null;if(!p.moved)return;
  st.drag=false;root.removeAttribute('data-dragging');st.suppress=true;
  const f=p.samples[0],l=p.samples[p.samples.length-1],span=(l.t-f.t)/1000;
  const v=span>.008?clamp((l.a-f.a)/span,-1400,1400):0;st.vel=v;if(Math.abs(v)>60)st.dir=Math.sign(v);
  if(s.snap&&(st.paused||s.speed===0||(s.pauseOnHover&&st.hover))){const tau=.18+s.momentum*1.5;st.target=Math.round((st.angle+v*tau*.55)/step)*step}
  wake()};
 root.addEventListener('pointerup',release);root.addEventListener('pointercancel',release);
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){st.hover=true;wake()}});
 root.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){st.hover=false;st.pointer.inside=false}wake()});
 root.addEventListener('click',e=>{if(st.suppress){st.suppress=false;e.preventDefault();return}
  const c=e.target.closest('.cc-card');if(!c)return;const i=cards.indexOf(c);
  if(i!==st.active){e.preventDefault();focus(i)}});
 root.addEventListener('keydown',e=>{if(e.key==='ArrowRight')stepBy(1);else if(e.key==='ArrowLeft')stepBy(-1);else return;e.preventDefault()});
 let wt=0;root.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:0;if(!d)return;e.preventDefault();
  const per=180/(Math.PI*R*st.fit);st.target=null;st.angle-=d*per;st.vel=-d*per*30;st.hold=performance.now()+1600;
  clearTimeout(wt);wt=setTimeout(()=>{st.target=nearest(st.angle+st.vel*.12);wake()},140);wake()},{passive:false});
 measure();render(performance.now());
 return{pause(v){st.paused=v;if(!v)st.target=null;wake()},get paused(){return st.paused}};
}
window.CircularCarousel=CircularCarousel;
})();
