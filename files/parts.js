(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],w=ms=>new Promise(r=>setTimeout(r,ms));
const pop=el=>{el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};

/* Part 1: pipeline + bytes */
const tr=$('#translate');
if(tr)tr.onclick=async()=>{
  const bx=$$('.stage-box'),ar=$$('.pipe .wave');
  bx.forEach(b=>b.classList.remove('on'));ar.forEach(a=>a.classList.remove('hot'));
  for(let i=0;i<bx.length;i++){await w(i?800:0);bx[i].classList.add('on');if(ar[i])ar[i].classList.add('hot')}
};
$$('.bytes span').forEach(s=>{
  const m=()=>{$$('.bytes span').forEach(t=>t.classList.remove('on'));s.classList.add('on');$('#bmsg').textContent=s.dataset.m};
  s.onmouseenter=m;s.onclick=m;
});

/* Part 2: CPU journey */
const run=$('#run');
if(run){
  const S=[['Fetch','PC sends the address, Memory returns the instruction',['n-pc','n-mem','w1']],
  ['Decode','Memory output goes to the Registers to read operands',['w2','n-reg']],
  ['Execute','Operands flow into the ALU to compute',['w3','n-alu']],
  ['Write-back','ALU result returns to the Registers',['w4','n-reg']]];
  let busy=0;
  run.onclick=async()=>{if(busy)return;busy=1;
    for(const [n,t,ids] of S){
      $$('.hot').forEach(e=>e.classList.remove('hot'));
      ids.forEach(id=>document.getElementById(id).classList.add('hot'));
      $('#stg').innerHTML='<b class="g">'+n+'</b>: '+t;await w(1500)}
    $$('.hot').forEach(e=>e.classList.remove('hot'));busy=0};
}
const add=$('#addbtn');
if(add){
  const set=(id,t)=>{const b=$('#'+id+' b');b.textContent=t;pop($('#'+id))};
  add.onclick=async()=>{
    $('#r-eax b').textContent='3';$('#alu b').textContent='?';
    $('#r-eax').classList.add('on');$('#r-ebx').classList.add('on');await w(800);
    $('#alu b').textContent='3 + 4';pop($('#alu'));await w(1000);
    set('alu','7');await w(700);
    set('r-eax','7');$('#r-ebx').classList.remove('on');await w(900);$('#r-eax').classList.remove('on');
  };
}

/* Part 3: stack */
const sk=$('#stack');
if(sk){
  const fn=['main','sum','add'];let d=0;
  const upd=()=>{$('#esp').textContent='0x'+(0x100-d*12).toString(16)};
  $('#call').onclick=()=>{if(d>=3)return;
    const f=document.createElement('div');f.className='frame glass drop';
    f.innerHTML='<b>'+fn[d]+'()</b><span class="slot" data-tip="Where to resume after return">return address</span><span class="slot" data-tip="Caller frame base, saved">saved %ebp</span><span class="slot" data-tip="This function local variables">locals</span>';
    sk.append(f);d++;upd()};
  $('#ret').onclick=()=>{const f=sk.lastElementChild;if(!f||f.classList.contains('lift'))return;
    f.classList.add('lift');d--;upd();setTimeout(()=>f.remove(),500)};
}

/* Part 4: Y86 simulator */
const sim=$('#stepb');
if(sim){
  const P=[{f:s=>{s.eax=3},pc:6},{f:s=>{s.ebx=4},pc:12},{f:s=>{s.eax+=s.ebx;s.ZF=0;s.SF=0;s.OF=0},pc:14},{f:s=>{},pc:14,halt:1}];
  const init=()=>({eax:0,ecx:0,edx:0,ebx:0,ZF:0,SF:0,OF:0,pc:0,stat:'AOK'});
  let s=init(),k=0,busy=0,stop=0;
  const draw=prev=>{
    for(const key of ['eax','ecx','edx','ebx','ZF','SF','OF']){
      $('#v-'+key).textContent=s[key];
      if(prev&&prev[key]!==s[key])pop($('#v-'+key).parentElement.classList.contains('reg')?$('#g-'+key):$('#v-'+key));
    }
    $('#pc').textContent='0x'+s.pc.toString(16).padStart(3,'0');$('#stat').textContent=s.stat;
  };
  const step=async()=>{
    if(busy||k>=P.length)return false;busy=1;const p=P[k],prev={...s};
    $$('#prog li').forEach((l,j)=>l.classList.toggle('cur',j===k));
    const sp=$$('#stg span');
    for(let i=0;i<5;i++){
      sp[i].classList.add('on');
      if(i===4){p.f(s);s.pc=p.pc;if(p.halt)s.stat='HLT';draw(prev)}
      await w(450);sp[i].classList.remove('on');
    }
    k++;busy=0;return true;
  };
  $('#stepb').onclick=step;
  $('#playb').onclick=async()=>{stop=0;while(k<P.length&&!stop){await step();await w(250)}};
  $('#resetb').onclick=()=>{if(busy)return;stop=1;s=init();k=0;$$('#prog li').forEach(l=>l.classList.remove('cur'));draw(null)};
}
})();