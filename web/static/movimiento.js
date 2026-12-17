// Movimiento y ventanas (el mismo código que la versión móvil)
(function(){

/* ================= Movimiento estilo Apple: muelles que se pueden interrumpir ================= */
const rmQ=matchMedia('(prefers-reduced-motion:reduce)'),movilQ=matchMedia('(max-width:600px)');
/* amort 1 = sin rebote; <1 solo tras un gesto con impulso. resp = rapidez en segundos */
function muelle(x,on,{amort=1,resp=.36,fin=.4}={}){let v=0,to=x,raf=0,t0=0,done=null;
  const paso=t=>{let dt=Math.min((t-(t0||t-16))/1000,.034);t0=t;const w=2*Math.PI/m.resp,n=Math.ceil(dt/.004);for(let i=0;i<n;i++){const h=dt/n;v+=(-w*w*(x-to)-2*m.amort*w*v)*h;x+=v*h}
    if(Math.abs(x-to)<fin&&Math.abs(v)<fin*12){x=to;v=0;raf=0;on(x);const d=done;done=null;d&&d();return}on(x);raf=requestAnimationFrame(paso)};
  const m={amort,resp,get x(){return x},get v(){return v},
    a(d,o={}){to=d;if(o.v!=null)v=o.v;m.amort=o.amort??amort;m.resp=o.resp??resp;done=o.fin||null;if(rmQ.matches){cancelAnimationFrame(raf);raf=0;x=to;v=0;on(x);const f=done;done=null;f&&f();return}if(!raf){t0=0;raf=requestAnimationFrame(paso)}},
    pon(d){cancelAnimationFrame(raf);raf=0;x=to=d;v=0;done=null;on(x)},para(){cancelAnimationFrame(raf);raf=0;v=0;done=null;return x}};return m}
const proyecta=v=>v/1000*.99/(1-.99),goma=(d,dim)=>d*dim*.55/(dim+.55*Math.abs(d));
const toque=(ms=6)=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
function ritmo(){let h=[];return{mas(p){h.push([performance.now(),p]);if(h.length>6)h.shift()},v(){const n=performance.now(),z=h.filter(a=>n-a[0]<110);if(z.length<2)return 0;const a=z[0],b=z[z.length-1];return b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0])*1000:0}}}

/* Los números importantes se mueven hasta su nuevo valor en vez de saltar */
function cuenta(el,val,fmt){if(!el)return;if(el._m==null||window.PB_OC||rmQ.matches){el._m=el._m||muelle(val,x=>{el.innerHTML=el._f(x)},{resp:.5,fin:.01});el._f=fmt;el._m.pon(val);return}el._f=fmt;el._m.a(val)}

/* Ventanas: hoja desde abajo en el móvil (se arrastra para cerrar), y desde el botón pulsado en el ordenador */
(function(){const D=HTMLDialogElement.prototype,abre0=D.showModal,cierra0=D.close;let ult={x:innerWidth/2,y:innerHeight/2};
  addEventListener('pointerdown',e=>{ult={x:e.clientX,y:e.clientY}},true);
  const hoja=()=>movilQ.matches;
  function prep(d){if(d._sh)return d._sh;const g=document.createElement('div');g.className='sh-g';g.setAttribute('aria-hidden','true');d.prepend(g);
    const s=d._sh={h:0,cerrando:false,val:undefined};
    s.y=muelle(0,y=>{d.style.transform=y?`translateY(${y<0?goma(y,s.h):y}px)`:'';d.style.setProperty('--velo',Math.max(0,Math.min(1,1-y/(s.h||1))))},{resp:.34});
    s.k=muelle(0,k=>{d.style.opacity=k>=1?'':Math.max(0,k);d.style.transform=k===1||rmQ.matches?'':`scale(${.92+.08*k})`;d.style.filter=k>=.99||rmQ.matches?'':`blur(${(1-k)*6}px)`;d.style.setProperty('--velo',Math.max(0,Math.min(1,k)))},{resp:.3,fin:.004});
    let on=null;d.addEventListener('pointerdown',e=>{if(!hoja()||s.val==='ok'||on)return;const h=d.querySelector('h3'),zona=e.target===g||(h&&h.contains(e.target));if(!zona)return;
      s.cerrando=false;const y=s.y.para();on={id:e.pointerId,p:e.clientY-y,r:ritmo()};d.setPointerCapture(e.pointerId)});
    d.addEventListener('pointermove',e=>{if(!on||e.pointerId!==on.id)return;on.r.mas(e.clientY);s.y.pon(e.clientY-on.p)});
    const suelta=e=>{if(!on||e.pointerId!==on.id)return;const v=on.r.v();on=null;if(s.y.x+proyecta(v)>s.h*.45){s.vel=v;d.close('')}else s.y.a(0,{v,amort:Math.abs(v)>200?.8:1})};
    d.addEventListener('pointerup',suelta);d.addEventListener('pointercancel',suelta);
    d.addEventListener('cancel',e=>{e.preventDefault();d.close('')});
    d.addEventListener('click',e=>{if(e.target!==d||d.querySelector('input:not([type=checkbox]):not([type=file]),textarea'))return;const r=d.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)d.close('')});
    return s}
  const acaba=(d,s)=>{s.cerrando=false;const v=s.val;s.val=undefined;s.vel=0;s.y.para();s.k.para();d.style.transform=d.style.opacity=d.style.filter='';if(d.open)v===undefined?cierra0.call(d):cierra0.call(d,v)};
  D.showModal=function(){const s=prep(this);if(s.cerrando)acaba(this,s);if(this.open)return;this.returnValue='';abre0.call(this);
    if(hoja()){s.h=this.offsetHeight;s.y.pon(rmQ.matches?0:s.h);s.y.a(0)}
    else{const r=this.getBoundingClientRect();this.style.transformOrigin=`${ult.x-r.left}px ${ult.y-r.top}px`;s.k.pon(rmQ.matches?1:0);s.k.a(1)}
    if(rmQ.matches)this.animate([{opacity:0},{opacity:1}],180)};
  D.close=function(v){if(!this.open)return;const s=prep(this);if(s.cerrando)return;s.cerrando=true;s.val=v;
    if(rmQ.matches||document.hidden)return acaba(this,s);
    if(hoja()){s.h=this.offsetHeight;s.y.a(s.h+30,{v:s.vel||0,resp:.28,fin:()=>acaba(this,s)})}else s.k.a(0,{resp:.2,fin:()=>acaba(this,s)})};
  // Los formularios de las ventanas se cierran con la misma animación
  document.addEventListener('submit',e=>{const f=e.target,d=f.closest&&f.closest('dialog');if(e.defaultPrevented||!d||f.getAttribute('method')!=='dialog')return;e.preventDefault();d.close(e.submitter?e.submitter.value:'')})})();

window.PBm={rmQ,muelle,proyecta,goma,toque,ritmo,cuenta};
})();
