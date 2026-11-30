const EX=["Abu main hospital mein hoon, accident ho gaya. Phone kharab hai call nahi kar sakta. 50000 foran bhej dein, kisi ko na batayein.",
"Mubarak ho! Aap ka inaam nikla hai BISP lucky draw mein. Rs 5000 processing fee abhi Easypaisa kren, kisi ko na batayein.",
"HBL officer: aap ka account 24 hours mein block ho jayega. Apna OTP aur CNIC foran bata dein. Link: bit.ly/hbl-verify",
"Ghar bethe videos like karen, Rs 5,000 daily kamayein! Task complete karne ke liye WhatsApp par message me karein."];
const $=s=>document.querySelector(s);let L="en";
const T={en:{sub:"Paste a message. Get red flags, a risk level and what to do next, with the legal angle under PECA 2016.",lvl:"Risk level",flags:"Red flags found",type:"Likely type",next:"What to do next",legal:"Legal angle",none:"No red flags matched. No flags does not mean safe: if money, codes or personal details are involved, verify through the official number.",txt:"Analysed text (normalised)",draft:"Draft my complaint",copy:"Copy"},
ur:{sub:"Message paste karein. Red flags, risk level aur agla qadam, PECA 2016 ke hawale se, mil jayega.",lvl:"Khatray ki satah",flags:"Milne wale red flags",type:"Mumkina qism",next:"Ab kya karein",legal:"Qanooni pehlu",none:"Koi red flag nahi mila. Iska matlab mehfooz hona nahi: paisay, code ya zaati maloomat ka maamla ho to official number se tasdeeq karein.",txt:"Tajzia shuda text (normalised)",draft:"Meri shikayat likhein",copy:"Copy karein"}};
const LV={en:{high:"HIGH",medium:"MEDIUM",low:"LOW"},ur:{high:"ZYADA",medium:"DARMIYANA",low:"KAM"}};
const ADV={en:["Do not reply, click or pay. Block the sender.","Never share an OTP, PIN or CNIC. Call your bank on the number printed on your card.","Report it: FIA cybercrime wing (NCCIA), portal/helpline to be verified, and the platform or SIM operator.","Keep screenshots before deleting anything."],
ur:["Jawab, click ya payment na karein. Sender ko block karein.","OTP, PIN ya CNIC kisi ko na batayein. Bank ko card par likhe number par call karein.","Report karein: FIA cybercrime wing (NCCIA), portal/helpline tasdeeq kar lein, aur platform ya SIM company ko.","Delete karne se pehle screenshots mehfooz karein."]};
function norm(s){return s.toLowerCase().replace(/(.)\1{2,}/g,"$1").replace(/[^a-z0-9\s.\/:,@\-]/g," ").replace(/\s+/g," ").trim()}
function esc(s){return s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}
function analyse(raw){const t=norm(raw),hits=[],found={};
 for(const r of RULES){const re=new RegExp(r.re,"gi");let m;while((m=re.exec(t))){if(!m[0])break;hits.push([m.index,m.index+m[0].length,r.id]);found[r.id]=1}}
 let score=0;const why=[];for(const r of RULES)if(found[r.id]){score+=r.w;why.push(r)}
 const govLink=/\.gov\.pk/.test(t);const combos=[];
 for(const[a,b,w,n]of COMBOS)if(found[a]&&found[b]){score+=w;combos.push(n)}
 if(found.authority&&found.link&&!govLink){score+=15;combos.push("Official claim + non-.gov.pk link")}
 score=Math.min(100,score);const level=score>=55?"high":score>=25?"medium":"low";
 let type=null;
 if(found.kin&&(found.fee||found.newnum))type="Family-emergency impersonation (hacked or cloned account)";
 else if(found.cred&&found.authority)type="Fake bank / agency officer (credential theft)";
 else if(found.prize)type="Fake prize / lucky draw";
 else if(found.earn)type="Job / task scam";
 else if(found.authority&&(found.fee||found.link))type="Courier / customs / relief-scheme fee scam";
 else if(found.cred)type="Credential phishing";
 else if(found.fee)type="Advance-fee scam";
 return{t,hits,why,combos,score,level,type}}
function hl(t,hits){hits.sort((a,b)=>a[0]-b[0]);let o="",p=0;for(const[s,e,id]of hits){if(s<p)continue;o+=esc(t.slice(p,s))+'<mark title="'+id+'">'+esc(t.slice(s,e))+"</mark>";p=e}return o+esc(t.slice(p))}
function render(){const raw=$("#inp").value;$("#sub").textContent=T[L].sub;if(!raw.trim()){$("#out").innerHTML="";return}
 const a=analyse(raw),tx=T[L];let h='<div class="card meter '+a.level+'"><div class="mt"><b>'+tx.lvl+'</b><span class="badge '+a.level+'">'+LV[L][a.level]+'</span></div><div class="bar"><i style="width:'+Math.max(4,a.score)+'%"></i></div><span class=note>score '+a.score+'/100</span></div>';
 if(!a.why.length){h+='<div class="card">'+tx.none+"</div>"}else{
 h+='<div class="card"><b>'+tx.flags+'</b><ul>'+a.why.map(r=>"<li><b>"+r.label+"</b>: "+r.why+"</li>").join("")+(a.combos.length?"<li><b>Combinations:</b> "+a.combos.join("; ")+"</li>":"")+"</ul></div>";
 if(a.type)h+='<div class="card"><b>'+tx.type+':</b> '+a.type+"</div>";
 h+='<div class="card"><b>'+tx.next+'</b><ul>'+ADV[L].map(x=>"<li>"+x+"</li>").join("")+"</ul></div>";
 const offs=[...new Set(a.why.map(r=>r.off).filter(Boolean))];
 h+='<div class="card"><b>'+tx.legal+'</b><ul>'+(offs.length?offs.map(o=>"<li>"+o+"</li>").join(""):"<li>No specific offence pattern matched.</li>")+'</ul><p class="note">Resemblance only, not a legal conclusion. Verify the current section text. Not legal advice.</p></div>';
 h+='<button id="dr">'+tx.draft+'</button><div id="dbox"></div>'}
 h+='<details class="card"><summary>'+tx.txt+'</summary><p class="txt">'+hl(a.t,a.hits)+"</p></details>";
 $("#out").innerHTML=h;const dr=$("#dr");if(dr)dr.onclick=()=>{
 const d="COMPLAINT SUMMARY (draft)\nDate received: "+new Date().toDateString()+"\nChannel (SMS/WhatsApp/call/email): ______\nSender number/ID: ______\n\nWhat happened:\nI received a message that appears to be a "+(a.type||"suspicious message")+". It showed these patterns: "+a.why.map(r=>r.label).join(", ")+".\nDid I pay or share anything? ______ (amount, wallet/account, time)\n\nMessage text (redact nothing in your real report):\n"+raw+"\n\nEvidence to attach: screenshots, sender number, links, payment receipts, transaction IDs.\nWhere to file: FIA cybercrime wing / NCCIA (verify current portal or helpline), your bank or wallet provider (immediately if money moved), and the PTA/SIM operator.\nPossible offence patterns (verify): "+[...new Set(a.why.map(r=>r.off).filter(Boolean))].join("; ");
 $("#dbox").innerHTML='<textarea id="dt" style="min-height:260px"></textarea><button id="cp">'+tx.copy+"</button>";$("#dt").value=d;$("#cp").onclick=()=>{$("#dt").select();try{navigator.clipboard.writeText(d)}catch(e){document.execCommand("copy")}}}}
$("#go").onclick=render;$("#clr").onclick=()=>{$("#inp").value="";render()};
$("#en").onclick=()=>{L="en";render()};$("#ur").onclick=()=>{L="ur";render()};
document.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{$("#inp").value=EX[b.dataset.ex];render()});
$("#rt").onclick=()=>{try{const d=JSON.parse($("#tj").value);let tp=0,fn=0,fp=0,tn=0;const miss=[];
 for(const m of d){const flagged=analyse(m.text).level!=="low";if(m.label==="scam"){flagged?tp++:(fn++,miss.push("MISSED: "+m.text))}else{flagged?(fp++,miss.push("FALSE ALARM: "+m.text)):tn++}}
 $("#tres").innerHTML="<p>Caught <b>"+tp+"</b> of "+(tp+fn)+" scams. Wrongly flagged <b>"+fp+"</b> of "+(fp+tn)+" genuine messages.</p><ul>"+miss.map(x=>"<li class=note>"+esc(x)+"</li>").join("")+"</ul>"}catch(e){$("#tres").textContent="Invalid JSON."}};
$("#sub").textContent=T.en.sub;
