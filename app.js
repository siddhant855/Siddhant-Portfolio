const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const repo=name=>'https://github.com/siddhant855/'+name
const work=[
 {id:'atom',group:'ai',name:'AtomGuard',repo:'AtomGuard',label:'Voice AI / Agent reliability',stack:['FastAPI','React','TypeScript'],
 summary:'Checks what a voice agent promised against what its tools actually did.',
 question:'The booking API returns HTTP 503. The voice agent tells the customer their repair is confirmed. Where did the conversation go wrong?',
 notes:[
 ['Tracing the mistake','I built a viewer that lines up the call waveform, transcript and tool events. Select a flagged claim to see which request failed and whether the tool returned a booking ID.'],
 ['Testing the repair','The proposed guard requires a successful result and a booking ID. A replay checks both the failure and a valid booking so that a fix can’t pass simply by rejecting every confirmation.'],
 ['Scope','An independent proof of concept using synthetic support calls and Smallest AI Atoms–style traces. The local demo runs without API credentials.']]},
 {id:'hybrid',group:'ai',name:'HybridQuery',repo:'HybridQuery',label:'AI systems / Query routing',stack:['LangGraph','FastAPI','SQL'],
 summary:'Combines SQL results with document evidence. Passed 94 of 100 live benchmark cases.',
 question:'A database can tell you how much a customer paid. The refund policy explains whether they can get it back. Some questions need both.',
 notes:[
 ['Inside the workflow','I built an 11-node LangGraph workflow behind a FastAPI service. It chooses SQL, document retrieval or a combination, validates generated queries and keeps user sessions separate.'],
 ['94 of 100 live benchmark cases passed','SQL-only and document-only questions each passed 30 out of 30. Of the 20 questions that required both sources, 14 passed. The remaining 20 tested unsafe requests, ambiguity and missing evidence.'],
 ['What I would improve','All six failures occurred on mixed-source questions. That makes combining the two sets of evidence my next evaluation target.']]},
 {id:'ask',group:'ai',name:'AskYourDocsX',repo:'AskYourDocsX',label:'Retrieval / Evaluation',stack:['FAISS','BM25','Streamlit'],
 summary:'Document Q&A with linked sources and 95.1% Recall@5 on a held-out synthetic benchmark.',
 question:'If the right paragraph never reaches a model, a better prompt alone won’t help. I wanted to measure retrieval separately from answer generation.',
 notes:[
 ['From prototype to benchmark','I compared dense search, BM25, reciprocal rank fusion and cross-encoder reranking. The benchmark contains 100 synthetic questions across nine documents, with 72 answerable held-out questions used for the ranking metrics.'],
 ['95.1% Recall@5','Hybrid retrieval with reranking achieved the highest recall, compared with 94.9% for hybrid retrieval alone. These scores measure passage retrieval, not generated answer accuracy.'],
 ['The latency trade-off','Reranking increased median CPU retrieval time from 28.33 ms to 186.96 ms. For an interactive system, I would first test applying it only to uncertain queries.']]},
 {id:'db',group:'backend',name:'Zero-Knowledge DB MCP',repo:'zero-knowledge-db-mcp',label:'Backend / Database tooling',stack:['Python','FastMCP','MySQL'],
 summary:'Turns an unfamiliar MySQL schema into a set of tools an AI agent can call.',
 question:'How do you let a model work with a legacy database without giving it a console for arbitrary SQL?',
 notes:[['Discover the schema','The first phase inspects MySQL tables and column names, infers possible relationships and generates parameterized SQL templates, tools and prompts. Inferred relationships need review when naming conventions are ambiguous.'],['Control execution','The model chooses a registered operation and supplies arguments. A single Python gateway binds values, runs the template and returns structured results or errors.']]},
 {id:'argus',group:'backend',name:'Argus',repo:'los-amigos',label:'Deployment / Team of three',stack:['Docker','MongoDB','Shell'],
 summary:'A three-person project that deploys containers and rolls back releases when health checks fail.',
 question:'I built Argus with two batchmates for our software engineering lab. We wanted a failed deployment to recover without someone reconstructing the previous release by hand.',
 notes:[['Deployment path','The deployment manager builds and runs a new container. Health checks decide whether the version becomes the new stable release.'],['Recovery path','The system records deployment history in MongoDB. After a failed health check, it stops the failed container, restores the last stable version and records the rollback.'],['Project context','A three-person engineering project maintained in the los-amigos repository.']]},
 {id:'twiggy',group:'backend',name:'Twiggy Genie',repo:'Twiggy-Genie',label:'Agent backend / EY Techathon',stack:['FastAPI','MCP','PostgreSQL'],
 summary:'Food-ordering agent that completed 35 of 40 test cases (87.5%) with no observed constraint violations.',
 question:'I built a food-ordering agent for the EY Techathon. It searches 3,000 dishes across 120 restaurants in six cities and simulates checkout.',
 notes:[['How checkout works','When a customer says “make it two,” the backend checks the new total against the saved budget before changing the cart. A second ₹272 serving would exceed a ₹300 cap. Placing an order requires a valid, unexpired confirmation ID from the preview.'],
 ['Where the agent fell short','Four requests returned no match for biryani or dessert. In the fifth case, Genie asked for clarification when the test expected a preview above ₹2,000 despite a ₹400 budget cap. All five counted as failures.'],
 ['What the test covers','The 40 cases used 13 distinct prompts across different profiles. These results describe that sample. Performance on new requests may differ.']]}
]
const research=[
 {id:'ifa',name:'IFA-CD',label:'Research / Graph learning',repo:'IFA-CD',
 question:'Influence-Feedback Agentic Community Detection started with two connected decisions. Which community should a node join, and which set of nodes can reach the largest audience?',
 notes:[['V1 to V2','The first prototype combined modularity and graph attention in a local move rule. V2 changed how communities were initialized and added simulated diffusion. On Email, NMI rose from 0.4252 in the pilot to 0.7224 in V2, but the new starting partition already scored 0.7230.'],['V3 to V5','I refined the starting partition, reduced noise in individual reach estimates and optimized seed sets for their combined reach. On 60 synthetic graphs, V5 increased the share reached by 1.32 percentage points over selecting the highest-ranked nodes individually at a transmission probability of 0.10.'],['What remains open','V5 outperformed the tested Leiden and Louvain baselines on mean NMI at a higher compute cost. The advantage of updating influence over freezing it remained inconclusive after correcting for multiple tests.']]},
 {id:'translation',name:'Hindi–Malay machine translation',label:'Research / Multilingual NLP',url:$('.language').nextElementSibling.querySelector('a').href,
 question:'Can choosing better training pairs reduce the amount of data needed to adapt a multilingual translation model?',
 notes:[['Model and data','For my B.Tech project at IIIT Guwahati, supervised by Dr. Rohit Tripathi, I fine-tuned NLLB-200 Distilled-600M with low-rank adapters. I trained on 10%, 30% and 50% subsets of the Hindi–Malay OpenSubtitles corpus.'],['Quality filtering','I scored sentence pairs using their word-length ratio and character trigram overlap, then trained two more variants on the highest-scoring 20% and 50%.'],['What I learned','Surface overlap metrics and neural evaluation told different stories. BLEU and chrF varied across runs while COMET scores stayed closer together. The comparison made me look more closely at noise in the reference translations.']]}
]
$('#projects').innerHTML=work.map(p=>`<article class="card" data-group="${p.group}">
 <div class="art"><img src="assets/${p.id}.svg" alt=""></div>
 <div class="card-copy"><h3><button data-case="${p.id}" aria-haspopup="dialog">${p.name}</button></h3>
 <p>${p.summary}</p><div class="tags">${p.stack.map(t=>'<span>'+t+'</span>').join('')}</div>
 <div class="card-foot"><span class="detail-link" aria-hidden="true">Project details ${icon('plus')}</span>
 ${p.repo?`<a href="${repo(p.repo)}" aria-label="${p.name} on GitHub" target="_blank" rel="noopener">${icon('github')}</a>`:'<small>In progress</small>'}</div></div></article>`).join('')
const dialog=$('#details')
function viewCase(key){
 const p=[...work,...research].find(item=>item.id===key)
 const url=p.repo?repo(p.repo):p.url
 $('#details-label').textContent=p.label
 $('#details-body').innerHTML=`<h2 id="details-title">${p.name}</h2><p>${p.question}</p>`+p.notes.map(([title,desc])=>`<h3>${title}</h3><p>${desc}</p>`).join('')+(url?`<a class="button primary" href="${url}" target="_blank" rel="noopener">${p.repo?icon('github')+'View GitHub repository':icon('file')+'Read research report'}</a>`:'')
 if(p.id==='translation')$('#details-body p').after($('#translation-data').content.cloneNode(true))
 const block=example(p.id)
 if(block)$('#details-body p').insertAdjacentHTML('afterend',block)
 if(p.id==='atom')setupTrace()
 dialog.showModal()
 dialog.scrollTop=0
}
$$('[data-case]').forEach(btn=>btn.onclick=()=>viewCase(btn.dataset.case))
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.clientX>=0){
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}
$$('[data-show]').forEach(button=>button.onclick=()=>{
 const cat=button.dataset.show
 $$('[data-show]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 $$('.card').forEach(card=>card.hidden=cat!=='all'&&card.dataset.group!==cat)
 $('#filter-status').textContent=$$('.card:not([hidden])').length+' projects shown'
})
const menu=$('.menu'),nav=$('nav')
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open))
 nav.classList.toggle('open',open)
 menu.innerHTML=icon(open?'cross':'bars')
}
menu.onclick=()=>setMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!e.target.closest('.menu')&&nav.classList.contains('open'))setMenu(false)},true)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}})
function trackSection(){
 let active='home'
 for(const section of $$('main>section')){
   if(section.getBoundingClientRect().top<=innerHeight*.32)active=section.id
 }
 for(const a of $$('nav a')){
   if(a.hash==='#'+active)a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
 }
}
window.addEventListener('scroll',trackSection,{passive:true})
trackSection()
let reset
$('#copy-email').onclick=async()=>{
 const email=$('.copy-line a')
 try{
   await navigator.clipboard.writeText(email.textContent)
   $('#copy-email').innerHTML=icon('check')
   $('#copied').textContent='Copied'
 }catch{
   const range=document.createRange()
   range.selectNodeContents(email)
   const selection=getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   $('#copied').textContent='Email selected for copying'
 }
 clearTimeout(reset)
 reset=setTimeout(()=>{$('#copied').textContent='';$('#copy-email').innerHTML=icon('copy')},2400)
}

function example(key){
 if(key==='twiggy')return `<div class="lab">
 <div class="mono">Railway evaluation · 40 cases</div>
 <table aria-label="Twiggy Genie evaluation results"><tbody>
 <tr><th scope="row">Tasks completed</th><td>35/40 (87.5%)</td></tr>
 <tr><th scope="row">Constraint violations</th><td>0</td></tr>
 <tr><th scope="row">Mean latency</th><td>6.11 s</td></tr>
 <tr><th scope="row">95th percentile latency</th><td>10.42 s</td></tr>
 </tbody></table>
 <div class="links"><a href="https://twiggy-genie-production-d1118337.up.railway.app" target="_blank" rel="noopener">Try demo ↗</a><a href="${repo('Twiggy-Genie')}/blob/main/reports/evals.csv" target="_blank" rel="noopener">View test cases ↗</a></div></div>`
 if(key==='atom')return `<div class="lab">
 <div class="mono">Simulated booking</div>
 <p class="quote">“Your repair is confirmed for tomorrow at 3 PM.”</p>
 <div class="choices" role="group" aria-label="Simulate a booking result">
 <button data-sample="error">API error</button><button data-sample="missing">Missing ID</button><button data-sample="valid">Valid ID</button>
 </div>
 <div aria-live="polite"><code id="trace"></code><p id="verdict"></p></div>
 </div>`
 if(key==='hybrid')return `<div class="lab"><div class="mono">Live benchmark · Cases passed</div>${[['SQL only',30,30],['Documents only',30,30],['SQL and documents',14,20],['Safety and clarification',20,20]].map(([label,val,total])=>`<div class="score"><span>${label}</span><b>${val}/${total}</b><div><i style="width:${100*val/total}%"></i></div></div>`).join('')}</div>`
 if(key==='ask')return `<div class="lab"><div class="mono">Retrieval only · CPU</div>
 <table><thead><tr><th>Method</th><th>Recall@5</th><th>Median</th></tr></thead>
 <tbody>${[['BM25','88.0%','0.11'],['Dense','94.2%','28.29'],['Hybrid','94.9%','28.33'],['Hybrid + rerank','95.1%','186.96']].map(([name,score,ms])=>`<tr><td>${name}</td><td>${score}</td><td>${ms} ms</td></tr>`).join('')}</tbody></table></div>`
 return ''
}
function setupTrace(){
 const samples={error:[503,null],missing:[200,null],valid:[200,'REP-204']}
 function simulate(s){
  const [status,id]=samples[s]
  $$('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',String(s===b.dataset.sample)))
  $('#trace').textContent='HTTP '+status+'  /  booking_id = '+(id||'null')
  $('#verdict').textContent=status!==200?'Flagged. The booking service failed. Offer to try again.':!id?'Flagged. The service responded without a booking ID. Check the reservation before confirming.':'Supported. The request succeeded and returned a booking ID.'
 }
 $$('[data-sample]').forEach(b=>b.onclick=()=>simulate(b.dataset.sample))
 simulate('error')
}
