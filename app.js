{
const D=[
{g:"Fußarbeit",k:"歩み足",y:"あゆみあし",n:"Ayumi-ashi",s:"a-ju-mi a-schi",l:"„gehender Schritt“",d:"Normales Gehen: Die Füße überholen sich abwechselnd. In der Prüfung vorwärts gezeigt. Füße gleiten über den Boden (Suri-ashi)."},
{g:"Fußarbeit",k:"送り足",y:"おくりあし",n:"Okuri-ashi",s:"o-ku-ri a-schi",l:"„nachziehender Schritt“",d:"Die wichtigste Fußarbeit im Kendo. Rechter Fuß bleibt vorne: Vorwärts geht rechts zuerst und links zieht sofort nach, rückwärts geht links zuerst. In der Prüfung vor und zurück."},
{g:"Fußarbeit",k:"開き足",y:"ひらきあし",n:"Hiraki-ashi",s:"hi-ra-ki a-schi",l:"„öffnender Schritt“",d:"Schräg zur Seite ausweichen, der andere Fuß zieht nach, sodass du wieder zum Partner zeigst. Brauchst du beim Naname-buri."},
{g:"Suburi",k:"素振り",y:"すぶり",n:"Suburi",s:"su-bu-ri",l:"„leeres Schwingen“",d:"Schläge in die Luft, ohne Partner. Damit übst du Schwung, Griff und das Zusammenspiel von Armen und Füßen."},
{g:"Suburi",k:"上下振り",y:"じょうげぶり",n:"Joge-buri",s:"dschoo-ge bu-ri",l:"„Oben-unten-Schwung“",d:"Großer Bogen: Shinai weit über den Kopf nach hinten, dann gerade nach vorne unten bis etwa Kniehöhe. 10× in der Prüfung."},
{g:"Suburi",k:"正面素振り",y:"しょうめんすぶり",n:"Shomen-Suburi",s:"schoo-men su-bu-ri",l:"„Schwung auf die Kopfmitte“",d:"Gerader Schlag auf die Mitte des Kopfes, gestoppt etwa auf Augenhöhe des gedachten Gegners, mit Okuri-ashi vor und zurück. 10× in der Prüfung."},
{g:"Suburi",k:"斜め振り",y:"ななめぶり",n:"Naname-buri",s:"na-na-me bu-ri",l:"„schräger Schwung“",d:"Diagonale Schläge von oben links und oben rechts, dazu Hiraki-ashi zur Seite. 10× in der Prüfung."},
{g:"Suburi",k:"左右面",y:"さゆうめん",n:"Sayu-Men",s:"sa-juu men",l:"„Links-rechts-Men“",d:"Schräge Schläge abwechselnd auf die linke und rechte Kopfseite, etwa im 45°-Winkel. Die Grundbewegung für Kirikaeshi. 10× in der Prüfung."},
{g:"Bokuto",k:"木刀",y:"ぼくとう",n:"Bokuto",s:"bok-too",l:"„Holzschwert“",d:"Das Holzschwert, mit dem die Partnerformen geübt werden."},
{g:"Bokuto",k:"木刀による剣道基本技稽古法",y:"ぼくとうによるけんどうきほんわざけいこほう",n:"Bokuto ni yoru Kendo Kihon-waza Keiko-ho",s:"bok-too ni jo-ru ken-doo ki-hon wa-sa kee-ko hoo",l:"„Übungsmethode der Kendo-Grundtechniken mit dem Holzschwert“",d:"Neun Partnerformen mit dem Bokuto. Für den 6. Kyu: Form 1 und 2, jeweils auf beiden Seiten, also einmal als Kakarite und einmal als Motodachi."},
{g:"Bokuto",k:"基本一 一本打ちの技",y:"きほんいち いっぽんうちのわざ",n:"Kihon 1: Ippon-uchi no waza",s:"ki-hon i-tschi, ip-pon u-tschi no wa-sa",l:"„Techniken mit einem Schlag“",d:"Form 1: Men, Kote, Do und Tsuki, jeweils als einzelne Technik nacheinander."},
{g:"Bokuto",k:"基本二 二・三段の技",y:"きほんに にさんだんのわざ",n:"Kihon 2: Ni-san-dan no waza",s:"ki-hon ni, ni-san-dan no wa-sa",l:"„Techniken in zwei oder drei Stufen“",d:"Form 2: die Kombination Kote–Men, zwei Schläge direkt hintereinander."},
{g:"Rollen",k:"掛かり手",y:"かかりて",n:"Kakarite",s:"ka-ka-ri-te",l:"„der Angreifende“",d:"Die Person, die die Technik ausführt und schlägt."},
{g:"Rollen",k:"元立ち",y:"もとだち",n:"Motodachi",s:"mo-to-da-tschi",l:"„der Empfangende“",d:"Die Person, die die Öffnung zeigt und den Schlag annimmt."}
];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k){try{return localStorage.getItem(k)||""}catch(e){return""}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const groups=["Alle",...new Set(D.map(x=>x.g))];
let cur="Alle",quiz=false,slow=true,voice=null,deVoice=null,useDe=false;
const grid=document.getElementById("grid"),filters=document.getElementById("filters");
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
function safeUrl(u){return /^https:\/\//i.test(u)?u:""}
function render(){
  stop();
  filters.innerHTML=groups.map(g=>`<button class="chip" data-g="${esc(g)}" aria-pressed="${g===cur}">${esc(g)}</button>`).join("");
  grid.innerHTML=D.map((x,i)=>({x,i})).filter(o=>cur==="Alle"||o.x.g===cur).map(({x,i})=>{
    return `<article class="card${quiz?" hidden":""}" id="c${i}">
      <div class="top"><div>
        <p class="name">${esc(x.n)}</p>
        <div class="say">${esc(x.s)}</div>
      </div>
      <button class="play" data-i="${i}" aria-label="${esc(x.n)} anhören">${icon}</button></div>
      <div class="lit">${esc(x.l)}</div>
      <p class="desc">${esc(x.d)}</p>
      <button class="show" data-a="${i}">Bewegung zeigen</button>
      <div class="stage" id="s${i}"></div>
      <button class="reveal" data-r="${i}">Bedeutung zeigen</button>
      <div class="tag">${esc(x.g)}</div>
    </article>`}).join("");
}
function pickVoice(){
  if(!("speechSynthesis" in window))return;
  const vs=speechSynthesis.getVoices();
  voice=vs.find(v=>/^ja/i.test(v.lang))||null;
  deVoice=vs.find(v=>/^de/i.test(v.lang))||null;
  if(vs.length&&!voice)useDe=true;
  document.getElementById("warn").style.display=(vs.length&&!voice)?"block":"none";
  updLang();
}
function updLang(){
  const b=document.getElementById("lang");
  b.textContent=useDe?"Stimme: Deutsch (Lautschrift)":"Stimme: Japanisch";
  b.setAttribute("aria-pressed",useDe);
}
const deText=s=>s.replace(/-/g,"");
function speak(i,btn){
  if(!("speechSynthesis" in window)){document.getElementById("warn").style.display="block";return}
  try{
    speechSynthesis.cancel();
    const de=useDe||!voice;
    const u=new SpeechSynthesisUtterance(de?deText(D[i].s):D[i].y);
    if(de){u.lang="de-DE";if(deVoice)u.voice=deVoice}else{u.lang="ja-JP";u.voice=voice}
    u.rate=slow?(de?0.7:0.6):0.95;
    document.querySelectorAll(".play.on").forEach(b=>b.classList.remove("on"));
    btn.classList.add("on");
    u.onend=u.onerror=()=>btn.classList.remove("on");
    speechSynthesis.speak(u);
  }catch(e){btn.classList.remove("on")}
}
document.addEventListener("click",e=>{
  const f=e.target.closest("[data-g]");if(f){cur=f.dataset.g;render();return}
  const p=e.target.closest(".play");if(p){speak(+p.dataset.i,p);return}
  const a=e.target.closest("[data-a]");if(a){const i=+a.dataset.a;if(act&&act.i===i)stop();else play(i);return}
  const r=e.target.closest("[data-r]");if(r){document.getElementById("c"+r.dataset.r).classList.remove("hidden");return}
});
const qb=document.getElementById("quiz"),sb=document.getElementById("slow");
qb.addEventListener("click",()=>{quiz=!quiz;qb.setAttribute("aria-pressed",quiz);render()});
sb.addEventListener("click",()=>{slow=!slow;sb.setAttribute("aria-pressed",slow)});
document.getElementById("lang").addEventListener("click",()=>{
  if(!voice&&useDe){document.getElementById("warn").style.display="block";return}
  useDe=!useDe;updLang();
});
const AN=["ayumi","okuri","hiraki","shomen","joge","shomen","naname","sayu","form1","form1","form1","form2","form1k","form1m"];
let act=null,speed=0.45;
function tick(now){if(!act)return;
  if(!act.paused)act.t+=(now-act.last)*speed;act.last=now;
  try{const r=poseAt(act.ex.fr,act.t);act.svg.innerHTML=scene(act.ex,act.ci,r.p,r.kw)}catch(e){console.error(e);stop();return}
  act.raf=requestAnimationFrame(tick)}
function play(i){stop();const st=document.getElementById("s"+i),b=document.querySelector(`[data-a="${i}"]`);if(!st)return;const ex=EX[AN[i]];
  st.innerHTML=`<div class="vt"></div><svg viewBox="0 0 380 330" role="img" aria-label="Animation: ${esc(D[i].n)}"></svg>
    <div class="ctl"><button data-ctl="pause">Pause</button><button data-ctl="cam">Ansicht wechseln</button><button data-ctl="speed">${speed<0.5?"Langsam":"Normal"}</button></div>`;
  st.classList.add("on");if(b)b.textContent="Stoppen";
  act={i,ex,ci:0,st,b,svg:st.querySelector("svg"),vt:st.querySelector(".vt"),t:0,last:performance.now(),paused:false,lc:null};
  act.vt.textContent="Ansicht: "+ex.cams[0][0];act.raf=requestAnimationFrame(tick)}
document.addEventListener("click",e=>{const c=e.target.closest("[data-ctl]");if(!c||!act)return;
  if(c.dataset.ctl==="pause"){act.paused=!act.paused;c.textContent=act.paused?"Weiter":"Pause"}
  else if(c.dataset.ctl==="cam"){act.ci=(act.ci+1)%act.ex.cams.length;act.vt.textContent="Ansicht: "+act.ex.cams[act.ci][0]}
  else{speed=speed<0.5?0.8:0.45;c.textContent=speed<0.5?"Langsam":"Normal"}});
function stop(){if(!act)return;cancelAnimationFrame(act.raf);act.st.classList.remove("on");act.st.innerHTML="";if(act.b)act.b.textContent="Bewegung zeigen";act=null}
if("speechSynthesis" in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
render();
}
