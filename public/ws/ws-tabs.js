// 장 안의 소제목(h3[data-tab])을 하위 탭으로 나눈다. 보이는 장은 주소 #탭 과 연결. export_dashboard.py 생성.
(function(){
  document.querySelectorAll('.wsx section.chapter').forEach(sec=>{
    const hs=[...sec.children].filter(el=>el.tagName==='H3'); if(hs.length<3) return;
    const live=!sec.closest('[data-ws-hidden]');
    const bar=document.createElement('div'); bar.className='subtabs'; bar.setAttribute('role','tablist');
    const panels=hs.map((h,i)=>{const p=document.createElement('div'); p.className='subpanel'; p.setAttribute('role','tabpanel'); p.id=sec.id+'--'+(h.dataset.tab||('t'+(i+1))); h.before(p); let n=h; while(n){ if(n!==h&&n.tagName==='H3') break; const nx=n.nextElementSibling; p.appendChild(n); n=nx; } return p;});
    const keys=hs.map((h,i)=>h.dataset.tab||('t'+(i+1)));
    function show(i){panels.forEach((p,j)=>p.hidden=j!==i); btns.forEach((b,j)=>b.setAttribute('aria-selected',String(j===i)));}
    const btns=hs.map((h,i)=>{const b=document.createElement('button'); b.type='button'; b.setAttribute('role','tab'); b.textContent=h.textContent.trim(); b.addEventListener('click',()=>{ if(live){ history.replaceState(null,'','#'+keys[i]); } show(i); }); bar.appendChild(b); return b;});
    (sec.querySelector('.ch-head')||sec.firstElementChild).after(bar);
    const pick=()=>{const k=decodeURIComponent(location.hash.slice(1)); const i=keys.indexOf(k); show(i>=0?i:0); if(i>=0) bar.scrollIntoView({block:'start'});};
    if(live){ pick(); addEventListener('hashchange',pick); } else show(0);
  });
})();
