// T1 하루 흐름을 T5 와이어프레임과 함께 재생한다 (장면 = T1의 순간, 화면 = T5 탭의 그림)
(function(){
  const ux=document.getElementById('tms-ux'), wfSec=document.getElementById('tms-wf');
  if(!ux||!wfSec) return;
  const MAP={'월 10:00':['invite',[0,1,2]],'목 13:00':['orders',[0,1]],'목 15:10':['address',[0]],'목 15:30':['dispatch',[0,1]],
    '금 06:30':['start',[0,2]],'금 06:40':['load',[0,1]],'금 07:05':['start',[1]],'금 07:30':['stop',[0,1]],'금 09:10':['absent',[0]],
    '금 09:40':['absent',[1]],'금 10:15':['track',[0,1]],'금 10:50':['stop',[2]],'금 11:30':['control',[0,1]],'금 14:00':['pod',[0]],
    '금 14:30':['end',[0,1]],'금 16:00':['close',[0,1]]};
  // 단계별 강조 대상: '그림 순서|CSS 선택자|몇 번째(*=모두)'. null이면 강조 없음
  const HL={'월 10:00':['0|.wf-box|0','1|.wf-rule|0','2|.wf-form|0','2|.wf-card|0'],
    '목 13:00':['0|.wf-top|0','0|.wf-tbl|0'],
    '목 15:10':['0|.wf-card|1','0|.wf-map|0'],
    '목 15:30':['0|.wf-top .wf-btn|0','0|.wf-staff|0','0|.wf-card|0','0|.wf-card|4','1|.wf-modal|0'],
    '금 06:30':['0|.wf-now|0','0|.wf-ready|0','0|.wf-li|*','1|.wf-box|0'],
    '금 06:40':['0|.wf-ph|0','0|.wf-flash|0','0|.wf-prog|0','1|.wf-flash|0','1|.wf-sheet|0'],
    '금 07:05':['0|.wf-band|0','0|.wf-now|0'],
    '금 07:30':['0|.wf-addr, .wf-meta, .wf-memo|*','0|.wf-btn4 .wf-btn|0','0|.wf-btm .wf-btn|0','1|.wf-li, .wf-photos, .wf-radio, .wf-radio + .wf-in|*','1|.wf-btm .wf-btn|0'],
    '금 09:10':['0|.wf-hd|0','0|.wf-rule, .wf-photos|*','0|.wf-btm .wf-btn|0'],
    '금 09:40':['0|.wf-li|0','0|.wf-radio|0','0|.wf-photos, .wf-btm .wf-btn|*'],
    '금 10:15':['0|.wf-tl|0','0|.wf-card.sel|0','0|.wf-evl|0'],
    '금 10:50':['0|.wf-toast|0','0|.wf-unsent|0','0|.wf-unsent|0'],
    '금 11:30':['0|.wf-map|0','0|.wf-btm .wf-btn|0','1|.wf-alert|0'],
    '금 14:00':['0|.wf-top|0','0|.wf-tl|0','0|.wf-top .wf-btn|0'],
    '금 14:30':['0|.wf-li|0','0|.wf-card, .wf-flash|*','1|.wf-sum, .wf-btm .wf-btn|*'],
    '금 16:00':['0|tbody tr|0','0|tbody tr|1','1|.wf-box|0','1|.wf-kpis|0']};
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moments=[...ux.querySelectorAll('article.moment')];
  const scenes=moments.map(m=>{
    const t=m.querySelector('.time'); const time=(t.firstChild&&t.firstChild.textContent||'').trim();
    const map=MAP[time]||null; return {m,time,sub:(t.querySelector('small')||{}).textContent||'',map};
  });
  const txt=(el)=>el?el.innerHTML:'';
  // 오버레이
  const pl=document.createElement('div'); pl.className='pl'; pl.hidden=true; pl.setAttribute('role','dialog'); pl.setAttribute('aria-modal','true'); pl.setAttribute('aria-label','배송 하루 흐름 재생');
  pl.innerHTML=`<div class="pl-top"><b>배송 하루 흐름 재생</b><span class="pl-count mono"></span><div class="pl-segs" role="tablist"></div><button type="button" class="pl-x" aria-label="닫기">✕</button></div>
  <div class="pl-body"><div class="pl-text" aria-live="polite"></div><div class="pl-stage"></div></div>
  <div class="pl-foot"><button type="button" data-a="prev">◀ 이전</button><button type="button" data-a="play" class="pri">❚❚ 일시정지</button><button type="button" data-a="next">다음 ▶</button>
  <label class="pl-speed">속도 <select><option value="1.6">느리게</option><option value="1" selected>보통</option><option value="0.6">빠르게</option></select></label>
  <span class="pl-sp"></span><a href="#" class="pl-open">이 화면 자세히 보기 (T5) ↗</a><span class="pl-keys small muted">← → 장면 · Space 일시정지 · Esc 닫기</span></div>`;
  (ux.closest('.wsx')||document.body).appendChild(pl);
  const $=s=>pl.querySelector(s), segs=$('.pl-segs'), textEl=$('.pl-text'), stage=$('.pl-stage'), playBtn=pl.querySelector('[data-a="play"]');
  scenes.forEach((sc,i)=>{const b=document.createElement('button'); b.type='button'; b.title=sc.time+' · '+sc.m.querySelector('h4').textContent; b.addEventListener('click',()=>go(i,true)); segs.appendChild(b);});
  let cur=0, step=-1, playing=true, timer=null, speed=1, lastFocus=null;
  const steps=()=>scenes[cur].m.querySelectorAll('.mbody ol > li').length;
  function render(){
    const sc=scenes[cur], m=sc.m, mb=m.querySelector('.mbody');
    $('.pl-count').textContent=`${cur+1} / ${scenes.length}`;
    [...segs.children].forEach((b,i)=>{b.classList.toggle('done',i<cur); b.classList.toggle('on',i===cur);});
    const lis=[...mb.querySelectorAll('ol > li')];
    textEl.innerHTML=`<div class="pl-time"><span class="chip code">${sc.time}</span> <span class="muted small">${sc.sub}</span></div>
      <h4>${txt(mb.querySelector('h4'))}</h4>
      <p class="small pl-why${step<0?' on':''}">${txt(mb.querySelector('.why'))}</p>
      <p class="pl-who">${txt(mb.querySelector('.whowhere'))}</p>
      <ol>${lis.map((li,i)=>`<li class="${i<step?'done':i===step?'on':''}">${li.innerHTML}</li>`).join('')}</ol>
      ${mb.querySelector('.sys')?`<p class="small pl-sys${step>=lis.length-1&&step>=0?' on':''}">${txt(mb.querySelector('.sys'))}</p>`:''}
      ${step>=lis.length?`<p class="pl-done">${txt(mb.querySelector('.donesig'))}</p>`:''}`;
    textEl.querySelectorAll('ol > li').forEach((li,i)=>{li.style.cursor='pointer'; li.addEventListener('click',()=>{step=i; render(); schedule();});});
    const on=textEl.querySelector('li.on'); if(on) on.scrollIntoView({block:'nearest'});
    requestAnimationFrame(highlight);
  }
  function highlight(){
    const box=stage.querySelector('.pl-hl'); if(!box) return;
    const spec=(HL[scenes[cur].time]||[])[step];
    const figs=[...stage.querySelectorAll('.wf-frames > figure')];
    if(step<0||!spec){box.hidden=true; stage.classList.remove('hl'); return;}
    const [fi,sel,n]=spec.split('|'); const f=figs[+fi]; if(!f){box.hidden=true; return;}
    let els=[...f.querySelectorAll(sel)]; if(n!=='*') els=els.slice(+n,+n+1);
    els=els.filter(e=>e.offsetParent!==null); if(!els.length){box.hidden=true; stage.classList.remove('hl'); return;}
    const sr=stage.getBoundingClientRect(); let t=1e9,l=1e9,r=-1e9,b=-1e9;
    els.forEach(e=>{const q=e.getBoundingClientRect(); t=Math.min(t,q.top); l=Math.min(l,q.left); r=Math.max(r,q.right); b=Math.max(b,q.bottom);});
    const pad=5, top=t-sr.top+stage.scrollTop-pad, left=l-sr.left+stage.scrollLeft-pad;
    Object.assign(box.style,{top:top+'px',left:left+'px',width:(r-l+pad*2)+'px',height:(b-t+pad*2)+'px'});
    box.querySelector('b').textContent=String(step+1); box.hidden=false; stage.classList.add('hl');
    const vis=top>=stage.scrollTop+8 && top+(b-t)<=stage.scrollTop+stage.clientHeight-8;
    if(!vis) stage.scrollTo({top:Math.max(0,top-60),behavior:reduce?'auto':'smooth'});
  }
  function renderStage(){
    const sc=scenes[cur]; stage.innerHTML='';
    if(!sc.map){stage.innerHTML='<p class="muted">이 장면의 화면은 아직 그리지 않았습니다.</p>'; $('.pl-open').hidden=true; return;}
    const [key,idx]=sc.map; const panel=document.getElementById('tms-wf--'+key)||wfSec;
    const figs=[...panel.querySelectorAll('.wf-frames > figure')];
    const wrap=document.createElement('div'); wrap.className='wf-frames';
    idx.forEach(i=>{ if(figs[i]) wrap.appendChild(figs[i].cloneNode(true)); });
    stage.appendChild(wrap); stage.scrollTop=0;
    const box=document.createElement('div'); box.className='pl-hl'; box.hidden=true; box.innerHTML='<b></b>'; stage.appendChild(box);
    const a=$('.pl-open'); a.hidden=false; a.setAttribute('href','/dashboard/dev/tms-wireframes/#'+key);
  }
  function schedule(){
    clearTimeout(timer); if(!playing) return;
    const n=steps(); const base=step<0?2600:(step>=n?2800:3400);
    timer=setTimeout(()=>{ if(step<n){step++; render(); schedule();} else if(cur<scenes.length-1){go(cur+1);} else {setPlaying(false);} }, base*speed);
  }
  function go(i,manual){cur=Math.max(0,Math.min(scenes.length-1,i)); step=-1; renderStage(); render(); schedule();}
  function setPlaying(v){playing=v; playBtn.textContent=v?'❚❚ 일시정지':'▶ 재생'; if(v){ if(step>=steps()&&cur===scenes.length-1){go(0);return;} schedule(); } else clearTimeout(timer);}
  function open(i){lastFocus=document.activeElement; pl.hidden=false; document.body.classList.add('pl-lock'); setPlaying(true); go(i||0); $('.pl-x').focus();}
  function close(){pl.hidden=true; clearTimeout(timer); document.body.classList.remove('pl-lock'); if(lastFocus&&lastFocus.focus) lastFocus.focus();}
  pl.querySelector('[data-a="prev"]').addEventListener('click',()=>go(cur-1,true));
  pl.querySelector('[data-a="next"]').addEventListener('click',()=>go(cur+1,true));
  playBtn.addEventListener('click',()=>setPlaying(!playing));
  $('.pl-x').addEventListener('click',close);
  $('.pl-speed select').addEventListener('change',e=>{speed=parseFloat(e.target.value)||1; schedule();});
  $('.pl-open').addEventListener('click',e=>{e.preventDefault(); const h=$('.pl-open').getAttribute('href'); close(); location.href=h;});
  addEventListener('resize',()=>{ if(!pl.hidden) highlight(); });
  document.addEventListener('keydown',e=>{ if(pl.hidden) return;
    if(e.key==='Escape'){close();} else if(e.key==='ArrowRight'){go(cur+1,true);} else if(e.key==='ArrowLeft'){go(cur-1,true);}
    else if(e.key===' '&&!/^(SELECT|BUTTON|A)$/.test(e.target.tagName)){e.preventDefault(); setPlaying(!playing);} });
  // 진입점: 재생 버튼들 + 각 순간의 "여기부터"
  document.querySelectorAll('[data-play="tms"]').forEach(b=>b.addEventListener('click',()=>open(0)));
  scenes.forEach((sc,i)=>{ const b=document.createElement('button'); b.type='button'; b.className='pl-from'; b.textContent='▶ 여기부터'; b.title='이 장면부터 와이어프레임으로 재생'; b.addEventListener('click',()=>open(i)); sc.m.querySelector('.time').appendChild(b); });
})();
