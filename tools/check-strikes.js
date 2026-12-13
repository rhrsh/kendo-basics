// Prüft jeden Schlag (Abschnitt mit ausruf) aller Übungen: Fußschritt und Treffer synchron?
// Aufruf: node tools/check-strikes.js [übung]   (-v zeigt jeden Schlag)
// Geprüft je schlagender Figur: Schrittrichtung (vor/zurück/ohne), Stampffuß bewegt sich bis in den Treffer
// (setzt nicht früher auf), führender Fuß (vor: rechts, zurück: links), Spitze am schnellsten im Treffer (nicht beim
// Ausholen), Blitz/Ausruf erst in den letzten 10 %, linker Fuß zieht nach einem Schlag vorwärts nach.
const src=require('fs').readFileSync(require('path').join(__dirname,'../anim3d.js'),'utf8')+';module.exports.poseAt=poseAt;module.exports.figure=figure;';
const m={exports:{}};new Function('module',src)(m);const {EX,poseAt,figure}=m.exports;
const args=process.argv.slice(2),VB=args.includes('-v'),only=args.filter(a=>a!=='-v');
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const ang=(a,b)=>Math.acos(Math.max(-1,Math.min(1,(a.dx*b.dx+a.dy*b.dy+a.dz*b.dz)/(Math.hypot(a.dx,a.dy,a.dz)*Math.hypot(b.dx,b.dy,b.dz)))))*180/Math.PI;
let issues=0;const sum={};
for(const [k,ex] of Object.entries(EX)){if(only.length&&!only.includes(k))continue;
 const fr=ex.fr;let t0=0;const st=[0];for(let i=1;i<fr.length;i++){st[i]=t0;t0+=fr[i].d}
 const tipAt=(t,o)=>figure(poseAt(fr,t).p[o.key],o,[]).tip;
 const S=sum[k]={n:0,vor:0,zur:0,ohne:0,wech:0};
 for(let i=1;i<fr.length;i++){if(!fr[i].ki)continue;const T=fr[i].d,s0=st[i];
  for(const o of ex.figs){const a=fr[i-1].p[o.key],b=fr[i].p[o.key];if(!a||!b)continue;
   const moved=ang(a,b)>5||Math.hypot(a.lx-b.lx,a.ly-b.ly,a.lz-b.lz)>.05;if(!moved)continue;
   if(fr[i].ki==="Yaaa!")continue;
   S.n++;const msg=[];const mz=(b.rf+b.lf)-(a.rf+a.lf),dr=b.rf-a.rf,dl=b.lf-a.lf;
   const dirn=mz>.03?'vor':mz<-.03?'zurück':Math.abs(dr)>.03&&Math.abs(dl)>.03?'Wechsel':'ohne';
   S[{vor:'vor','zurück':'zur',ohne:'ohne',Wechsel:'wech'}[dirn]]++;
   // Fußverlauf im Abschnitt
   const q=u=>poseAt(fr,s0+Math.min(u*T,T-.001)).p[o.key];
   if(dirn!=='ohne'){// Stampffuß: der Fuß mit dem größeren Weg im Schlag-Abschnitt (vor: rechts; zurück: meist rechts, der linke ging schon beim Ausholen zurück)
    const lead=dirn==='vor'||Math.abs(dr)>=Math.abs(dl)?'rf':'lf';if(dirn==='vor'&&Math.abs(dr)<.03)msg.push('Schlag vorwärts, aber der rechte Fuß tritt nicht vor');
    {let plant=1;for(let u=0;u<=1.0001;u+=.01){if(Math.abs(q(u)[lead]-b[lead])<.003){plant=u;break}}
     if(plant<.95)msg.push(`Fuß setzt bei ${Math.round(plant*100)} % auf, Treffer erst bei 100 %`);
     const v1=Math.abs(q(1)[lead]-q(.95)[lead])/(.05*T/1000);if(v1<.3)msg.push(`Fuß im Treffer fast still (${v1.toFixed(2)} m/s)`)}}
   // Spitzentempo: Maximum im Schlag-Abschnitt am Ende, Ausholen langsamer
   let vmax=0,um=0;for(let u=.02;u<=1;u+=.02){const v=dist(tipAt(s0+u*T-.001,o),tipAt(s0+(u-.02)*T,o))/(.02*T/1000);if(v>vmax){vmax=v;um=u}}
   const vend=dist(tipAt(s0+T-.001,o),tipAt(s0+.96*T,o))/(.04*T/1000);
   if(um<.85&&vend<.9*vmax)msg.push(`Spitze am schnellsten bei ${Math.round(um*100)} % (${vmax.toFixed(1)} m/s), im Treffer ${vend.toFixed(1)} m/s`);
   let pmax=0;for(let j=Math.max(1,i-2);j<i;j++){const T2=fr[j].d;if(T2<=1)continue;for(let u=.05;u<=1;u+=.05){const v=dist(tipAt(st[j]+u*T2-.001,o),tipAt(st[j]+(u-.05)*T2,o))/(.05*T2/1000);if(v<45)pmax=Math.max(pmax,v)}}
   if(pmax>vmax*1.02)msg.push(`Ausholen schneller (${pmax.toFixed(1)} m/s) als der Schlag (${vmax.toFixed(1)} m/s)`);
   // Blitz/Ausruf erst kurz vor dem Treffer
   const p85=q(.85);if(b.f>a.f&&p85.f>a.f+.01)msg.push('Blitz vor 90 %');if(b.kv>a.kv&&p85.kv>a.kv+.01)msg.push('Ausruf vor 90 %');
   // Nachziehen: nach Schlag vorwärts zieht der linke Fuß im nächsten Abschnitt nach (sofern der Stand weit ist)
   // bis zum nächsten Schlag muss der Stand wieder normal werden (linker Fuß zieht nach)
   if(dirn==='vor'&&b.rf-b.lf>.6){let ok=false;for(let j=i+1;j<fr.length;j++){const c=fr[j].p[o.key];if(c&&c.rf-c.lf<.55){ok=true;break}if(fr[j].ki)break}
    if(!ok)msg.push(`linker Fuß zieht vor dem nächsten Schlag nicht nach (Stand ${(b.rf-b.lf).toFixed(2)} m)`)}
   const line=`${k.padEnd(11)} ${String(s0).padStart(6)} ms ${o.key} ${fr[i].ki.padEnd(7)} ${dirn.padEnd(6)} rechts ${dr>=0?'+':''}${dr.toFixed(2)} links ${dl>=0?'+':''}${dl.toFixed(2)} Spitze ${vmax.toFixed(1)} m/s`;
   if(msg.length){issues+=msg.length;console.log(line+'\n   → '+msg.join('\n   → '))}else if(VB)console.log(line)}}}
console.log('\nÜbung       Schläge  vor  zurück  Wechsel  ohne Schritt');
for(const [k,s] of Object.entries(sum))if(s.n)console.log(`${k.padEnd(11)} ${String(s.n).padStart(7)} ${String(s.vor).padStart(4)} ${String(s.zur).padStart(7)} ${String(s.wech).padStart(8)} ${String(s.ohne).padStart(13)}`);
console.log(issues?`\n${issues} Befunde`:'\nkeine Befunde');
