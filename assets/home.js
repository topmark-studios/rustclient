const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// the film
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>{$('film').showModal();$('fv').play().catch(()=>{})});
$('film').onclose=()=>$('fv').pause();$('film').onclick=e=>{if(e.target==$('film'))$('film').close()};
if(calm){$('loop').autoplay=false;$('loop').pause()}
// launcher tabs
const TABS={play:['Play','The versions on your PC sit along the bottom. Behind them is that version’s own title scene.'],mods:['Mods','Search Modrinth without leaving the launcher. A mod installs in one click, with whatever else it needs.'],stats:['Stats','Days in a row, time played, quiz points, and what you did in your own worlds. The numbers here are an example.']},VERS=['1.8.9','1.21.11','26.4.1'];
const tabs=[...document.querySelectorAll('.tabs .pl')];let ver='26.4.1';
VERS.forEach(v=>{const b=document.createElement('button');b.className='pl';b.textContent=v;b.ariaPressed=v==ver;b.onclick=()=>{ver=v;press([...$('vers').children],b);tab('play')};$('vers').append(b)});
function tab(t){tabs.forEach(b=>{const on=b.dataset.t==t;b.ariaSelected=on;b.ariaPressed=on;b.tabIndex=on?0:-1});$('tabh').textContent=TABS[t][0];$('tabp').textContent=TABS[t][1];$('vers').hidden=t!='play';$('vers').style.display=t=='play'?'':'none';$('tabimg').src=`assets/${t=='play'?'play-'+ver:t}.jpg`;$('tabimg').alt=`The ${TABS[t][0]} page of the RustClient launcher`}
tabs.forEach((b,i)=>{b.onclick=()=>tab(b.dataset.t);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+3)%3];n.focus();tab(n.dataset.t)}}});tab('play');
// Right Shift switches
const game=$('game');for(const [n,on] of [['FPS',1],['CPS',0],['Keys',1],['Position',1],['Clock',0],['Zoom',0],['Time',0]]){const b=document.createElement('button');b.className='pl';b.textContent=n;const set=v=>{b.ariaPressed=v;const h=game.querySelector(`[data-h=${n}]`);if(h)h.hidden=!v;if(n=='Zoom')game.classList.toggle('zoom',v);};set(!!on);b.onclick=()=>set(b.ariaPressed!='true');if(n=='Time'){const T=['Noon','Sunset','Night'];let k=0;b.onclick=()=>{k=(k+1)%3;b.firstChild.data='Time: '+T[k];b.ariaPressed=k>0;game.dataset.time=T[k]};b.textContent='Time: Noon'}$('sw').append(b)}
// quiz
let at=0,row=0,pts=0;function ask(){const [q,a,b,c]=QUIZ[at%QUIZ.length],s=[a,b,c].sort(()=>Math.random()-.5);$('qq').textContent=q;$('qr').textContent=$('qs').textContent='';$('nxt').hidden=true;$('ans').replaceChildren(...s.map(t=>{const e=document.createElement('button');e.className='pl';e.textContent=t;e.onclick=()=>answer(e,t);return e}));all()}
function answer(e,t){const [,a,,,story]=QUIZ[at%QUIZ.length],ok=t==a;for(const x of $('ans').children){x.disabled=true;x.ariaPressed=x.textContent==a}if(!ok)e.classList.add('no');row=ok?row+1:0;pts+=ok?1:0;$('run').textContent=row>1?`${row} right in a row`:'\u00a0';$('pts').textContent=`${pts} point${pts==1?'':'s'}`;$('qr').textContent=ok?'That’s right. +1 point':`It’s ${a[0].toLowerCase()+a.slice(1)}`;$('qs').textContent=story;$('nxt').hidden=false;$('nxt').focus({preventScroll:true})}
$('nxt').onclick=()=>{at++;ask();$('ans').firstChild.focus({preventScroll:true})};document.fonts.ready.then(ask);
let ls=0;function load(t){if(!ls)ls=t;const p=Math.min(1,(t-ls)/40000);$('fill').style.clipPath=`inset(0 ${100-p*100}% 0 0)`;$('lt').textContent=p<1?`Loading Fabric mods, ${Math.ceil(40-p*40)} s left`:'Loaded. One more?';return p<1}
// the same flight twice: a small block world, drawn column by column
const N=256,H=new Uint8Array(N*N),C=new Uint8Array(N*N*3),SKY=[168,200,248];(()=>{let s=77;const R=()=>(s=s*16807%2147483647)/2147483647;
const lat=n=>{const g=Float32Array.from({length:n*n},R);return(x,y)=>{x=x/N*n;y=y/N*n;const i=x|0,j=y|0,f=x-i,e=y-j,u=f*f*(3-2*f),v=e*e*(3-2*e),G=(a,b)=>g[a%n+(b%n)*n];return (G(i,j)*(1-u)+G(i+1,j)*u)*(1-v)+(G(i,j+1)*(1-u)+G(i+1,j+1)*u)*v}},a=lat(5),b=lat(12),c=lat(30),put=(k,r,g,l)=>{const q=.9+R()*.2;C[k*3]=r*q;C[k*3+1]=g*q;C[k*3+2]=l*q};
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=x+y*N,h=a(x,y)*40+b(x,y)*16+c(x,y)*5-14|0;H[k]=Math.max(14,h);h<14?put(k,52,92,190):h<16?put(k,214,202,150):h>38?put(k,128,128,128):put(k,96,152,62)}
for(let i=0;i<520;i++){const x=R()*N|0,y=R()*N|0,h=H[x+y*N];if(h<17||h>36)continue;for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){if(Math.abs(u)+Math.abs(v)>3)continue;const k=(x+u&255)+(y+v&255)*N;H[k]=Math.max(H[k],h+5+(Math.abs(u)+Math.abs(v)<2));put(k,48,104,38)}}})();
function fly(cv,z){const w=cv.width,h=cv.height,x=cv.getContext('2d'),im=x.createImageData(w,h),d=new Uint32Array(im.data.buffer);const sky=(255<<24|SKY[2]<<16|SKY[1]<<8|SKY[0])>>>0;d.fill(sky);const cx=128+Math.sin(z/90)*46,a=Math.cos(z/90)*.5,sn=Math.sin(a),cs=Math.cos(a),eye=58,hor=h*.12,FAR=170;
for(let i=0;i<w;i++){const t=(i/w-.5)*1.5,dx=sn+cs*t,dy=cs-sn*t;let top=h,last=0;for(let r=5;r<FAR&&top>0;r+=.35+r*.008){const k=(cx+dx*r&255)+((z+dy*r)&255)*N,g=H[k],y=Math.max(0,(eye-g)/r*150+hor|0);if(y<top){const f=Math.max(0,(r-95)/75),m=g>last?.72:1,q=k*3,c=(255<<24|(C[q+2]*m*(1-f)+SKY[2]*f)<<16|(C[q+1]*m*(1-f)+SKY[1]*f)<<8|C[q]*m*(1-f)+SKY[0]*f)>>>0;for(let v=y;v<top;v++)d[v*w+i]=c;top=y}last=g}}x.putImageData(im,0,0)}
function plan(k,s){const R=()=>(s=s*16807%2147483647)/2147483647;return Array.from({length:k},(_,i)=>(i+.15+R()*.7)*60/k)}
const runs=[{c:$('fa'),n:$('na'),f:plan(71,77)},{c:$('fb'),n:$('nb'),f:plan(9,9)}];let clock,prev,seen=0;
function reset(){clock=0;prev=0;runs.forEach(r=>{r.z=0;r.i=0;r.u=0;r.n.textContent=0;fly(r.c,0)});$('ck').style.width=0}
function step(t){const dt=prev?Math.min(.1,(t-prev)/1000):0;prev=t;if(clock>=60)return;clock=Math.min(60,clock+dt);runs.forEach(r=>{if(r.i<r.f.length&&clock>=r.f[r.i]){r.i++;r.u=clock+.36;r.n.textContent=r.i}if(clock>=r.u){r.z+=dt*20;fly(r.c,r.z)}});$('ck').style.width=clock/.6+'%'}
$('again').onclick=reset;reset();if(calm){runs.forEach(r=>r.n.textContent=r.f.length);$('again').hidden=true}
const vis=new Set;new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?vis.add(e.target.id):vis.delete(e.target.id);if(!vis.has('race'))prev=0;kick()}),{threshold:.15}).observe($('race'));
const io=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?vis.add(e.target.id):vis.delete(e.target.id);kick()}),{threshold:.2});io.observe($('quiz'));
let on=0;function kick(){if(!on&&vis.size){on=1;requestAnimationFrame(tick)}}function tick(t){if(!vis.size){on=0;return}if(vis.has('race')&&!calm)step(t);if(vis.has('quiz'))load(t);requestAnimationFrame(tick)}
