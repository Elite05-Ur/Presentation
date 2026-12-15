(()=>{
const D=document,R=D.documentElement;
try{R.dataset.theme=localStorage.theme||'dark'}catch(e){}
const tb=D.getElementById('theme');
const lab=()=>{if(tb)tb.textContent=R.dataset.theme==='dark'?'Light mode':'Dark mode'};
if(tb){lab();tb.onclick=()=>{R.dataset.theme=R.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=R.dataset.theme}catch(e){}lab()}}

/* galaxy */
const cv=D.getElementById('sky'),x=cv.getContext('2d');let W,H,S=[],mx=0,my=0;
const fit=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;S=Array.from({length:Math.round(W*H/7000)},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.9+.1}))};
fit();addEventListener('resize',fit);
addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5});
(function f(){x.clearRect(0,0,W,H);x.fillStyle=getComputedStyle(R).getPropertyValue('--star').trim();
for(const s of S){s.y+=s.z*.12;if(s.y>H)s.y=0;x.globalAlpha=.3+s.z*.7;x.beginPath();x.arc(s.x-mx*s.z*40,s.y-my*s.z*40,s.z*1.6,0,7);x.fill()}
requestAnimationFrame(f)})();

/* staggered fade delays */
const delays=(el,base)=>el.querySelectorAll('.fx').forEach((n,i)=>n.style.setProperty('--d',(base+i*.13)+'s'));
const pgs=[...D.querySelectorAll('.pg')];
if(!pgs.length){delays(D.body,1.3);D.body.classList.add('in');return}

/* pager */
const B=D.body.dataset,n=pgs.length;let i=0,busy=0;
const nav=D.createElement('div');nav.className='nav';
nav.innerHTML='<button class="btn" id="bk"></button><div class="dots">'+pgs.map(()=>'<i></i>').join('')+'</div><button class="btn pri" id="nx"></button>';
D.body.append(nav);
const hb=D.createElement('a');hb.className='btn homebtn';hb.href='index.html';hb.textContent='Home';D.body.append(hb);
const bk=D.getElementById('bk'),nx=D.getElementById('nx');
const upd=()=>{nav.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j===i));
nx.textContent=i===n-1?'Next: '+B.name:'Next';bk.textContent=i===0?'Home':'Back'};
const go=k=>{if(k<0){location.href='index.html';return}
if(k>=n){location.href=B.next;return}
if(busy)return;busy=1;const o=pgs[i];o.classList.remove('in');
setTimeout(()=>{o.classList.remove('act');i=k;const p=pgs[i];p.classList.add('act');delays(p,.15);scrollTo(0,0);
requestAnimationFrame(()=>requestAnimationFrame(()=>p.classList.add('in')));upd();busy=0},350)};
bk.onclick=()=>go(i-1);nx.onclick=()=>go(i+1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
pgs[0].classList.add('act');delays(pgs[0],.2);setTimeout(()=>pgs[0].classList.add('in'),80);upd();
})();