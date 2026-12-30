"use strict";
const projects=[
 {id:"opspilot",title:"OpsPilot",category:"Software engineering · AI automation",tags:["software","ai"],visual:"workflow",label:"Workflow orchestration",year:"2026",stack:["Go","Python","FastAPI","React","PostgreSQL","Redis","Docker"],description:"Intelligent workflow automation with concurrent DAG execution, AI-assisted ticket classification, and human-in-the-loop approvals.",detail:"A full-stack automation platform designed to handle complex workflows reliably, combining a concurrent execution engine with a service layer for intelligent ticket handling.",points:["Implemented concurrent directed acyclic graph execution and background workers.","Built role-based access control, multi-tenant isolation, and approval workflows.","Added vector-based knowledge retrieval and optimized database queries."],metric:"56% reduction in p99 latency · 35,616 requests · zero observed errors during controlled local load testing.",link:"https://github.com/ParikshithGajula/Ops_Pilot"},
 {id:"ailog",title:"AI Log Platform",category:"AI · Observability",tags:["software","ai"],visual:"log",label:"Telemetry & anomaly detection",year:"2026",stack:["Python","FastAPI","Celery","Redis","MongoDB","React","Docker"],description:"End-to-end log analysis and observability platform with asynchronous ingestion, anomaly detection, and AI-assisted root-cause analysis.",detail:"A system that helps developers make sense of operational logs by combining structured ingestion, statistical analysis, and language-model assistance.",points:["Asynchronous log ingestion and parsing with background task processing.","Indexed database storage for querying historical events.","Real-time AI response streaming using Server-Sent Events."],metric:"Top 7 · TEXPO 2026 Software Track at SRM University-AP.",link:"https://github.com/ParikshithGajula/Ai_log_platform"},
 {id:"varuna",title:"Varuna",category:"Agentic AI · Geospatial intelligence",tags:["software","ai"],visual:"marine",label:"Marine intelligence network",year:"2026",stack:["TypeScript","Node.js","LangGraph","Hono","Ollama","React"],description:"A collaborative six-agent marine intelligence platform integrating advisories, weather forecasts, and geospatial information.",detail:"Built as a team project for a marine intelligence problem, Varuna coordinates specialist agents to process data and generate useful decision-support outputs.",points:["Integrated marine and weather information from INCOIS and IMD advisories.","Implemented data validation, freshness checks, and rule-based risk assessment.","Contributed to shared LangGraph workflows, frontend work, and incremental Git contributions."],link:"https://github.com/shanmukha-3283/Varuna"},
 {id:"aqpath",title:"AQPathFormer",category:"Research · Quantum machine learning",tags:["ai","quantum"],visual:"vision",label:"Adaptive attention & image patches",year:"2026",stack:["Python","Vision Transformers","Quantum Computing","Histopathology"],description:"An adaptive quantum vision transformer research project for multi-cancer histopathology, explored through baselines and ablation experiments.",detail:"A campus research internship project investigating how adaptive visual patches and quantum-inspired attention approaches can be studied in histopathology classification.",points:["Built a dataset abstraction and preprocessing workflow for LC25000 histopathology data.","Compared baselines including ResNet50, ViT, Swin, ConvNeXt, and EfficientNet.","Explored fixed versus adaptive patches, attention variants, multi-scale approaches, and cross-cancer evaluation."],metric:"Campus research internship · June–August 2026."},
 {id:"torrent",title:"Torrent Master",category:"Software engineering · Android",tags:["software"],visual:"stream",label:"Progressive stream architecture",year:"2026",stack:["Java","Android SDK","libtorrent4j","LibVLC","Room","SQLite"],description:"A peer-to-peer media streaming Android application enabling progressive playback without waiting for full file downloads.",detail:"An Android media application focused on progressive delivery of video data and responsive playback.",points:["Implemented a multithreaded local HTTP server supporting byte-range requests.","Used torrent piece prioritization and concurrent connection management.","Integrated persistent downloads and playback history; validated progressive streaming of MP4, MKV, and AVI through emulator testing."]},
 {id:"quantix",title:"Quantix Systems",category:"Quantum · Optimization",tags:["quantum","software","ai"],visual:"optimize",label:"Optimization & routing",year:"2026",stack:["Python","Qiskit","D-Wave","FastAPI","LangGraph","NetworkX"],description:"A project exploring hybrid classical and quantum optimization approaches, with a focus on decision-making in logistics and supply chains.",detail:"Built to explore optimization problems through classical methods, quantum algorithms, and agent-driven orchestration.",points:["Experimented with classical and quantum optimization solvers.","Explored portfolio optimization before pivoting toward logistics and supply-chain use cases.","Worked with Python optimization tooling, Qiskit, D-Wave, and a FastAPI service layer."],metric:"QC² Quantum Computing Conclave · selected among Top 50 teams."},
 {id:"llmsafety",title:"LLM Safety Evaluation Pipeline",category:"AI · Evaluation",tags:["ai"],visual:"eval",label:"Evaluation pipeline",year:"2026",stack:["Python","LLM evaluation"],description:"A project focused on evaluating language-model safety behavior through repeatable assessment workflows.",detail:"An exploration of structured evaluation for large language models, focused on assessing their outputs and behavior.",points:["Designed a repeatable evaluation pipeline for language-model behavior.","Explored safety-focused testing and analysis."],link:"https://github.com/ParikshithGajula/LLM_safety"},
 {id:"groundwater",title:"Groundwater Level Prediction",category:"Machine learning · Forecasting",tags:["ai"],visual:"water",label:"Forecasting & model comparison",year:"2026",stack:["Python","Pandas","scikit-learn","Random Forest","HistGradientBoosting"],description:"A machine learning project forecasting groundwater levels using regional historical observations and benchmark models.",detail:"A semester machine-learning project using groundwater data from Andhra Pradesh and Telangana from 2021 to 2025.",points:["Prepared and investigated historical groundwater observations.","Compared a persistence baseline with Random Forest and HistGradientBoosting models.","Focused on interpretable model evaluation for forecasting groundwater levels."]}
];
const grid=document.getElementById("projects-grid"),dialog=document.getElementById("project-dialog"),modalContent=document.getElementById("dialog-content");
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const otherGrid=document.getElementById("other-projects");
const featuredIds=["opspilot","ailog","varuna","aqpath"];
const projectHighlights={
 opspilot:"56% lower p99 latency in controlled local load testing",
 ailog:"Top 7 · TEXPO 2026 Software Track",
 varuna:"6 specialist agents working together",
 aqpath:"Campus research internship · 2026"
};
function renderProjects(){
 grid.innerHTML=featuredIds.map(id=>projects.find(p=>p.id===id)).map(p=>`<article class="project-card" data-art="${p.visual}"><div class="project-visual"><canvas aria-hidden="true" data-visual="${p.visual}"></canvas><div class="visual-meta"><span>${esc(p.label)}</span><span>${p.year}</span></div></div><div class="project-info"><p class="project-category">${esc(p.category)}</p><h3 class="project-title">${esc(p.title)}</h3><p class="project-description">${esc(p.description)}</p><p class="project-highlight">${esc(projectHighlights[p.id])}</p><div class="chip-row">${p.stack.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div><div class="project-actions"><button data-project="${p.id}" aria-label="Read about ${esc(p.title)}">View project</button>${p.link?`<a href="${p.link}" target="_blank" rel="noopener">GitHub</a>`:""}</div></div></article>`).join("");
 otherGrid.innerHTML=projects.filter(p=>!featuredIds.includes(p.id)).map(p=>`<article class="other-card"><div class="other-card-main"><p class="project-category">${esc(p.category)}</p><h4>${esc(p.title)}</h4><p class="other-description">${esc(p.description)}</p><div class="other-tech">${p.stack.map(esc).join(" · ")}</div></div><div class="other-actions"><button data-project="${p.id}" aria-label="Read about ${esc(p.title)}">Details</button>${p.link?`<a href="${p.link}" target="_blank" rel="noopener">GitHub</a>`:""}</div></article>`).join("");
 grid.querySelectorAll("canvas").forEach(drawProject);
}
function showProject(id){
 const p=projects.find(p=>p.id===id);if(!p)return;
 modalContent.innerHTML=`<p class="project-category">${esc(p.category)}</p><h2 id="dialog-title">${esc(p.title)}</h2><p>${esc(p.detail)}</p>${p.metric?`<div class="metric">${esc(p.metric)}</div>`:""}<h3>What I worked on</h3><ul>${p.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3>Technologies</h3><div class="chip-row">${p.stack.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>${p.link?`<a class="button primary" target="_blank" rel="noopener" href="${p.link}">View on GitHub</a>`:""}`;
 if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");
}
[grid,otherGrid].forEach(container=>container.addEventListener("click",e=>{const b=e.target.closest("button[data-project]");if(b)showProject(b.dataset.project)}));
document.querySelector(".close-dialog").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const menu=document.querySelector(".menu-btn"),nav=document.getElementById("navlinks");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
document.getElementById("copy-email").addEventListener("click",async()=>{const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText("parikshithgajula@gmail.com");status.textContent="Email copied."}catch{status.textContent="Copy unavailable. Select the email address above."}});
const navlinks=[...nav.querySelectorAll('a[href^="#"]')];
if("IntersectionObserver" in window){const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)navlinks.forEach(a=>a.classList.toggle("active",a.hash==="#"+entry.target.id))}},{rootMargin:"-22% 0px -56% 0px"});document.querySelectorAll("main section[id]").forEach(s=>sectionObserver.observe(s))}
function seeded(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function canvasSize(c){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=Math.max(1,Math.round(r.width*d));c.height=Math.max(1,Math.round(r.height*d));const ctx=c.getContext("2d");ctx.setTransform(d,0,0,d,0,0);return {ctx,w:r.width,h:r.height};}
function drawProject(c){
 const {ctx:g,w,h}=canvasSize(c);if(w<5||h<5)return;
 const type=c.dataset.visual,r=seeded(71),palette={
  workflow:["#100d22","#352865","#a69bff","#e1d6ff"],
  log:["#0a1625","#173c77","#56baff","#c1ebff"],
  marine:["#071a26","#174b60","#62dbde","#b6f5e9"],
  vision:["#1c1129","#552853","#dc91ed","#f7d5fa"]
 }[type]||["#100d22","#352865","#a69bff","#e1d6ff"];
 const [dark,mid,accent,light]=palette;
 const bg=g.createRadialGradient(w*.56,h*.41,8,w*.5,h*.47,w*.68);bg.addColorStop(0,mid);bg.addColorStop(.55,dark);bg.addColorStop(1,"#0b0b13");g.fillStyle=bg;g.fillRect(0,0,w,h);
 g.save();g.translate(w/2,(h-12)/2);let scale=Math.min(w/570,h/390);g.scale(scale,scale);
 function stroke(points,color,width=1.1,dashes=[]){g.beginPath();g.setLineDash(dashes);g.strokeStyle=color;g.lineWidth=width;points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])}
 function dot(x,y,radius,fill,alpha=1){g.globalAlpha=alpha;g.fillStyle=fill;g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fill();g.globalAlpha=1}
 function glow(x,y,rad,fill){let gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,fill+"6d");gr.addColorStop(1,fill+"00");g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
 function ellipse(x,y,rx,ry,tilt,color,width=1){g.beginPath();g.ellipse(x,y,rx,ry,tilt,0,Math.PI*2);g.strokeStyle=color;g.lineWidth=width;g.stroke();}
 const dust=type==="vision"?160:260;for(let i=0;i<dust;i++){let x=(r()-.5)*560,y=(r()-.5)*355;dot(x,y,.35+r()*.6,accent,.07+r()*.25)}
 if(type==="workflow"){
  const nodes=[[-205,5],[-103,-86],[-103,75],[16,-36],[111,-101],[111,58],[221,-4]];
  const edges=[[0,1],[0,2],[1,3],[2,3],[1,4],[3,4],[3,5],[2,5],[4,6],[5,6]];
  edges.forEach(([a,b],i)=>{let A=nodes[a],B=nodes[b];g.beginPath();g.moveTo(A[0],A[1]);g.bezierCurveTo(A[0]+42,A[1]-15,B[0]-42,B[1]+15,B[0],B[1]);g.strokeStyle=i%3===1?accent+"bd":accent+"50";g.lineWidth=i%3===1?2:1.2;g.stroke()});
  nodes.forEach(([x,y],i)=>{
   let rad=i===3?48:32;glow(x,y,rad*1.8,accent);ellipse(x,y,rad,rad,0,accent+"35");ellipse(x,y,rad+12,rad+12,0,accent+"18");
   let grad=g.createRadialGradient(x-6,y-8,0,x,y,rad);grad.addColorStop(0,light);grad.addColorStop(.22,accent);grad.addColorStop(.65,mid);grad.addColorStop(1,dark);g.fillStyle=grad;g.beginPath();g.arc(x,y,rad*.48,0,Math.PI*2);g.fill();dot(x-4,y-5,3,light,.85);
   for(let k=0;k<36;k++){let t=k/36*Math.PI*2;dot(x+Math.cos(t)*rad,y+Math.sin(t)*rad,1.0,light,.35+(k%4)*.14)}
  });
  for(let k=0;k<3;k++)ellipse(4,-6,232+k*9,113+k*10,-.13,accent+"0c");
 }else if(type==="log"){
  for(let layer=0;layer<15;layer++){
   const pts=[];for(let i=0;i<=145;i++){let x=-260+i*3.6,t=i/145;let spike=Math.exp(-Math.pow((t-.47)*18,2))*112+Math.exp(-Math.pow((t-.74)*27,2))*62;let y=45+layer*5-(Math.sin(t*18+layer*.19)*16+Math.sin(t*38-layer*.21)*7+spike)*(.4+layer*.043);pts.push([x,y]);}
   stroke(pts,accent+(layer===14?"d9":(Math.round(12+layer*5).toString(16).padStart(2,"0"))),layer===14?2.5:.85);
  }
  for(let i=0;i<300;i++){let x=(r()-.5)*500,t=(x+260)/520;let spike=Math.exp(-Math.pow((t-.47)*18,2))*112+Math.exp(-Math.pow((t-.74)*27,2))*62;let y=100-(Math.sin(t*18+2.6)*16+Math.sin(t*38-2.7)*7+spike)*1.03+(r()-.5)*24;dot(x,y,.8+r()*1.4,accent,.25+r()*.6)}
  [-15,126].forEach((x,i)=>{let y=i?44:-16;glow(x,y,65,accent);ellipse(x,y,19,19,0,light+"75");dot(x,y,4,light);});
 }else if(type==="marine"){
  const globeX=12, globeY=-6, R=133;glow(globeX,globeY,R*1.4,accent);
  for(let lat=-78;lat<=78;lat+=4){let la=lat*Math.PI/180;for(let lon=0;lon<360;lon+=4){let lo=lon*Math.PI/180,px=Math.cos(la)*Math.sin(lo),py=Math.sin(la),pz=Math.cos(la)*Math.cos(lo);if(pz<-.04)continue;let shore=Math.sin(lo*3.7+la*5.1)+Math.cos(lo*7.2-la*2)+Math.sin(la*9+lo*2.2);let land=shore>.38;let x=globeX+px*R,y=globeY+py*R;dot(x,y,land?1.55:.58,land?light:accent,(land?.35:.08)+Math.max(0,pz)*(land?.48:.15));}}
  ellipse(globeX,globeY,R,R,0,accent+"82",1.2);
  for(let i=1;i<4;i++)ellipse(globeX,globeY,R+i*16,R*.57+i*8,-.42,accent+(i===1?"88":"25"),i===1?1.4:.75);
  let way=[[-113,52],[-65,-20],[16,-57],[103,-24],[133,35]];stroke(way,light,1.6,[3,6]);way.forEach(([x,y])=>{glow(x,y,24,accent);ellipse(x,y,10,10,0,accent+"aa");dot(x,y,3.8,light)});
  for(let i=0;i<5;i++){let pts=[];for(let j=0;j<100;j++){let x=-277+j*5.54;pts.push([x,125+i*10+Math.sin(x*.018+i*.68)*15])}stroke(pts,accent+"15",.8)}
 }else if(type==="vision"){
  const iso=(x,y,z)=>[x*.90-y*.57, x*.34+y*.65-z];
  for(let layer=0;layer<5;layer++){
   let yoff=35-layer*19;for(let i=0;i<11;i++)for(let j=0;j<11;j++){
    let x=(i-5)*15,y=(j-5)*15,[px,py]=iso(x,y,layer*5);px-=93;py+=yoff;
    let v=Math.sin(i*.68+layer)+Math.cos(j*.8-layer*.3)+r()*.65,opacity=.18+(v+2.1)*.12;
    let s=11;g.beginPath();g.moveTo(px,py-5);g.lineTo(px+s,py);g.lineTo(px,py+5);g.lineTo(px-s,py);g.closePath();g.fillStyle=v>1.1?light:accent;g.globalAlpha=Math.min(.85,Math.max(.08,opacity));g.fill();g.globalAlpha=1;
   }
  }
  const pts=[];for(let i=0;i<15;i++){let a=i/15*Math.PI*2;pts.push([99+Math.cos(a)*75,Math.sin(a)*79])}
  pts.forEach((A,i)=>{for(let j=i+1;j<pts.length;j++)if((i*3+j)%4===0)stroke([A,pts[j]],accent+"38",.9)});
  [[-62,-69],[0,-19],[-55,69]].forEach((A,i)=>stroke([A,[22,i*52-49],pts[i*5]],light+"78",1.3));
  pts.forEach(([x,y],i)=>{glow(x,y,18,accent);dot(x,y,i%5===0?4:2.6,i%5===0?light:accent,.9)});
  ellipse(99,0,102,105,0,accent+"44",1);ellipse(99,0,121,122,0,accent+"1e",1);
 }
 g.restore();
}
const orbit=document.getElementById("orbit");let scene=canvasSize(orbit),rotY=.4,rotX=-.2,pointer=null,mode=0,blend=0,frame=0,animate=!matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand=seeded(2026),TAU=Math.PI*2,points=[];
for(let i=0;i<2450;i++){
 const t=rand()*TAU,v=rand()*TAU,ix=(i%70)/69,iy=Math.floor(i/70)/34;
 const rr=.69+.25*Math.cos(3*t),tube=.135*Math.cos(v),vertical=.135*Math.sin(v);
 points.push({x:(rr+tube)*Math.cos(2*t),y:.45*Math.sin(3*t)+vertical,z:(rr+tube)*Math.sin(2*t),wx:(ix-.5)*2.35,wy:(iy-.5)*1.62,wz:Math.sin(ix*TAU*2+iy*3)*.32,alpha:.43+rand()*.56,size:.6+rand()*1.15});
}
function project(x,y,z,t){const cy=Math.cos(rotY+t),sy=Math.sin(rotY+t),cx=Math.cos(rotX),sx=Math.sin(rotX);const x1=x*cy-z*sy,z1=x*sy+z*cy,y1=y*cx-z1*sx,z2=y*sx+z1*cx;const perspective=2.9/(3.3-z2),s=Math.min(scene.w*.46,scene.h*.44);return [scene.w/2+x1*s*perspective,scene.h/2+y1*s*perspective,z2,perspective]}
function drawOrbit(t){
 const {ctx:g,w,h}=scene;if(!w||!h)return;g.clearRect(0,0,w,h);
 if(animate)blend+=(mode-blend)*.055;else blend=mode;
 let clock=animate?t*.0001:0;
 const orbitColors=["#8b77cf","#b2a0ff","#9c9bd6"];
 for(let j=0;j<3;j++){
 g.beginPath();for(let i=0;i<=120;i++){let a=i/120*TAU,rad=1.22+j*.065,tilt=j*.95+.3;let p=project(rad*Math.cos(a),rad*Math.sin(a)*Math.cos(tilt),rad*Math.sin(a)*Math.sin(tilt),clock);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.strokeStyle=orbitColors[j]+Math.round((1-blend)*54+8).toString(16).padStart(2,"0");g.lineWidth=.8;g.stroke();}
 let rendered=points.map(p=>{let x=p.x+(p.wx-p.x)*blend,y=p.y+(p.wy-p.y)*blend,z=p.z+(p.wz-p.z)*blend;if(blend>.02)z+=Math.sin((p.wx*5)+(animate?t*.001:0))*blend*.06;return {q:project(x,y,z,clock),p}}).sort((a,b)=>a.q[2]-b.q[2]);
 for(const {q,p} of rendered){const alpha=p.alpha*(.48+.52*(q[2]+1.5)/3);g.beginPath();g.arc(q[0],q[1],p.size*q[3],0,TAU);g.fillStyle=`rgba(${q[2]>.35?"226,213,255":"148,131,235"},${Math.max(.10,alpha)})`;g.fill()}
 const core=project(0,0,0,clock);g.beginPath();g.arc(core[0],core[1],3.5,0,TAU);g.fillStyle="#eee5ff";g.shadowBlur=14;g.shadowColor="#c5b7ff";g.fill();g.shadowBlur=0;g.strokeStyle="#c5b7ff33";g.beginPath();g.arc(core[0],core[1],12,0,TAU);g.stroke();
 if(animate)frame=requestAnimationFrame(drawOrbit);
}
orbit.addEventListener("pointerdown",e=>{pointer={x:e.clientX,y:e.clientY};orbit.setPointerCapture(e.pointerId);});
orbit.addEventListener("pointermove",e=>{if(!pointer)return;rotY+=(e.clientX-pointer.x)*.009;rotX+=(e.clientY-pointer.y)*.009;pointer={x:e.clientX,y:e.clientY};if(!animate)drawOrbit(0)});
orbit.addEventListener("pointerup",()=>pointer=null);orbit.addEventListener("pointercancel",()=>pointer=null);
document.querySelectorAll(".mode").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode==="wave"?1:0;document.getElementById("art-mode").textContent=mode?"Wave interference":"Orbital network";document.querySelectorAll(".mode").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});if(!animate)drawOrbit(0)}));
let resizeId;window.addEventListener("resize",()=>{clearTimeout(resizeId);resizeId=setTimeout(()=>{scene=canvasSize(orbit);if(!animate)drawOrbit(0);grid.querySelectorAll("canvas").forEach(drawProject)},100)});
renderProjects();drawOrbit(0);

// Enter once when a section comes into view, with an accessible no-motion fallback.
function initScrollEntrances(){
 if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const selectors=[
  ".facts > div",".section-top",".project-visual",".project-info",
  ".other-heading",".other-card",".about-intro",".skills-block",
  ".timeline-item",".recognition",".contact-grid > div"
 ];
 const nodes=[...document.querySelectorAll(selectors.join(","))];
 const reveal=(el,animate=true)=>{
  el.classList.remove("reveal-pending");
  if(animate)el.classList.add("reveal-entered");
  else el.classList.remove("reveal-entered");
 };
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting){
    reveal(entry.target);
    observer.unobserve(entry.target);
   }else if(entry.boundingClientRect.bottom<=0){
    reveal(entry.target,false);
    observer.unobserve(entry.target);
   }
  }
 },{threshold:0.08,rootMargin:"0px 0px -16px 0px"});
 for(const el of nodes){
  el.classList.add("scroll-reveal");
  // Already-visible content should never disappear on initial page load.
  if(el.getBoundingClientRect().top>=innerHeight-16){
   el.classList.add("reveal-pending");
   observer.observe(el);
  }
 }
 document.addEventListener("focusin",event=>{
  const el=event.target.closest(".scroll-reveal");
  if(!el)return;
  reveal(el,false);
  observer.unobserve(el);
 });
}
initScrollEntrances();
