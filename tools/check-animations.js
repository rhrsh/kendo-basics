// Prüft alle Übungen in EX alle 10 ms auf technische Fehler. Aufruf: node tools/check-animations.js
// Prüfungen: Klinge in eigenem Kopf/Rumpf, Klinge im Partner (außer beim Treffer), überdehnte Arme/Beine,
// Fußstellung (rechter Fuß vorne in Kamae), Sprung am Schleifenende, Treffgenauigkeit, Tempo-Spitzen.
const src=require('fs').readFileSync(require('path').join(__dirname,'../anim3d.js'),'utf8')+';module.exports.poseAt=poseAt;module.exports.figure=figure;';
const m={exports:{}};new Function('module',src)(m);const {EX,poseAt,figure}=m.exports;
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z}),len=a=>Math.hypot(a.x,a.y,a.z),dist=(a,b)=>len(sub(a,b));
function segPt(a,b,p){const ab=sub(b,a),t=Math.max(0,Math.min(1,((p.x-a.x)*ab.x+(p.y-a.y)*ab.y+(p.z-a.z)*ab.z)/(len(ab)**2||1)));return dist({x:a.x+ab.x*t,y:a.y+ab.y*t,z:a.z+ab.z*t},p)}
function segSeg(a,b,c,d){let best=9;for(let i=0;i<=24;i++){const t=i/24;best=Math.min(best,segPt(c,d,{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t}))}return best}
let issues=0;const rep=(k,msg)=>{issues++;console.log(k.padEnd(7),msg)};
for(const [k,ex] of Object.entries(EX)){
 const tot=ex.fr.reduce((s,f)=>s+f.d,0),figs=ex.figs,found={};const add=(key,t,v)=>{const f=found[key]||(found[key]={n:0,t0:t,max:v});f.n++;f.max=Math.max(f.max,v);f.t1=t};
 let prevTip=null;
 for(let t=0;t<tot;t+=10){const P=poseAt(ex.fr,t).p,F={};for(const o of figs)F[o.key]=figure(P[o.key],o,[]);
  for(const o of figs){const p=P[o.key],f=F[o.key];
   // Arme: Schulter–Hand höchstens 0,68 m (Ober- + Unterarm)
   const al=Math.max(dist(f.Sl,f.L),dist(f.Sr,f.R));if(al>.69)add(o.key+' Arm überdehnt',t,al);
   // Beine: Hüfte–Knöchel höchstens ~0,76 m
   for(const l of f.legs){const d=dist(l.hip,l.ank);if(d>.78)add(o.key+' Bein überdehnt',t,d)}
   // Fußstellung: rechter Fuß vor dem linken (außer Ayumi-ashi und Hiraki-Seitwärtsschritt)
   if(!['ayumi','naname','hiraki','formfull','formfull5'].includes(k)&&p.rf<p.lf-.02)add(o.key+' linker Fuß vorne',t,p.lf-p.rf);
   // Füße zu weit auseinander (im Moment des Fumikomi-Schritts ist bis ~1 m realistisch)
   const fw=Math.hypot(p.rf-p.lf,p.rfx-p.lfx);if(fw>1.05)add(o.key+' Stand zu weit',t,fw);
   // Klinge im eigenen Kopf/Rumpf
   if(!p.oh){const dh=segPt(f.blade0,f.tip,f.headC);if(dh<.13)add(o.key+' Klinge im eigenen Kopf',t,.13-dh);
    const dt=segSeg(f.blade0,f.tip,f.belly,f.chest);if(dt<.17)add(o.key+' Klinge im eigenen Rumpf',t,.17-dt)}}
  // Klinge im Partner (Treffer am Ziel sind erlaubt: Eindringtiefe bis 6 cm)
  if(F.k&&F.m){for(const [a,b] of [['k','m'],['m','k']]){const A=F[a],B=F[b];
    const dh=segPt(A.blade0,A.tip,B.headC)-.13,dt=segSeg(A.blade0,A.tip,B.belly,B.chest)-.17;
    if(dh<-.06)add(a+' Klinge im Kopf von '+b,t,-dh);if(dt<-.06)add(a+' Klinge im Rumpf von '+b,t,-dt);
    // Körper überlappen
    const bd=segSeg(A.belly,A.chest,B.belly,B.chest);if(bd<.32)add('Körper überlappen',t,.32-bd)}}
  // Tempo der Spitze (Animationszeit): Spitzen über 12 m/s deuten auf Sprünge
  const tip=F.k.tip;if(prevTip&&t>0){const v=dist(tip,prevTip)/.01;if(v>12&&ex.fr.findIndex((f,i)=>f.d<=1)<0)add('k Spitze springt',t,v)}prevTip=tip}
 // Sprung am Schleifenende: letzte Pose = erste Pose?
 const a=ex.fr[0].p,b=ex.fr[ex.fr.length-1].p;for(const key of Object.keys(a)){const dif=Object.keys(a[key]).filter(f=>typeof a[key][f]==='number'&&Math.abs(a[key][f]-b[key][f])>.02&&!['kv','f'].includes(f));if(dif.length)rep(k,`${key}: Schleifenende springt (${dif.join(',')})`)}
 // Treffer: Spitze am Ende des Schlagabschnitts
 ex.fr.forEach((f,i)=>{if(f.ki&&f.ki!=="#"&&f.ki!=="Yaaa!"&&f.p.k.f===1){const F=figure(f.p.k,figs[0],[]);rep(k,`Treffer ${f.ki} Spitze bei y ${F.tip.y.toFixed(2)} (Info)`);issues--}});
 for(const [key,f] of Object.entries(found))rep(k,`${key}: ${f.n*10} ms (${f.t0}–${f.t1} ms), max ${f.max.toFixed(2)}`);
}
console.log(issues?`${issues} Befunde`:'keine Befunde');
