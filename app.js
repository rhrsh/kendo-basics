{
// t: Reiter ("b" = Basics, "6" = 6. Kyu …), g: Abschnitt, a: Animation in EX, p: Anforderung laut DKenB-Prüfungsordnung (nur bei Kyu-Karten)
const D=[
{t:"6",g:"Fußarbeit",a:"ayumi",p:"1 Bahn vorwärts, im Kamae",k:"歩み足",y:"あゆみあし",n:"Ayumi-ashi",s:"a-ju-mi a-schi",l:"„gehender Schritt“",d:"Normales Gehen: Die Füße überholen sich abwechselnd. Sie gleiten dabei über den Boden (Suri-ashi), das Shinai bleibt in Chūdan-no-kamae."},
{t:"6",g:"Fußarbeit",a:"okuri",p:"1 Bahn vorwärts und 1 Bahn rückwärts, im Kamae",k:"送り足",y:"おくりあし",n:"Okuri-ashi",s:"o-ku-ri a-schi",l:"„nachziehender Schritt“",d:"Die wichtigste Fußarbeit im Kendo. Rechter Fuß bleibt vorne: Vorwärts geht rechts zuerst und links zieht sofort nach, rückwärts geht links zuerst."},
{t:"6",g:"Suburi",a:"joge",p:"10×",k:"上下振り",y:"じょうげぶり",n:"Joge-buri",s:"dschoo-ge bu-ri",l:"„Oben-unten-Schwung“",d:"Großer Bogen: Shinai weit über den Kopf nach hinten, dann gerade nach vorne unten bis etwa Kniehöhe."},
{t:"6",g:"Suburi",a:"shomen",p:"10×",k:"正面素振り",y:"しょうめんすぶり",n:"Shomen-Suburi",s:"schoo-men su-bu-ri",l:"„Schwung auf die Kopfmitte“",d:"Gerader Schlag auf die Mitte des Kopfes, gestoppt etwa auf Augenhöhe des gedachten Gegners, mit Okuri-ashi vor und zurück."},
{t:"6",g:"Suburi",a:"naname",p:"10×, mit Hiraki-ashi",k:"斜め振り",y:"ななめぶり",n:"Naname-buri",s:"na-na-me bu-ri",l:"„schräger Schwung“",d:"Diagonale Schläge von oben links und oben rechts, dazu Hiraki-ashi zur Seite (siehe Basics)."},
{t:"6",g:"Suburi",a:"sayu",p:"10×",k:"左右面",y:"さゆうめん",n:"Sayu-Men",s:"sa-juu men",l:"„Links-rechts-Men“",d:"Schräge Schläge abwechselnd auf die linke und rechte Kopfseite, etwa im 45°-Winkel. Die Grundbewegung für Kirikaeshi."},
{t:"6",g:"Bokuto",a:"form1",p:"beide Seiten: als Kakarite und als Motodachi",k:"基本一 一本打ちの技",y:"きほんいち いっぽんうちのわざ",n:"Kihon 1: Ippon-uchi no waza",s:"ki-hon i-tschi, ip-pon u-tschi no wa-sa",l:"„Techniken mit einem Schlag“",d:"Form 1 von Bokuto ni yoru Kendo Kihon-waza Keiko-ho: Men, Kote, Dō und Tsuki, jeweils als einzelne Technik nacheinander."},
{t:"6",g:"Bokuto",a:"form2",p:"beide Seiten: als Kakarite und als Motodachi",k:"基本二 二・三段の技",y:"きほんに にさんだんのわざ",n:"Kihon 2: Ni-san-dan no waza",s:"ki-hon ni, ni-san-dan no wa-sa",l:"„Techniken in zwei oder drei Stufen“",d:"Form 2 von Bokuto ni yoru Kendo Kihon-waza Keiko-ho: die Kombination Kote–Men, zwei Schläge direkt hintereinander."},
{t:"b",g:"Haltung",a:"kamae",k:"中段の構え",y:"ちゅうだんのかまえ",n:"Chūdan-no-kamae",s:"tschuu-dan no ka-ma-e",l:"„Haltung der mittleren Stufe“",d:"Die Grundhaltung im Kendo. Rechter Fuß vorne, linke Ferse leicht angehoben. Die linke Faust etwa eine Faust breit vor dem Bauchnabel, die Spitze zeigt auf die Kehle des Partners. Fußarbeit wird in der Prüfung in dieser Haltung gezeigt."},
{t:"b",g:"Haltung",a:"rei",k:"礼",y:"れい",n:"Rei",s:"ree",l:"„Gruß, Verbeugung“",d:"Verbeugung als Zeichen von Respekt. Zum Partner etwa 15°, der Blick bleibt beim Partner. Zur Stirnseite des Dojo und zum Lehrer etwa 30°. Das Shinai hältst du dabei in der linken Hand, die Spitze schräg nach vorne unten (Sagetō). Jede Übung mit Partner beginnt und endet mit Rei."},
{t:"b",g:"Haltung",a:"sonkyo",k:"蹲踞",y:"そんきょ",n:"Sonkyo",s:"son-kjo",l:"„Hocke“",d:"Aufrechte Hocke auf den Fußballen: Fersen hoch, Knie geöffnet, Rücken gerade, Shinai in Chūdan. Zu Beginn und am Ende einer Übung mit Partner."},
{t:"b",g:"Fußarbeit",a:"suri",k:"すり足",y:"すりあし",n:"Suri-ashi",s:"su-ri a-schi",l:"„schleifender Fuß“",d:"Die Füße gleiten flach über den Boden, statt gehoben zu werden. Das Gewicht liegt auf den Ballen, die linke Ferse ist leicht angehoben. Grundlage für Ayumi-ashi und Okuri-ashi."},
{t:"b",g:"Fußarbeit",a:"hiraki",k:"開き足",y:"ひらきあし",n:"Hiraki-ashi",s:"hi-ra-ki a-schi",l:"„öffnender Schritt“",d:"Schräg zur Seite ausweichen, der andere Fuß zieht nach, sodass du wieder zum Partner zeigst. Gehört zum Naname-buri."},
{t:"b",g:"Schlag",a:"kiken",k:"気剣体一致",y:"きけんたいいっち",n:"Ki-ken-tai-itchi",s:"ki-ken-tai it-tschi",l:"„Geist, Schwert und Körper als Einheit“",d:"Ein gültiger Schlag entsteht nur, wenn drei Dinge im selben Moment passieren: der Ruf (Ki), der Treffer mit dem Shinai (Ken) und der Körper, der mit dem rechten Fuß aufsetzt (Tai). Beim Suburi übst du das schon: Fuß und Schlag kommen zusammen an."},
{t:"b",g:"Begriffe",a:"shomen",k:"素振り",y:"すぶり",n:"Suburi",s:"su-bu-ri",l:"„leeres Schwingen“",d:"Schläge in die Luft, ohne Partner. Damit übst du Schwung, Griff und das Zusammenspiel von Armen und Füßen."},
{t:"b",g:"Begriffe",a:"form1",k:"木刀",y:"ぼくとう",n:"Bokuto",s:"bok-too",l:"„Holzschwert“",d:"Das Holzschwert, mit dem die Partnerformen geübt werden."},
{t:"b",g:"Begriffe",a:"form1",k:"木刀による剣道基本技稽古法",y:"ぼくとうによるけんどうきほんわざけいこほう",n:"Bokuto ni yoru Kendo Kihon-waza Keiko-ho",s:"bok-too ni jo-ru ken-doo ki-hon wa-sa kee-ko hoo",l:"„Übungsmethode der Kendo-Grundtechniken mit dem Holzschwert“",d:"Neun Partnerformen mit dem Bokuto. Jede Form wird auf beiden Seiten gezeigt, also einmal als Kakarite und einmal als Motodachi. Im 6. Kyu werden Form 1 und 2 geprüft."},
{t:"b",g:"Begriffe",a:"form1k",k:"掛かり手",y:"かかりて",n:"Kakarite",s:"ka-ka-ri-te",l:"„der Angreifende“",d:"Die Person, die die Technik ausführt und schlägt."},
{t:"b",g:"Begriffe",a:"form1m",k:"元立ち",y:"もとだち",n:"Motodachi",s:"mo-to-da-tschi",l:"„der Empfangende“",d:"Die Person, die die Öffnung zeigt und den Schlag annimmt."}
];
// Reiter in der Reihenfolge der Anzeige. Weitere Kyu kommen hier dazu.
const TABS=[["b","Basics"],["6","6. Kyu"]];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k){try{return localStorage.getItem(k)||""}catch(e){return""}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let tab=TABS.some(t=>t[0]===store.get("tab"))?store.get("tab"):"6",cur="Alle",quiz=false,slow=true,voice=null,deVoice=null,useDe=false;
const grid=document.getElementById("grid"),filters=document.getElementById("filters"),tabs=document.getElementById("tabs");
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
function safeUrl(u){return /^https:\/\//i.test(u)?u:""}
function render(){
  stop();
  tabs.innerHTML=TABS.map(([id,name])=>`<button role="tab" class="tab" data-t="${id}" aria-selected="${id===tab}">${esc(name)}</button>`).join("");
  const groups=["Alle",...new Set(D.filter(x=>x.t===tab).map(x=>x.g))];
  if(!groups.includes(cur))cur="Alle";
  filters.innerHTML=groups.map(g=>`<button class="chip" data-g="${esc(g)}" aria-pressed="${g===cur}">${esc(g)}</button>`).join("");
  grid.innerHTML=D.map((x,i)=>({x,i})).filter(o=>o.x.t===tab&&(cur==="Alle"||o.x.g===cur)).map(({x,i})=>{
    return `<article class="card${quiz?" hidden":""}" id="c${i}">
      <div class="top"><div>
        <p class="name">${esc(x.n)}</p>
        <div class="say">${esc(x.s)}</div>
      </div>
      <button class="play" data-i="${i}" aria-label="${esc(x.n)} anhören">${icon}</button></div>
      ${x.p?`<div class="req"><b>Prüfung:</b> ${esc(x.p)}</div>`:""}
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
  const t=e.target.closest("[data-t]");if(t){tab=t.dataset.t;cur="Alle";store.set("tab",tab);render();return}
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
let act=null,speed=0.45;
function tick(now){if(!act)return;
  if(!act.paused)act.t+=(now-act.last)*speed;act.last=now;
  try{const r=poseAt(act.ex.fr,act.t);act.svg.innerHTML=scene(act.ex,act.ci,r.p,r.kw)}catch(e){console.error(e);stop();return}
  act.raf=requestAnimationFrame(tick)}
function play(i){stop();const st=document.getElementById("s"+i),b=document.querySelector(`[data-a="${i}"]`);if(!st)return;const ex=EX[D[i].a];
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
