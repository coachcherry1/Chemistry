/* "AP Prep" tab (inlined into index.html by tools/build_index.py). Three views of the plan in ap-chemistry-prep/:
   Outline (units, topics, what to watch, which simulation), Schedule (week by week) and Test simulations (open or preview every
   simulation in the plan at Chromebook size, mark it Works or Needs fix, add a note, copy or download the report).
   The data is APREP, written by ap-chemistry-prep/build.py. Test notes are kept in this browser only (localStorage). */
const AP=(()=>{
const KEY='chem-ap-prep-tests-v1',TIER={core:'Core',skills:'Skills check',extra:'Extra practice',stretch:'Stretch'};
let tests={},view='outline',showStretch=true;
try{tests=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(tests))}catch(e){}};
const simBy=k=>APREP.sims.find(s=>s.key===k);
const enc=s=>String(s).replace(/ /g,'%20');
const mins=s=>(s.est?'est. ':'')+s.min+' min';
const L=r=>`<a class="aplink" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a> <small>${esc(r.by)}</small>`;
const learn=keys=>keys.length?keys.map(k=>{const r=APREP.resources[k];if(!r)return '';const tag={video:'Watch',text:'Read',ext:'Try',teacher:'For you'}[r.type];
  return `<div class="aplink"><span class="chip2">${tag}</span>${L(r)}</div>`}).join(''):'<span class="src">(none picked yet)</span>';
function practice(keys){
  if(!keys.length)return '<span class="src">(paper practice)</span>';
  return keys.map(k=>{
    if(k.startsWith('gap:')){const g=k.slice(4);return `<div class="aplink"><span class="chip2 gap">Not built yet ${esc(g)}</span>${esc(APREP.gaps[g])}</div>`}
    const s=simBy(k);if(s)return `<div class="simrow"><span class="chip2 ${s.tier}">${TIER[s.tier]}</span><a class="aplink" href="${esc(enc(s.link))}" target="_blank" rel="noopener">${esc(s.title)}</a><small class="src">${mins(s)}</small></div>`;
    const r=APREP.resources[k];return r?`<div class="aplink"><span class="chip2">Link</span>${L(r)}</div>`:''}).join('')}
/* ---------- the three views ---------- */
function outline(){
  const core=APREP.units.reduce((n,u)=>n+u.topics.filter(t=>t.tier!=='stretch').length,0);
  let h=`<p class="apnote">Version 0.1, a base outline for review. Four units, about 12 weeks. <b>Core</b> is for every student; <b>extra practice</b> is for students who need more on a topic; <b>stretch</b> rows (hatched) are for students who finish early.
    Red <span class="chip2 gap">Not built yet</span> tags mark simulations still to be built. Links open in a new tab.</p>`;
  for(const u of APREP.units){
    const topics=u.topics.filter(t=>showStretch||t.tier!=='stretch');
    h+=`<section class="apunit"><header><h3>Unit ${u.n}: ${esc(u.title)} <span class="src">(${esc(u.weeks)})</span></h3><p class="big">${esc(u.big)}</p></header>
      <details class="apcan"><summary>Students can... (${u.targets.length})</summary><ul>${u.targets.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`;
    for(const t of topics)h+=`<div class="aptopic ${t.tier}"><div class="num">${esc(t.id)}</div>
      <div><div class="tt">${esc(t.title)}</div><span class="chip2 ${t.tier}">${TIER[t.tier]}</span>${t.note?`<div class="nt">${esc(t.note)}</div>`:''}</div>
      <div><div class="aplabel">Learn</div><div class="aplist">${learn(t.learn)}</div></div>
      <div><div class="aplabel">Practice</div><div class="aplist">${practice(t.practice)}</div></div></div>`;
    h+=`<div class="aptopic" style="grid-template-columns:1fr"><div class="src"><b>Checkpoint.</b> ${esc(u.checkpoint)}</div></div></section>`}
  return h}
function schedule(){
  const unitOf=t=>/^Unit 1|^1\./.test(t)?1:/^Unit 2|^2\./.test(t)?2:/^Unit 3|^3\./.test(t)?3:/^Unit 4|^4\./.test(t)?4:0;
  let cur=0;
  return `<p class="apnote">Assumes a start on Monday, February 1, 2027 and the entrance exam in week 12 (April 19 to 23). About 60 to 90 minutes of independent work a week. Dates are examples; the week numbers are what matter.</p>
  <table class="apsched"><thead><tr><th>Week</th><th>Dates (2027)</th><th>Unit and topics</th><th>Students do (core)</th><th>Milestone</th></tr></thead><tbody>`+
  APREP.schedule.map(w=>{const m=w.topics.match(/Unit (\d)/);if(m)cur=+m[1];else if(/Review|Entrance/.test(w.topics))cur=0;
    return `<tr class="u${cur}"><td><b>${w.week}</b></td><td>${esc(w.dates)}</td><td>${esc(w.topics)}</td><td>${esc(w.do)}</td><td>${esc(w.milestone)}</td></tr>`}).join('')+`</tbody></table>`}
function summary(){
  const all=APREP.sims,ok=all.filter(s=>(tests[s.key]||{}).st==='ok').length,fix=all.filter(s=>(tests[s.key]||{}).st==='fix').length;
  return `<div class="apsum"><span><b>${ok}</b> works</span><span><b>${fix}</b> need fixing</span><span><b>${all.length-ok-fix}</b> not tested yet</span><span class="src">of ${all.length} simulations</span>
    <span style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap" class="noprint"><button class="btn small" data-ap-copy="1">Copy report</button><button class="btn small" data-ap-dl="1">Download report</button><button class="btn small" data-ap-clear="1">Clear my notes</button></span></div>`}
function testRow(s){
  const t=tests[s.key]||{};
  return `<div class="aptest ${t.st||''}" id="t-${esc(s.key)}">
    <div><h4>${esc(s.title)}</h4><div class="what">${esc(s.what)}</div>
      <div style="margin-top:4px"><span class="chip2 ${s.tier}">${TIER[s.tier]}</span><span class="chip2">${mins(s)}</span><span class="chip2">${esc(s.grade)}</span><span class="chip2">${s.mine?'repo package':'your to-merge sim'}</span></div></div>
    <div class="acts"><button class="btn primary small" data-ap-prev="${esc(s.key)}">Preview</button><a class="btn small" href="${esc(enc(s.link))}" target="_blank" rel="noopener">Open in new tab</a>
      <a class="btn small" href="${esc(APREP.base+'schoology-upload/'+s.file)}" download>Zip</a></div>
    <div><select data-ap-st="${esc(s.key)}" aria-label="Test result for ${esc(s.title)}"><option value="">Not tested yet</option><option value="ok"${t.st==='ok'?' selected':''}>Works</option><option value="fix"${t.st==='fix'?' selected':''}>Needs fixing</option></select>
      <textarea data-ap-note="${esc(s.key)}" placeholder="What did you see? (saved in this browser)" aria-label="Notes for ${esc(s.title)}">${esc(t.note||'')}</textarea>
      ${t.at?`<div class="apstamp">Marked ${esc(t.at)}</div>`:''}</div></div>`}
function testview(){
  const groups=[[0,'Skills check'],[1,'Unit 1: Nomenclature'],[2,'Unit 2: Moles'],[3,'Unit 3: Reactions'],[4,'Unit 4: Stoichiometry']];
  let h=`<p class="apnote noprint"><b>Preview</b> opens a simulation inside this page at Chromebook size (1366 x 650 or 1366 x 520, the size students will have). Preview and open run the simulation
    as a plain web page, so nothing is sent to a gradebook. Mark each one <b>Works</b> or <b>Needs fixing</b>, add a note, then <b>Copy report</b> and send it to me.</p>`+summary();
  for(const [u,name] of groups){const items=APREP.sims.filter(s=>s.unit===u);if(!items.length)continue;
    h+=`<div class="apgroup">${name}</div>`+['core','skills','extra','stretch'].flatMap(t=>items.filter(s=>s.tier===t)).map(testRow).join('')}
  return h}
function paint(){
  $('#apbody').innerHTML=`<div class="apin">${view==='outline'?`<div class="noprint" style="margin:0 0 12px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
      <label class="src"><input type="checkbox" id="apStretch"${showStretch?' checked':''}> Show stretch rows</label>
      <button class="btn small" data-ap-print="1">Print the outline</button><a class="btn small" href="${esc(APREP.base+APREP.docx)}" download>Download the Word outline</a>
      <a class="btn small" href="${esc(APREP.base)}" target="_blank" rel="noopener">All the files (schedule, exam, Schoology map)</a></div>`:''}${view==='outline'?outline():view==='schedule'?schedule():testview()}</div>`;
  document.querySelectorAll('#ap [data-ap-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.apTab===view));
  const c=$('#apStretch');if(c)c.onchange=()=>{showStretch=c.checked;paint()}}
/* ---------- preview ---------- */
let prevKey=null;
function preview(key){
  const s=simBy(key);if(!s)return;prevKey=key;
  $('#aprevT').textContent=s.title;$('#aprevOpen').href=enc(s.link);
  $('#aprev').hidden=false;sizeFrame();$('#aprevF').src=enc(s.link)}
function sizeFrame(){
  const v=$('#aprevS').value,st=$('#aprev .apstage'),fr=$('#aprevW'),f=$('#aprevF');
  let W,H;if(v==='fit'){W=Math.max(320,st.clientWidth-28);H=Math.max(300,st.clientHeight-28)}else{[W,H]=v.split('x').map(Number)}
  const sc=Math.min(1,(st.clientWidth-28)/W,(st.clientHeight-28)/H);
  f.style.width=W+'px';f.style.height=H+'px';fr.style.width=W+'px';fr.style.height=H+'px';fr.style.transform=`scale(${sc})`;
  fr.style.marginBottom=(H*sc-H)+'px';fr.style.marginRight=(W*sc-W)+'px';$('#aprevZ').textContent=Math.round(sc*100)+'%'}
function closePrev(){$('#aprev').hidden=true;$('#aprevF').src='about:blank'}
/* ---------- report ---------- */
function report(){
  const lines=['AP Prep simulation test report ('+new Date().toLocaleString()+')',''];
  for(const s of APREP.sims){const t=tests[s.key]||{};lines.push(`[${t.st==='ok'?'WORKS':t.st==='fix'?'NEEDS FIXING':'not tested'}] U${s.unit} ${s.title} (${s.file})${t.note?'\n    '+t.note.replace(/\n/g,'\n    '):''}`)}
  return lines.join('\n')}
/* ---------- open and close ---------- */
function open(v){if(v)view=v;$('#ap').hidden=false;document.body.style.overflow='hidden';paint();try{history.replaceState(null,'','#ap='+view)}catch(e){}}
function close(){closePrev();$('#ap').hidden=true;document.body.style.overflow='';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(b.id==='apBtn')open();else if(b.id==='apClose')close();else if(b.id==='aprevClose')closePrev();
  else if('apTab' in D){view=D.apTab;paint();try{history.replaceState(null,'','#ap='+view)}catch(x){}}
  else if('apPrev' in D)preview(D.apPrev);
  else if('apPrint' in D)window.print();
  else if('apCopy' in D){navigator.clipboard&&navigator.clipboard.writeText(report());b.textContent='Copied'}
  else if('apDl' in D){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report()],{type:'text/plain'}));a.download='ap-prep-test-report.txt';a.click()}
  else if('apClear' in D){if(confirm('Clear every test mark and note in this browser?')){tests={};save();paint()}}});
document.addEventListener('change',e=>{const el=e.target,D=el.dataset||{};
  if('apSt' in D){(tests[D.apSt]=tests[D.apSt]||{}).st=el.value;tests[D.apSt].at=el.value?new Date().toLocaleString():'';save();paint()}
  else if(el.id==='aprevS')sizeFrame()});
document.addEventListener('input',e=>{const el=e.target,D=el.dataset||{};if('apNote' in D){(tests[D.apNote]=tests[D.apNote]||{}).note=el.value;save()}});
addEventListener('resize',()=>{if(!$('#aprev').hidden)sizeFrame()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#ap').hidden){if(!$('#aprev').hidden)closePrev();else close()}});
function fromHash(){const m=/(?:^|[#&])ap=(outline|schedule|test)/.exec(location.hash);if(m)open(m[1])}
return {open,close,fromHash}})();
