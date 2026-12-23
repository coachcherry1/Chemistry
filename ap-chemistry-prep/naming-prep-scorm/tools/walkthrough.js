/* node tools/walkthrough.js : plays the built zips from start to finish with a
   fake LMS: both parts, once with every answer right and once with mistakes.
   Checks the score against its own count, resume, completion and the bonus.
   node tools/walkthrough.js 1 miss   plays one. SHOTS=dir saves pictures; DARK=1 for dark mode. */
const path=require('path'),fs=require('fs'),os=require('os'),cp=require('child_process');
let chromium;try{({chromium}=require('playwright'));}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'));}
if(!process.argv[2]){
 const runs=[['1'],['2'],['1','miss'],['2','miss']].map(a=>new Promise(ok=>cp.execFile(process.execPath,[__filename,...a],{timeout:110000},(e,out,err)=>{console.log(out+err);ok(!e);})));
 Promise.all(runs).then(x=>{console.log(x.every(Boolean)?'OK':'FAILED');process.exit(x.every(Boolean)?0:1);});
}else{
const part=+process.argv[2],miss=process.argv[3]==='miss',SHOTS=process.env.SHOTS,dist=path.join(__dirname,'..','dist');
const zip=fs.readdirSync(dist).filter(f=>f.startsWith('ap-prep-'+part+'-')).sort().pop(),dir=fs.mkdtempSync(path.join(os.tmpdir(),'prep-'));
cp.execFileSync('unzip',['-q',path.join(dist,zip),'-d',dir]);
/* what the LMS holds: question index and finished flag */
const held=(p)=>p.evaluate(()=>{const d=__d['cmi.suspend_data'];if(!d)return 'nothing';const j=JSON.parse(d);return 'index '+j.i+' finished '+j.f;});
const shot=async(p,n,full)=>{if(SHOTS)await p.screenshot({path:`${SHOTS}/p${part}-${n}.png`,fullPage:!!full});};
const API=`window.__d=JSON.parse(window.name||'${process.env.PRE?'{"cmi.core.score.raw":"'+process.env.PRE+'"}':'{}'}');window.API={LMSInitialize:()=>'true',LMSGetValue:k=>__d[k]||'',LMSSetValue:(k,v)=>{__d[k]=v;window.name=JSON.stringify(__d);return 'true'},LMSCommit:()=>'true',LMSFinish:()=>'true'};`;
(async()=>{const b=await chromium.launch(),errs=[];const p=await (await b.newContext({viewport:{width:1366,height:650},colorScheme:process.env.DARK?'dark':'light'})).newPage();p.setDefaultTimeout(5000);
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.addInitScript(API);
await p.goto('file://'+dir+'/index.html');await shot(p,`intro`);await p.click('.screen .primary');
let left1=false,pts=0,tot=0,bad=false,leaks=[],taps=0,screens=0,guided=[],msgs=[],re=false;const click=async l=>{await l.click();taps++;};
for(let g=0;g<900;g++){
 if(await p.locator('#screen').isVisible())break;
 if(await p.locator('#next').isVisible()){screens++;
  {const sec=await p.textContent('#section');if(!/Worked|Bonus/.test(sec)){const shown=await p.locator('.step.missed').count()||left1;tot++;pts+=!bad?1:shown?0:.5;}bad=false;left1=false;}
  if(!re&&screens===9){re=true;const c=await p.textContent('#counter');const before=await held(p);await p.reload();await p.click('.screen .primary');const after=await held(p);if(before!==after)errs.push('FAKE LMS lost data: '+before+' -> '+after);console.log('reload',c,'->',await p.textContent('#counter'));continue;}
  await click(p.locator('#next'));continue;}
 const st=await p.evaluate(()=>{const cur=document.querySelector('.current'),q=cur.querySelector('.step-q').textContent,pr=(document.querySelector('.prompt')||{}).textContent,sec=document.getElementById('section').textContent;
  const o={q,sec,n:document.getElementById('counter').textContent,kind:cur.querySelector('[data-act=name]')?'name':cur.querySelector('[data-act=formula]')?'formula':'choice'};
  const c=pr&&Chem.all().find(c=>Chem.name(c)===pr||Chem.uni(Chem.formula(c))===pr||(c.alt&&Chem.uni(c.alt)===pr));
  if(o.kind==='choice'){const L=Object.values(CONTENT.LESSONS).flatMap(l=>l.steps).concat(CONTENT.MISTAKES[1],CONTENT.MISTAKES[2]);const labels=[...cur.querySelectorAll('.opt')].map(x=>x.textContent);const h=L.find(s=>(s.q?s.q===q:/went wrong/.test(q))&&s.a.length===labels.length&&labels.includes(s.a[0])&&s.a.every(a=>labels.includes(a)));o.right=h?h.a[0]:null;
   if(!h&&c){const r=Chem.rule(c),k=c.kind;const m={'Which naming rules apply?':{acid:'Acid',ion:'Ionic, no Roman numeral',tm:'Ionic, with a Roman numeral',cov:'Covalent, with prefixes'}[r],'What kind of compound is it?':{acid:'Acid',ion:'Ionic',cov:'Covalent'}[k]};const a=c.a;o.right=m[q]||(/total negative/.test(q)?c.n*a.charge+'−':/balanced by/.test(q)?c.q+'+':/How many H/.test(q)?String(a.charge):/acid rule/.test(q)?{bin:'No oxygen: hydro-…-ic',ic:'-ate ion: -ic',ous:'-ite ion: -ous'}[c.type]:/negative ion is in/.test(q)?labels.find(l=>l.startsWith(a.name+' (')||l.startsWith(a.name+',')):/charge on the/.test(q)?(q.includes('the '+a.name+' ion')?a.charge+'−':c.q+'+'):null);}}
  else if(o.kind==='name')o.sel=c.kind==='acid'?{pre:c.type==='bin'?'hydro':'none',root:c.root,end:c.type==='ous'?'ous':'ic'}:c.kind==='cov'?{p1:c.x>1?Chem.PREFIXES[c.x]:'none',first:Chem.EL[c.e1],p2:Chem.PREFIXES[c.y],second:Chem.AN[c.e2].name}:{first:c.c.name,num:c.c.tm?Chem.ROMAN[c.q]:'none',second:c.a.name};
  else o.f=c.kind==='cov'?[c.e1,c.e2,c.x,c.y,0,0]:c.kind==='acid'?['H',c.a.t,c.n,1,0,0]:[c.c.t,c.a.t,c.m,c.n,c.c.poly&&c.m>1,c.a.poly&&c.n>1];return o;});
 if(st.kind==='choice'){let l=st.right?p.locator('.current .opt').filter({hasText:new RegExp('^'+st.right.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')}):p.locator('.current .opt:not([disabled])').first();
  if(miss&&Math.random()<.35)l=p.locator('.current .opt:not([disabled])').first();await click(l);if(await p.locator('.submit-answer').count()){if(await p.locator('#next').isVisible()||await p.locator('.opt.selected').count()!==1)throw Error('a click graded the answer');await click(p.locator('.submit-answer'));}else if(st.sec!=='Worked example')throw Error('no Submit answer');if(await p.locator('.feedback.bad').count()){bad=true;const f=await p.textContent('#feedback');if(/(^|\s)(N|O|S|F|Cl|Br|I)[²³]?⁻/.test(f)&&!f.includes('×'))leaks.push(f);if(await p.locator('.current .opt.wrong').count()&&await p.locator('.current .opt:not([disabled])').count()===1)left1=true;if(/charge|H balance/.test(st.q))msgs.push(st.q+' => '+f);}if(/numbers|charge|How many|acid rule|negative ion/.test(st.q))guided.push(st.n);}
 else if(st.kind==='name'){const w=miss&&Math.random()<.4;for(const r in st.sel){let l=p.locator(`.chip[data-row="${r}"][data-val="${st.sel[r]}"]`);if(w&&['end','num','p1'].includes(r))l=p.locator(`.chip[data-row="${r}"]:not([data-val="${st.sel[r]}"])`).first();await click(l);}
  if(!miss&&/Mixed|Acids/.test(st.sec))await shot(p,`name`,1);await click(p.locator('[data-act=name]'));if(await p.locator('.feedback.bad').count())bad=true;if(w)msgs.push(await p.textContent('#feedback'));}
 else{const[a,c,m,n,x,y]=st.f,w=miss&&Math.random()<.4;await click(p.locator(`.chip[data-row=cat][data-val="${a}"]`));await click(p.locator(`.chip[data-row=an][data-val="${c}"]`));
  const set=async(r,v)=>{for(let k=0;k<12;k++){const now=+(await p.locator('.count-line').nth(r==='cn'?0:1).locator('.step-val').textContent());if(now===v)return;await click(p.locator(`[data-act=count][data-row=${r}][data-d="${now<v?1:-1}"]`));}};
  await set('cn',w?1:m);await set('ann',w?1:n);for(const[k,v]of[['cp',x],['ap',y]]){const i=p.locator(`input[data-row=${k}]`);if(await i.count()&&(await i.isChecked())!==!!v)await click(i);}
  if(!miss)await shot(p,`formula`,1);await click(p.locator('[data-act=formula]'));if(await p.locator('.feedback.bad').count())bad=true;if(w)msgs.push(await p.textContent('#feedback'));}
 if(!miss&&st.sec==='Worked example')await shot(p,`lesson`,1);
 if(!miss&&st.sec==='Quick sort')await shot(p,`sort`,1);
}
console.log('groups wrong:',await p.evaluate(()=>[...CONTENT.PARTS[PART_ID].cats.map(t=>Chem.CAT[t]),...CONTENT.PARTS[PART_ID].anions.map(t=>Chem.AN[t])].filter(x=>x.group&&!x.poly&&document.querySelector('#side [data-sym='+x.t+']').style.gridColumn.split(' ')[0]!==String(x.group)).map(x=>x.t)),'reference:',await p.evaluate(()=>[...document.querySelectorAll('#refBody td:first-child')].map(x=>x.textContent).filter(x=>/[⁺⁻]/.test(x)).join(' ')));console.log('part',part,miss?'with mistakes':'clean','| screens',screens,'taps',taps,'| status',await p.evaluate(()=>__d['cmi.core.lesson_status']),'| guided on',[...new Set(guided)].length,'items');
console.log('gradebook',await p.evaluate(()=>[__d['cmi.core.score.raw'],__d['cmi.core.score.min'],__d['cmi.core.score.max']].join(' / ')),'| independent count',Math.round(pts/tot*100)+'% of',tot,'| leaks',leaks);console.log((await p.textContent('#screen .screen-box')).replace(/\s+/g,' ').slice(0,700));await shot(p,`end${miss?'-miss':''}`);
const b2=await held(p);await p.reload();const a2=await held(p);if(b2!==a2)errs.push('FAKE LMS lost data: '+b2+' -> '+a2);console.log('reopen after finish:',await p.textContent('#screen h2'));await p.click('.screen .primary');console.log('bonus:',await p.textContent('#section'),await p.textContent('#counter'));
const raw=+await p.evaluate(()=>__d['cmi.core.score.raw']),want=Math.round(pts/tot*100),local=await p.evaluate(()=>Object.keys(localStorage).length);
if(raw!==want)errs.push('score '+raw+' but counted '+want);if(await p.evaluate(()=>__d['cmi.core.lesson_status'])!=='completed')errs.push('not completed');if(leaks.length)errs.push('charge given away');if(local)errs.push('saved in the browser inside an LMS');
console.log('ERRORS',errs);await b.close();fs.rmSync(dir,{recursive:true,force:true});if(errs.length)process.exit(1);})().catch(e=>{console.error(e);process.exit(1)});
}
