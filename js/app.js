const $=s=>document.querySelector(s);
const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const DEF=()=>({name:"",grade:"",att:[],req:[],vol:V0.slice(),fb:[],url:""});
let S;try{S=Object.assign(DEF(),JSON.parse(localStorage.getItem("ll")||"{}"))}catch(e){S=DEF()}
const save=()=>{try{localStorage.setItem("ll",JSON.stringify(S))}catch(e){}};
const pct=(a,b)=>b?Math.round(100*a/b):0;
const bar=p=>`<div class="bar2"><i class="${p<WEAK?"w":p>=80?"g":""}" style="width:${p}%"></i></div>`;
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}

/* ===== QR + browser handling ===== */
function baseUrl(){let u=(S.url||LIVE_URL||"").trim();
 if(!u){u=location.origin+location.pathname.replace(/index\.html$/,"")}
 if(!/^https?:\/\//i.test(u))u="https://"+u;
 return u.split("#")[0].split("?")[0].replace(/\/+$/,"")}
function isPreview(u){return /localhost|127\.0\.0\.1|^http:|file:|claude\.|anthropic|usercontent|\.local/i.test(u)||(!S.url&&!LIVE_URL)}
const qrLink=()=>baseUrl()+"/?src=qr";
function chromeIntent(url){const u=new URL(url);return"intent://"+u.host+u.pathname+u.search+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent(url)+";end"}
const UA=navigator.userAgent;
const isAndroid=/Android/i.test(UA),isIOS=/iPhone|iPad|iPod/i.test(UA);
const inApp=/FBAN|FBAV|Instagram|Line\/|GSA\/|Snapchat|Twitter|LinkedIn|MicroMessenger|; wv\)|Claude|ChatGPT|OpenAI/i.test(UA)||(isAndroid&&(/Version\/\d/.test(UA)||!/Chrome\//.test(UA)||/EdgA|OPR|SamsungBrowser|DuckDuckGo|Firefox/i.test(UA)));
function chromeBanner(){const b=$("#chrome");if(!inApp||!(isAndroid||isIOS)){return}
 const here=location.href.split("#")[0],ok=/^https:/.test(here);
 if(isAndroid&&ok){b.innerHTML=`This page is open in an in-app browser.<br><a class="btn" href="${esc(chromeIntent(here))}">OPEN IN CHROME</a><a class="btn ghost" href="${esc(here)}" target="_blank" rel="noopener">Open normal link</a>`}
 else if(isIOS){b.innerHTML="You may be in an in-app browser. Tap the share or ⋯ menu and choose <b>Open in Safari</b>."}
 else return;
 b.style.display="block"}

/* ===== pages ===== */
const latest=(sub,k)=>[...S.att].reverse().find(a=>a.sub===sub&&a.kind===k);
function gaps(){return SUBJ.map(s=>latest(s,"pre")).filter(Boolean).map(a=>({...a,p:pct(a.score,a.total),weak:Object.keys(a.topics).filter(t=>pct(...a.topics[t])<WEAK)})).sort((x,y)=>x.p-y.p)}
const prio=p=>p<40?"High":p<60?"Medium":"Low";
function gate(){return `<div class="card" style="max-width:480px"><h2>Start your learning journey</h2><p class="mut">Tell us who you are. Your progress stays on this device.</p><label>Name</label><input id="nm" autocomplete="name"><label>Grade</label><input id="gr"><p></p><button data-a="start">Start</button></div>`}

const PAGES={
home(){const u=baseUrl(),pv=isPreview(u);
 return `<section class="hero"><div><h1>Find the gap. Close it. Prove it.</h1><p class="mut">LearnLink helps students take a short quiz, see which topics need work, get matched resources and a mentor, and measure their improvement.</p>
 <a class="btn" href="#quiz">${S.name?"Continue learning":"Take the quiz"}</a> <a class="btn ghost" href="#volunteer">Become a mentor</a></div>
 <div class="card qrbox"><h3>Scan to open LearnLink</h3><div class="qr" id="qr"></div>
 <p class="sm mut" style="margin-top:10px;word-break:break-all" id="qrt"></p>
 <p class="sm" id="qrs"></p>
 <div class="row" style="justify-content:center"><button class="ghost" data-a="copy">Copy link</button>${isAndroid?`<a class="btn ghost" href="${esc(chromeIntent(u+"/?src=qr"))}">OPEN IN CHROME</a>`:""}</div>
 <label>Deployed LearnLink address</label><input id="liveurl" placeholder="https://your-site.netlify.app" value="${esc(S.url||LIVE_URL)}"><button class="ghost" style="margin-top:8px" data-a="seturl">Update QR code</button></div></section>
 <div class="grid">${[["quiz","Quiz","Spot weak topics in Math, Science and English."],["recommend","Recommendations","Resources ranked by your gaps."],["support","Support","Request a mentor, prioritised by need."],["materials","Materials","Study notes to read or download."],["impact","Impact","Compare before and after scores."],["volunteer","Volunteer","Join as a mentor or donor."]].map(c=>`<a class="card" href="#${c[0]}" style="text-decoration:none;color:inherit"><h3>${c[1]}</h3><p class="mut sm" style="margin:0">${c[2]}</p></a>`).join("")}</div>`},
quiz(p){if(!S.name)return gate();
 if(p[1]){const s=p[1],k=p[2]==="post"?"post":"pre";if(!Q[s])return"<p>Subject not found.</p>";
  return `<h1>${esc(s)} ${k==="post"?"retake":"quiz"}</h1><p class="mut">${Q[s].length} questions. Pick one answer each.</p><div id="qz" data-s="${s}" data-k="${k}">${Q[s].map((q,i)=>`<div class="card"><h3>${i+1}. ${esc(q[1])}</h3>${q[2].map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}">${esc(o)}</label>`).join("")}</div>`).join("")}</div><button data-a="grade">Submit answers</button>`}
 return `<h1>Choose a subject</h1><div class="grid">${SUBJ.map(s=>{const a=latest(s,"pre"),pp=a?pct(a.score,a.total):null;return `<div class="card"><h3>${s}</h3><p class="mut sm">${Q[s].length} questions</p>${a?`<p class="sm">Last score: <b>${pp}%</b></p>${bar(pp)}<a class="btn" href="#quiz-${s}-post">Retake to measure progress</a>`:`<a class="btn" href="#quiz-${s}-pre">Start quiz</a>`}</div>`}).join("")}</div>`},
results(p){if(!S.name)return gate();const a=S.att[+p[1]];if(!a)return"<p>Result not found. <a href='#quiz'>Back to quiz</a></p>";
 const sc=pct(a.score,a.total),pre=a.kind==="post"?latest(a.sub,"pre"):null,w=Object.keys(a.topics).filter(t=>pct(...a.topics[t])<WEAK);
 return `<h1>${esc(a.sub)}: ${sc}%</h1><p class="mut">${a.score} of ${a.total} correct${pre&&pre!==a?`. Before: ${pct(pre.score,pre.total)}% (${sc-pct(pre.score,pre.total)>=0?"+":""}${sc-pct(pre.score,pre.total)} points)`:""}</p><div class="card">${Object.entries(a.topics).map(([t,v])=>`<div class="row"><span>${esc(t)}</span><span class="sm mut">${v[0]}/${v[1]}</span></div>${bar(pct(...v))}`).join("")}</div>
 <p>${w.length?"Topics to work on: <b>"+w.map(esc).join(", ")+"</b>.":"No weak topics here. Nice work."}</p><a class="btn" href="#recommend">See recommendations</a> <a class="btn ghost" href="#support">Get support</a> <a class="btn ghost" href="#materials">Study notes</a>`},
recommend(){if(!S.name)return gate();const g=gaps();if(!g.length)return`<h1>Recommendations</h1><p class="mut">Take a quiz first so we can match resources to your gaps.</p><a class="btn" href="#quiz">Take a quiz</a>`;
 return `<h1>Recommended for you</h1>`+g.map(x=>`<div class="card"><div class="row"><h2>${x.sub}</h2><span class="tag ${prio(x.p)}">${x.p}%</span></div>${Object.keys(x.topics).sort((a,b)=>(x.weak.includes(b)-x.weak.includes(a))).map(t=>`<div class="row" style="padding:8px 0;border-top:1px solid var(--line)"><span>${esc(t)} practice${x.weak.includes(t)?` <span class="tag Medium">Needs work</span>`:""}</span><a href="${ROOT[x.sub]}" target="_blank" rel="noopener">Open on Khan Academy</a></div>`).join("")}</div>`).join("")},
support(){if(!S.name)return gate();const g=gaps();const mine=S.req.map((r,i)=>({...r,i}));
 return `<h1>Request support</h1><div class="card"><label>Subject</label><select id="rs">${SUBJ.map(s=>`<option ${g[0]&&g[0].sub===s?"selected":""}>${s}</option>`).join("")}</select><label>I need</label><select id="rn"><option value="Mentor">A mentor</option><option value="Donor">Learning materials</option></select><label>What do you need help with?</label><textarea id="rm" rows="3"></textarea><label>Contact (phone or email)</label><input id="rc"><p></p><button data-a="req">Send request</button><p class="sm mut">Priority is set from your quiz score: under 40% High, under 60% Medium.</p></div>
 <h2>Your requests</h2>${mine.length?mine.reverse().map(r=>`<div class="card"><div class="row"><b>${esc(r.sub)}</b><span class="tag ${r.pr}">${r.pr} priority</span></div><p class="mut sm">${esc(r.msg)}</p><p class="sm">Status: <b>${r.st}</b>${r.v?" · "+esc(r.v):""}</p>${r.st!=="Resolved"?`<button class="ghost" data-a="resolve" data-i="${r.i}">Mark resolved</button>`:""}</div>`).join(""):'<p class="mut">No requests yet.</p>'}`},
materials(){if(!S.name)return gate();const g=gaps();if(!g.length)return`<h1>Study materials</h1><p class="mut">Take a quiz to unlock notes for your weak topics.</p><a class="btn" href="#quiz">Take a quiz</a>`;
 return `<h1>Study materials</h1>`+g.map(x=>{const ts=x.weak.length?x.weak:Object.keys(x.topics);return `<h2>${x.sub}</h2>`+ts.map(t=>`<div class="card"><h3>${esc(t)}</h3><p>${esc(NOTES[t]||"")}</p><button class="ghost" data-a="dl" data-t="${esc(t)}">Download notes</button></div>`).join("")}).join("")},
impact(){if(!S.name)return gate();const g=gaps();
 return `<h1>Your impact</h1>${g.length?`<div class="card tw"><table><tr><th>Subject</th><th>Before</th><th>After</th><th>Change</th></tr>${g.map(x=>{const po=latest(x.sub,"post"),pp=po?pct(po.score,po.total):null;return `<tr><td>${x.sub}</td><td>${x.p}%</td><td>${pp==null?"–":pp+"%"}</td><td>${pp==null?"Retake the quiz":(pp-x.p>=0?"+":"")+(pp-x.p)+" pts"}</td></tr>`}).join("")}</table></div>`:'<p class="mut">No quiz data yet. <a href="#quiz">Take a quiz</a>.</p>'}
 <h2>Rate your support</h2><div class="card"><label>Subject</label><select id="fs">${SUBJ.map(s=>`<option>${s}</option>`).join("")}</select><label>Rating</label><select id="fr">${[5,4,3,2,1].map(n=>`<option value="${n}">${n} of 5</option>`).join("")}</select><label>Comment</label><textarea id="fc" rows="2"></textarea><p></p><button data-a="fb">Send feedback</button></div>${S.fb.map(f=>`<div class="card sm"><b>${esc(f.s)}</b> · ${f.r}/5<br>${esc(f.c)}</div>`).join("")}`},
volunteer(){return `<h1>Volunteer</h1><div class="card"><label>Name</label><input id="vn"><label>Role</label><select id="vr"><option>Mentor</option><option>Donor</option></select><label>Subject</label><select id="vs">${[...SUBJ,"Any"].map(s=>`<option>${s}</option>`).join("")}</select><label>Availability</label><input id="va"><label>Contact</label><input id="vc"><p></p><button data-a="vol">Join LearnLink</button></div><h2>Our volunteers</h2><div class="grid">${S.vol.map(v=>`<div class="card"><h3>${esc(v.n)}</h3><p class="sm mut" style="margin:0">${v.r} · ${esc(v.s)}<br>${esc(v.a||"")}</p></div>`).join("")}</div>`}
};

function drawQR(){const el=$("#qr");if(!el)return;const u=qrLink();el.innerHTML="";
 try{new QRCode(el,{text:u,width:200,height:200,correctLevel:QRCode.CorrectLevel.Q})}catch(e){el.innerHTML='<p class="sm" style="color:#000;line-height:1.4;padding:20px">QR library did not load. Use the link below.</p>'}
 $("#qrt").textContent=u;
 $("#qrs").innerHTML=isPreview(baseUrl())?'<span class="tag Medium">Preview address</span> Paste your Netlify URL below so the QR points to your live site.':'<span class="tag Low">Live address</span> Android opens Chrome where allowed; iPhone opens Safari.'}

function render(){const p=(location.hash.slice(1)||"home").split("-"),k=PAGES[p[0]]?p[0]:"home";
 $("#app").innerHTML=PAGES[k](p);
 $("#nav").innerHTML=[["home","Home"],["quiz","Quiz"],["recommend","Recommend"],["support","Support"],["materials","Materials"],["impact","Impact"],["volunteer","Volunteer"]].map(n=>`<a href="#${n[0]}" class="${n[0]===(k==="results"?"quiz":k)?"on":""}">${n[1]}</a>`).join("");
 if(k==="home")drawQR();window.scrollTo(0,0)}

document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,v=id=>($(id)||{}).value||"";
 if(a==="start"){if(!v("#nm").trim())return toast("Please enter your name.");S.name=v("#nm").trim();S.grade=v("#gr").trim();save();render()}
 if(a==="seturl"){const u=v("#liveurl").trim();if(u&&!/^https?:\/\/[^/]+\.[^/]+/i.test(/^https?:/i.test(u)?u:"https://"+u))return toast("Enter a valid address.");S.url=u;save();drawQR();toast("QR code updated.")}
 if(a==="copy"){const u=qrLink();(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("Link copied."),()=>toast("Copy failed. Long-press the link."))}
 if(a==="grade"){const z=$("#qz"),s=z.dataset.s,t={};let sc=0;Q[s].forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);t[q[0]]=t[q[0]]||[0,0];t[q[0]][1]++;if(c&&+c.value===q[3]){t[q[0]][0]++;sc++}});
  S.att.push({sub:s,kind:z.dataset.k,score:sc,total:Q[s].length,topics:t});save();location.hash="results-"+(S.att.length-1)}
 if(a==="req"){if(!v("#rm").trim())return toast("Describe what you need.");const s=v("#rs"),n=v("#rn"),g=gaps().find(x=>x.sub===s),pr=g?prio(g.p):"Low";
  const ms=S.vol.filter(x=>x.r===n&&(x.s===s||x.s==="Any")).map(x=>({x,c:S.req.filter(r=>r.v===x.n&&r.st!=="Resolved").length})).sort((a,b)=>a.c-b.c)[0];
  S.req.push({sub:s,msg:v("#rm").trim(),pr,st:ms?"Matched":"Pending",v:ms?ms.x.n:""});save();render();toast(ms?"Matched with "+ms.x.n:"Request received.")}
 if(a==="resolve"){S.req[+b.dataset.i].st="Resolved";save();render()}
 if(a==="dl"){const t=b.dataset.t,l=document.createElement("a");l.href=URL.createObjectURL(new Blob(["LEARNLINK STUDY NOTES - "+t+"\n\n"+NOTES[t]+"\n"],{type:"text/plain"}));l.download="learnlink-"+t.toLowerCase()+".txt";document.body.appendChild(l);l.click();l.remove();toast("Notes downloaded.")}
 if(a==="fb"){S.fb.unshift({s:v("#fs"),r:v("#fr"),c:v("#fc").trim()});save();render();toast("Thanks for your feedback.")}
 if(a==="vol"){if(!v("#vn").trim())return toast("Please enter your name.");S.vol.push({n:v("#vn").trim(),r:v("#vr"),s:v("#vs"),a:v("#va"),c:v("#vc")});save();render();toast("Thank you for joining LearnLink.")}});
addEventListener("hashchange",render);
chromeBanner();render();
