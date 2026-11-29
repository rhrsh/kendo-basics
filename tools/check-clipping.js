// Prüft für jede Übung, ob die Klinge Kopf oder Rumpf der eigenen Figur schneidet. Aufruf: node tools/check-clipping.js [anim3d.js]
const src=require('fs').readFileSync(process.argv[2]||require('path').join(__dirname,'../anim3d.js'),'utf8')+';module.exports.poseAt=poseAt;';
const m={exports:{}};new Function('module',src)(m);const {EX,poseAt}=m.exports;
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z}),dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,len=a=>Math.sqrt(dot(a,a));
function segDist(p1,p2,q1,q2){let best=9;for(let i=0;i<=20;i++){const t=i/20,P={x:p1.x+(p2.x-p1.x)*t,y:p1.y+(p2.y-p1.y)*t,z:p1.z+(p2.z-p1.z)*t};
 for(let j=0;j<=20;j++){const u=j/20,Q={x:q1.x+(q2.x-q1.x)*u,y:q1.y+(q2.y-q1.y)*u,z:q1.z+(q2.z-q1.z)*u};best=Math.min(best,len(sub(P,Q)))}}return best}
for(const [k,ex] of Object.entries(EX)){const tot=ex.fr.reduce((s,f)=>s+f.d,0);const hits={};
 for(const fig of Object.keys(ex.fr[0].p))for(let t=0;t<tot;t+=10){const p=poseAt(ex.fr,t).p[fig];if(p.oh)continue;
  const bz=(p.rf+p.lf)/2+.025,bx=(p.rfx+p.lfx)/2,sq=p.sq||0,d0={x:p.dx,y:p.dy,z:p.dz},L0=len(d0),d={x:d0.x/L0,y:d0.y/L0,z:d0.z/L0};
  const H={x:bx+p.lx,y:p.ly-sq,z:bz+p.lz};const A={x:H.x+d.x*.3,y:H.y+d.y*.3,z:H.z+d.z*.3},B={x:H.x+d.x*1.15,y:H.y+d.y*1.15,z:H.z+d.z*1.15};// nur Klinge ab Tsuba
  const head={x:bx,y:1.6-sq,z:bz+.02};const dh=segDist(A,B,head,head)-.13-.017;
  const dt=segDist(A,B,{x:bx,y:.98-sq,z:bz},{x:bx,y:1.38-sq,z:bz})-.17-.017;
  if(dh<0||dt<0){const key=fig+(dh<0?' Kopf':' Rumpf');hits[key]=hits[key]||[];hits[key].push(t)}}
 for(const [h,ts] of Object.entries(hits))console.log(k.padEnd(7),h.padEnd(9),ts.length*10,'ms, ab',ts[0],'bis',ts[ts.length-1])}
console.log('fertig')
