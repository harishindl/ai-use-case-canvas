/* AI Use Case Canvas – library.js · typical AI use cases by department · MIT License · © 2026 Harish Thotli */
const LIB={
 'Customer service':[['Draft replies to customer e-mails',4,5,4,2,'limited'],['Website chatbot for FAQs',4,4,3,2,'limited'],['Call summaries and ticket tagging',3,5,4,1,'minimal'],['Trend dashboard from ticket texts',3,4,4,1,'minimal']],
 'Sales & marketing':[['Tender / RFQ document analysis',5,3,3,2,'minimal'],['Product description generation',3,5,4,2,'limited'],['Lead scoring for B2B prospects',4,3,3,2,'minimal'],['Campaign images and variants',2,5,3,2,'limited']],
 'Finance':[['Invoice and delivery-note extraction',3,4,4,1,'minimal'],['Expense report checks',3,4,4,1,'minimal'],['Cash-flow forecasting',4,3,3,2,'minimal'],['Fraud detection in payments',4,3,3,2,'minimal']],
 'HR':[['Job advert drafting',2,5,4,1,'minimal'],['CV pre-screening for recruiting',3,3,2,5,'high'],['HR self-service chatbot',3,4,3,2,'limited'],['Employee performance analytics',3,2,2,5,'high']],
 'Production & quality':[['Visual defect detection',5,3,3,2,'minimal'],['Predictive maintenance',4,3,2,2,'minimal'],['Deviation and CAPA report drafting',4,4,3,2,'minimal'],['Root-cause suggestions from nonconformities',3,3,3,2,'minimal']],
 'IT & knowledge':[['IT ticket classification agent',3,5,4,1,'minimal'],['Internal knowledge assistant',4,4,3,2,'limited'],['Code assistant for developers',4,5,4,2,'minimal'],['Meeting transcription and minutes',3,5,4,2,'minimal']],
 'Regulatory (MedTech)':[['Technical documentation drafting',4,3,3,3,'minimal'],['Literature screening for clinical evaluation',4,4,3,2,'minimal'],['Complaint triage for vigilance',4,3,3,3,'minimal'],['Regulatory change monitoring',3,4,4,1,'minimal']]};
(function(){
 const list=document.getElementById('list');if(!list)return;
 const box=document.createElement('details');box.className='lib card';
 const deps=Object.keys(LIB);let cur=deps[0];
 const draw=()=>{box.innerHTML=`<summary><b>Use-case library</b> <span class="help">${deps.reduce((n,d)=>n+LIB[d].length,0)} typical ideas by department with suggested scores – click to add, then adjust</span></summary>
  <div class="libdeps">${deps.map(d=>`<button data-dep="${esc(d)}" class="${d===cur?'on':''}">${esc(d)}</button>`).join('')}</div>
  <div class="libitems">${LIB[cur].map((u,i)=>`<button data-i="${i}">+ ${esc(u[0])}<small>V${u[1]} F${u[2]} D${u[3]} R${u[4]} · ${esc(TIERS[u[5]]||u[5])}</small></button>`).join('')}</div>`;};
 draw();box.open=!state.items.length;
 box.addEventListener('click',e=>{const d=e.target.closest('[data-dep]');if(d){e.preventDefault();cur=d.dataset.dep;const o=box.open;draw();box.open=o;return;}
  const b=e.target.closest('[data-i]');if(b){e.preventDefault();const u=LIB[cur][+b.dataset.i];state.items.push({id:uid(),name:u[0],area:cur,V:u[1],F:u[2],D:u[3],R:u[4],tier:u[5],hitl:u[5]!=='minimal'});save();render();toast('Added – adjust the scores to your situation');}});
 list.parentNode.insertBefore(box,list);
})();
