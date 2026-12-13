// Regressionstest: nimmt für jede Übung alle 50 ms die wichtigen Punkte jeder Figur auf (Spitze, Monouchi, Hände,
// Kopf, Brust, Füße) und vergleicht sie mit dem gespeicherten Stand in tools/snapshot.json.
// Aufruf: node tools/snapshot.js            → vergleicht, listet jede Übung mit Abweichungen (> 5 mm)
//         node tools/snapshot.js --update   → speichert den aktuellen Stand (nur nach gewollten, geprüften Änderungen)
// So fällt auf, wenn eine Änderung ungewollt auch andere Übungen verändert.
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../anim3d.js'),'utf8')+';module.exports.poseAt=poseAt;module.exports.figure=figure;';
const m={exports:{}};new Function('module',src)(m);const {EX,poseAt,figure}=m.exports;
const FILE=path.join(__dirname,'snapshot.json'),DT=50,TOL=.005;
const r3=v=>[+v.x.toFixed(3),+v.y.toFixed(3),+v.z.toFixed(3)];
function take(){const out={};for(const [k,ex] of Object.entries(EX)){const tot=ex.fr.reduce((s,f)=>s+f.d,0),rows=[];
 for(let t=0;t<tot;t+=DT){const P=poseAt(ex.fr,t).p,row={};for(const o of ex.figs){const p=P[o.key],f=figure(p,o,[]);
  const W=(x,z)=>({x:x,y:0,z:z});row[o.key]=[f.tip,f.mono,f.L,f.R,f.headC,f.chest].map(r3).concat([[+p.rf.toFixed(3),+p.lf.toFixed(3),+p.rfx.toFixed(3),+p.lfx.toFixed(3)]])}
  rows.push(row)}out[k]={dur:tot,rows}}return out}
const cur=take();
if(process.argv.includes('--update')){fs.writeFileSync(FILE,JSON.stringify(cur));console.log('gespeichert:',Object.keys(cur).length,'Übungen');process.exit(0)}
if(!fs.existsSync(FILE)){console.log('kein gespeicherter Stand, erst mit --update anlegen');process.exit(1)}
const old=JSON.parse(fs.readFileSync(FILE,'utf8'));let diffs=0;
for(const k of new Set([...Object.keys(old),...Object.keys(cur)])){const a=old[k],b=cur[k];
 if(!a){console.log(`${k.padEnd(11)} neu`);diffs++;continue}if(!b){console.log(`${k.padEnd(11)} entfernt`);diffs++;continue}
 if(a.dur!==b.dur){console.log(`${k.padEnd(11)} Dauer ${a.dur} → ${b.dur} ms`);diffs++;continue}
 let n=0,mx=0,t0=null,t1=null;for(let i=0;i<a.rows.length;i++){for(const key in a.rows[i]){const A=a.rows[i][key],B=b.rows[i][key]||[];
   for(let j=0;j<A.length;j++)for(let c=0;c<A[j].length;c++){const d=Math.abs(A[j][c]-((B[j]||[])[c]??1e9));if(d>TOL){n++;mx=Math.max(mx,d);if(t0==null)t0=i*DT;t1=i*DT}}}}
 if(n){diffs++;console.log(`${k.padEnd(11)} geändert: ${n} Werte, max ${mx.toFixed(3)} m, ${t0}–${t1} ms`)}}
console.log(diffs?`\n${diffs} Übungen geändert`:'keine Abweichung');process.exit(diffs?1:0);
