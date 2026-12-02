/* AI Use Case Canvas – app.js · MIT License · © 2026 Harish Thotli */
const KEY='ai-use-case-canvas-v1';
let state={weights:{V:4,F:3,D:2,R:2},items:[]};
const uid=()=>Math.random().toString(36).slice(2,9);
const blank=()=>({id:uid(),name:'New use case',area:'',V:3,F:3,D:3,R:2,tier:'minimal',hitl:true});
const SAMPLE=[
 {name:'Knowledge assistant for service staff',area:'Service',V:4,F:4,D:3,R:2,tier:'limited',hitl:true},
 {name:'Draft replies for customer e-mails',area:'Customer service',V:4,F:5,D:4,R:2,tier:'limited',hitl:true},
 {name:'Tender / quotation document analysis',area:'Sales',V:5,F:3,D:3,R:2,tier:'minimal',hitl:true},
 {name:'Invoice and delivery-note extraction',area:'Finance',V:3,F:4,D:4,R:1,tier:'minimal',hitl:true},
 {name:'IT ticket classification agent',area:'IT',V:3,F:5,D:4,R:1,tier:'minimal',hitl:false},
 {name:'CV pre-screening for recruiting',area:'HR',V:3,F:3,D:2,R:5,tier:'high',hitl:true}
];
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.items)state=s;}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800);}
function ranked(){return [...state.items].sort((a,b)=>score(b)-score(a));}

function renderList(){
 const L=document.getElementById('list');L.innerHTML='';
 const order=ranked().map(u=>u.id);
 if(!state.items.length){L.innerHTML='<div class="card help">No use cases yet. Add one or load the example set.</div>';return;}
 state.items.forEach(u=>{
  const d=document.createElement('div');d.className='uc';const s=score(u);
  d.innerHTML=`<div class="top"><span class="rank">#${order.indexOf(u.id)+1}</span>
   <input type="text" data-k="name" value="${esc(u.name)}" aria-label="Use case name">
   <input type="text" class="area" data-k="area" value="${esc(u.area)}" placeholder="Business area" aria-label="Business area">
   <button class="ghost" data-del title="Remove">✕</button></div>
   <div class="sl">${[['V','Value'],['F','Feasibility'],['D','Data'],['R','Risk']].map(([k,l])=>`<div><label>${l} <b>${u[k]}</b><input type="range" min="1" max="5" step="1" data-k="${k}" value="${u[k]}" aria-label="${l}"></label></div>`).join('')}</div>
   <div class="row2"><label>EU AI Act tier <select data-k="tier">${Object.entries(TIERS).map(([k,v])=>`<option value="${k}" ${u.tier===k?'selected':''}>${v}</option>`).join('')}</select></label>
   <label><input type="checkbox" data-k="hitl" ${u.hitl?'checked':''}> human in the loop</label>
   <span class="score ${s>=70?'hi':s<50?'lo':''}">${s}/100 · ${next(u)}</span></div>
   ${u.tier==='prohibited'?'<div class="flag bad">Prohibited practice under the EU AI Act (e.g. social scoring, manipulative techniques). Do not build.</div>':''}
   ${u.tier==='high'?'<div class="flag">High-risk tier: plan risk management, data governance, documentation, human oversight and conformity assessment before rollout.</div>':''}
   ${(u.tier!=='minimal'&&!u.hitl)?'<div class="flag">Consider a human-in-the-loop step for this tier.</div>':''}`;
  d.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;let v=e.target.type==='checkbox'?e.target.checked:e.target.value;if('VFDR'.includes(k)&&k.length===1)v=+v;u[k]=v;save();if(e.target.type==='range'){e.target.parentElement.querySelector('b').textContent=v;}renderSide();if(e.type==='input'&&(e.target.type==='range'||e.target.tagName==='SELECT'||e.target.type==='checkbox'))refreshCard(d,u);});
  d.querySelector('[data-del]').onclick=()=>{state.items=state.items.filter(x=>x.id!==u.id);save();render();};
  L.appendChild(d);
 });
}
function refreshCard(d,u){const s=score(u);const el=d.querySelector('.score');el.className='score '+(s>=70?'hi':s<50?'lo':'');el.textContent=`${s}/100 · ${next(u)}`;const order=ranked().map(x=>x.id);document.querySelectorAll('.uc').forEach((c,i)=>{const it=state.items[i];if(it)c.querySelector('.rank').textContent='#'+(order.indexOf(it.id)+1);});d.querySelectorAll('.flag').forEach(f=>f.remove());const r2=d.querySelector('.row2');let h='';if(u.tier==='prohibited')h+='<div class="flag bad">Prohibited practice under the EU AI Act (e.g. social scoring, manipulative techniques). Do not build.</div>';if(u.tier==='high')h+='<div class="flag">High-risk tier: plan risk management, data governance, documentation, human oversight and conformity assessment before rollout.</div>';if(u.tier!=='minimal'&&!u.hitl)h+='<div class="flag">Consider a human-in-the-loop step for this tier.</div>';r2.insertAdjacentHTML('afterend',h);}

function renderSide(){
 const S=document.getElementById('matrix');const W=420,H=380,p={l:46,r:14,t:14,b:42};const iw=W-p.l-p.r,ih=H-p.t-p.b;
 const x=v=>p.l+(v-1)/4*iw, y=v=>p.t+(5-v)/4*ih;
 let g=`<rect x="${p.l}" y="${p.t}" width="${iw}" height="${ih}" fill="#fff" stroke="#dcdfe6"/>
 <line x1="${x(3)}" y1="${p.t}" x2="${x(3)}" y2="${p.t+ih}" stroke="#dcdfe6" stroke-dasharray="3 4"/>
 <line x1="${p.l}" y1="${y(3)}" x2="${p.l+iw}" y2="${y(3)}" stroke="#dcdfe6" stroke-dasharray="3 4"/>
 <text x="${x(4)}" y="${p.t+16}" font-size="10" fill="#0a8f86" text-anchor="middle">QUICK WINS</text>
 <text x="${x(2)}" y="${p.t+16}" font-size="10" fill="#7a8194" text-anchor="middle">STRATEGIC BETS</text>
 <text x="${x(4)}" y="${p.t+ih-8}" font-size="10" fill="#7a8194" text-anchor="middle">NICE TO HAVE</text>
 <text x="${x(2)}" y="${p.t+ih-8}" font-size="10" fill="#7a8194" text-anchor="middle">PARK</text>
 <text x="${p.l+iw/2}" y="${H-8}" font-size="10.5" fill="#3a4255" text-anchor="middle">FEASIBILITY →</text>
 <text x="14" y="${p.t+ih/2}" font-size="10.5" fill="#3a4255" text-anchor="middle" transform="rotate(-90 14 ${p.t+ih/2})">BUSINESS VALUE →</text>`;
 for(let i=1;i<=5;i++){g+=`<text x="${x(i)}" y="${p.t+ih+14}" font-size="9.5" fill="#7a8194" text-anchor="middle">${i}</text><text x="${p.l-8}" y="${y(i)+3}" font-size="9.5" fill="#7a8194" text-anchor="end">${i}</text>`;}
 const seen={};
 ranked().forEach((u,i)=>{const k=u.F+'-'+u.V;const n=seen[k]=(seen[k]||0)+1;const ox=(n-1)*9,oy=(n-1)*-7;const r=5+u.D*2.2;
  g+=`<g><title>${esc(u.name)} – score ${score(u)}</title><circle cx="${x(u.F)+ox}" cy="${y(u.V)+oy}" r="${r}" fill="${COL[u.tier]}" fill-opacity=".22" stroke="${COL[u.tier]}" stroke-width="1.4"/>
  <text x="${x(u.F)+ox}" y="${y(u.V)+oy+3.5}" font-size="10" text-anchor="middle" fill="#0d1321">${i+1}</text></g>`;});
 S.innerHTML=g;
 const tb=document.querySelector('#rank tbody');
 tb.innerHTML=ranked().map((u,i)=>`<tr><td class="mono">${i+1}</td><td>${esc(u.name)}<div class="help">${esc(u.area)}${u.area?' · ':''}${TIERS[u.tier]}</div></td><td class="mono">${score(u)}</td><td>${next(u)}</td></tr>`).join('')||'<tr><td colspan="4" class="help">—</td></tr>';
}
function render(){renderList();renderSide();['V','F','D','R'].forEach(k=>document.getElementById('w'+k).value=state.weights[k]);}

function toCsv(){const h=['Rank','Use case','Area','Value','Feasibility','Data','Risk','EU AI Act tier','Human in the loop','Score','Next step'];
 const rows=ranked().map((u,i)=>[i+1,u.name,u.area,u.V,u.F,u.D,u.R,TIERS[u.tier],u.hitl?'yes':'no',score(u),next(u)]);
 return [h,...rows].map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');}
function toMd(){let m='| # | Use case | Area | V | F | D | R | EU AI Act | Score | Next step |\n|---|---|---|---|---|---|---|---|---|---|\n';
 ranked().forEach((u,i)=>{m+=`| ${i+1} | ${u.name} | ${u.area} | ${u.V} | ${u.F} | ${u.D} | ${u.R} | ${TIERS[u.tier]} | ${score(u)} | ${next(u)} |\n`;});return m;}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}

document.getElementById('add').onclick=()=>{state.items.push(blank());save();render();};
document.getElementById('sample').onclick=()=>{state.items=SAMPLE.map(s=>({id:uid(),...s}));save();render();toast('Example set loaded');};
document.getElementById('clear').onclick=()=>{if(state.items.length&&!confirmClear())return;state.items=[];save();render();};
function confirmClear(){const b=document.getElementById('clear');if(b.dataset.armed){delete b.dataset.armed;b.textContent='Clear all';return true;}b.dataset.armed=1;b.textContent='Click again to clear';setTimeout(()=>{delete b.dataset.armed;b.textContent='Clear all';},2500);return false;}
document.getElementById('exportCsv').onclick=()=>download('ai-use-cases.csv',toCsv(),'text/csv');
document.getElementById('exportJson').onclick=()=>download('ai-use-cases.json',JSON.stringify(state,null,2),'application/json');
document.getElementById('exportMd').onclick=async()=>{try{await navigator.clipboard.writeText(toMd());toast('Markdown table copied');}catch(e){download('ai-use-cases.md',toMd(),'text/markdown');}};
document.getElementById('importJson').onclick=()=>document.getElementById('file').click();
document.getElementById('file').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const s=JSON.parse(t);if(!s.items)throw 0;state=s;save();render();toast('Loaded');}catch(_){toast('Not a valid canvas file');}});};
['V','F','D','R'].forEach(k=>document.getElementById('w'+k).addEventListener('input',e=>{state.weights[k]=Math.max(0,+e.target.value||0);save();renderList();renderSide();}));
load();if(!state.items.length)state.items=SAMPLE.map(s=>({id:uid(),...s}));render();

/* PWA: offline support and install button */
try{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');}catch(e){}
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const b=document.getElementById('installApp');if(b)b.hidden=false;});
document.addEventListener('click',async e=>{if(e.target&&e.target.id==='installApp'&&deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;e.target.hidden=true;}});
