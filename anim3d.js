const n=v=>v.toFixed(1);
const V={add:(a,b)=>({x:a.x+b.x,y:a.y+b.y,z:a.z+b.z}),sub:(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z}),mul:(a,s)=>({x:a.x*s,y:a.y*s,z:a.z*s}),
 dot:(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,cross:(a,b)=>({x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x}),len:a=>Math.hypot(a.x,a.y,a.z)};
V.norm=a=>V.mul(a,1/(V.len(a)||1));
const v3=(x,y,z)=>({x,y,z});
function camera(eye,target,focal){const f=V.norm(V.sub(target,eye)),r=V.norm(V.cross(v3(0,1,0),f)),u=V.cross(f,r);
 const c=p=>{const d=V.sub(p,eye),z=Math.max(V.dot(d,f),.05);return{x:190+focal*V.dot(d,r)/z,y:165-focal*V.dot(d,u)/z,z,s:focal/z}};c.far=v3(eye.x+f.x*80,0,eye.z+f.z*80);return c}
function ik3(S,H,a,b,pole){let d=V.sub(H,S),L=V.len(d)||.001;const ax=V.mul(d,1/L);L=Math.min(L,a+b-.001);
 const al=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(Math.max(a*a-al*al,0));let p=V.sub(pole,V.mul(ax,V.dot(pole,ax)));p=V.norm(p);
 return V.add(V.add(S,V.mul(ax,al)),V.mul(p,h))}
const CL={me:{gi:"#2b3a67",hak:"#1c2444",men:"#1d2238",do:"#5a2a1e"},op:{gi:"#ecE9e2",hak:"#5b6272",men:"#2a2f45",do:"#3b2b22"},
 kote:"#3a2a22",cuff:"#7a2e22",grill:"#9aa1b3",skin:"#e8c3a0",foot:"#d9a47c",ear:"#dcae88",hair:"#2a211c",tsuka:"#efe6d2",bam:"#d4a85a",bok:"#7a5232",tsuba:"#2b211c",himo:"#c0392b"};
const BASE={rf:.15,lf:-.2,rfx:.1,lfx:-.1,rh:0,lh:1,fk:0,lx:0,ly:1.0,lz:.32,dx:0,dy:.33,dz:.94,yaw:0,f:0,kv:0,sq:0,bend:0,oh:0,ol:0,go:0,ox:0,oz:0};
// ox/oz: Verschiebung der ganzen Figur im eigenen Rahmen (vor der Drehung yaw). Die Figur dreht sich um diesen Punkt,
// so kann sie sich auf der Stelle umdrehen (Uchikomi) oder nach einem Schritt zum Partner wenden (Kihon 5).
function toW(place,p,q){const py=place.yaw,c0=Math.cos(py),s0=Math.sin(py),ox=p.ox||0,oz=p.oz||0,yaw=py+(p.yaw||0),cs=Math.cos(yaw),sn=Math.sin(yaw);
 return v3(place.x+ox*c0+oz*s0+q.x*cs+q.z*sn,q.y,place.z-ox*s0+oz*c0-q.x*sn+q.z*cs)}
// Schwertrichtung. tn (Te-no-uchi, 0…1, setzt poseAt kurz nach dem Treffer): die Hände drücken zusammen,
// die Klinge federt um bis zu 4° nach oben und kommt zurück. Im Treffer selbst ist tn 0, der Treffpunkt bleibt gleich.
function bdir(p){const d=V.norm(v3(p.dx,p.dy,p.dz)),tn=p.tn||0;if(tn<.001)return d;
 const up=V.sub(v3(0,1,0),V.mul(d,d.y)),l=V.len(up);if(l<.05)return d;const a=.07*tn;return V.norm(V.add(V.mul(d,Math.cos(a)),V.mul(up,Math.sin(a)/l)))}
function figure(p,o,prims){
 const W=q=>toW(o.place,p,q),col=o.col;
 const bz=(p.rf+p.lf)/2+.025,bx=(p.rfx+p.lfx)/2;
 const seg=(a,b,r,c,r2)=>prims.push({t:"s",a:W(a),b:W(b),r,r2:r2??r,c});
 const ball=(a,r,c)=>prims.push({t:"b",a:W(a),r,c});
 // Fuß etwa 0,26 m lang: Ferse, Mittelfuß bis zum Ballen, Zehen. h hebt die Ferse an, der Fuß kippt dabei um den Ballen.
 // Schatten: Sohle als Fläche auf dem Boden, blasser, wo der Fuß abhebt (Ferse).
 const foot=(x,z,h,ly=0)=>{const hy0=.035+.075*h+ly,heel=v3(x,hy0+.005,z-.055),ballp=v3(x,.03+ly,z+.075),toe=v3(x,.024+ly,z+.125);
  const ank=v3(x,hy0+.045,z-.035);
  // Fuß als eine Form (Primitiv "f"): Ferse, Spann, Zehen und Knöchel ohne Innenlinien, mit kräftigerem Umriss
  const big=v3(x+(x<bx?.012:-.012),.026+ly,z+.11);
  prims.push({t:"f",c:CL.foot,parts:[[heel,ballp,.034,.038],[ank,ballp,.034,.032],[ballp,toe,.036,.026],[ballp,big,.03,.024],[v3(x,.22+ly,z-.03),ank,.033,.034]].map(([a,b,r,r2])=>({a:W(a),b:W(b),r,r2}))});
  if(o.sh)o.sh.push({pts:[[-.045,-.08],[.045,-.08],[.055,.06],[.045,.15],[-.045,.15],[-.05,.06]].map(([a,b])=>W(v3(x+a*(b<0?1-.4*h:1),0,z+b+(b<0?.04*h:0)))),a:.3-.12*h})};
 if(o.sh){const pts=[];for(let i=0;i<20;i++){const g=i/20*2*Math.PI;pts.push(W(v3(bx+.26*Math.cos(g),0,bz+.2*Math.sin(g))))}o.sh.push({pts,a:.12})}
 foot(p.rfx,p.rf,p.rh,p.ry||0);foot(p.lfx,p.lf,p.lh);
 // sq: Hüfte senkt sich (Hocke), bend: Oberkörper neigt sich um die Hüfte nach vorne
 // Weiter Stand: Hüfte sinkt so weit, dass beide Beine (Hüfte–Knöchel höchstens 0,76 m) den Boden erreichen.
 // Die Hände sinken nicht mit, damit Treffpunkte erhalten bleiben.
 const sq=p.sq||0,legMax=.76,hzMax=Math.max(...[[.09,p.rfx+.02,p.rf],[-.09,p.lfx-.02,p.lf]].map(([hx,fx,fz])=>Math.hypot(fx-bx-hx,fz-bz))),
  hy=Math.min(.95-sq,hzMax<legMax?.27+Math.sqrt(legMax*legMax-hzMax*hzMax):.27),cb=Math.cos(p.bend||0),sb=Math.sin(p.bend||0);
 const U=q=>{const dy=q.y-.95,dz=q.z-bz;return v3(q.x,hy+dy*cb-dz*sb,bz+dz*cb+dy*sb)};
 const useg=(a,b,r,c,r2)=>seg(U(a),U(b),r,c,r2),uball=(a,r,c)=>ball(U(a),r,c),uflat=(a,r,c)=>prims.push({t:"b",a:W(U(a)),r,c,flat:1});
 for(const [hx,fx,fz,sx,fy] of [[.09,p.rfx+.02,p.rf,1,p.ry||0],[-.09,p.lfx-.02,p.lf,-1,0]]){
  // Gezeichnet bis zum Knöchel auf 0,09 m (Ober- und Unterschenkel je 0,43 m, Knie auf etwa 0,5 m Höhe).
  // Die Hüfthöhe hy bleibt davon unberührt, damit Hände, Arme und Abstände gleich bleiben.
  const Hp=v3(bx+hx,hy,bz),A=v3(fx,.09+fy,fz),ll=Math.max(V.len(V.sub(A,Hp))/2+.004,.43*Math.min(1,sq/.12)),K=ik3(Hp,A,ll,ll,v3(sx*(.3+2.5*sq),0,1));
  const Hm=V.add(A,V.mul(V.sub(K,A),-.05));seg(Hp,K,.13,col.hak,.15);prims.push({t:"s",a:W(K),b:W(v3(Hm.x,.2,Hm.z)),r:.15,r2:.19,c:col.hak,flat:1})}
 {const mid=v3(bx,hy-.02,bz),Kf=v3((p.rfx+p.lfx)/2,hy-.3,(p.rf+p.lf)/2+.025);seg(mid,Kf,.14,col.hak,.15);}
 useg(v3(bx-.1,.99,bz-.12),v3(bx+.1,.99,bz-.12),.045,col.hak);
 let TP=null;const PU=(x,y,z)=>W(U(v3(bx+x,y,bz+z))),pc=(a,b,r,r2)=>({a:PU(...a),b:PU(...b),r,r2:r2??r}),lc=shade(col.gi,lum(col.gi)<.4?.22:-.28);
 if(o.armor){useg(v3(bx,.98,bz),v3(bx,1.38,bz),.17,col.gi);useg(v3(bx-.19,1.42,bz),v3(bx+.19,1.42,bz),.07,col.gi)}
 else{
  // Oberkörper ohne Innenlinien (wie der Fuß): Rumpf, schräge Schultern (Nacken zur Schulter abfallend), runde Schultergelenke.
  // Vorne (nur sichtbar, wenn die Brust zur Kamera zeigt): Haut im Ausschnitt und der Kragen des Keikogi, links über rechts.
  // Der Kragen hat die Farbe der Jacke und ist nur an seinen Kanten zu sehen (feine Linien, kein Wulst).
  const ln=pts=>({line:pts.map(q=>PU(...q)),c:lc});
  prims.push({t:"f",c:col.gi,oc:shade(col.gi,-.35),ow:1.2,fwd:V.norm(V.sub(PU(0,1.3,1),PU(0,1.3,0))),
   parts:TP=[pc([0,.98,0],[0,1.3,0],.17),pc([-.055,1.43,0],[-.19,1.415,0],.072,.066),pc([.055,1.43,0],[.19,1.415,0],.072,.066),pc([-.19,1.415,0],[-.19,1.42,0],.072),pc([.19,1.415,0],[.19,1.42,0],.072)],
   deco:[{poly:[[-.05,1.475,.05],[.05,1.475,.05],[.004,1.35,.15]].map(q=>PU(...q)),c:CL.skin},
    ln([[.05,1.475,.05],[.004,1.35,.16]]),ln([[.092,1.455,.07],[.052,1.375,.15],[.03,1.335,.162]]),
    ln([[-.05,1.475,.05],[.004,1.35,.16],[.09,1.15,.17]]),ln([[-.092,1.455,.07],[-.03,1.32,.162],[.046,1.13,.17]])]});
 }
 const H=v3(bx,1.6,bz+.02);
 if(o.armor){
  // Tare: Gürtel und drei Lappen vorne
  useg(v3(bx-.14,.97,bz+.12),v3(bx+.14,.97,bz+.12),.035,col.men);
  for(const x of [-.1,0,.1])useg(v3(bx+x,.95,bz+.14),v3(bx+x*1.1,.8,bz+.17),.045,col.men,.05);
  
  // Dō: gewölbte Platte, oben Mune aus Leder
  useg(v3(bx,1.07,bz+.09),v3(bx,1.26,bz+.11),.16,col.do,.15);
  useg(v3(bx-.07,1.3,bz+.11),v3(bx+.07,1.3,bz+.11),.07,CL.kote);
  uball(H,.13,col.men);uball(v3(bx,1.58,bz+.1),.09,CL.grill);
  for(const y of [1.52,1.57,1.62,1.67])useg(v3(bx-.07,y,bz+.17),v3(bx+.07,y,bz+.17),.007,shade(CL.grill,-.45));

  useg(v3(bx+.15,1.55,bz),v3(bx+.24,1.34,bz+.02),.06,col.men,.07);useg(v3(bx-.15,1.55,bz),v3(bx-.24,1.34,bz+.02),.06,col.men,.07);
  uball(v3(bx,1.62,bz-.12),.025,CL.himo);useg(v3(bx,1.62,bz-.13),v3(bx+.03,1.4,bz-.17),.012,CL.himo);useg(v3(bx,1.62,bz-.13),v3(bx-.04,1.41,bz-.16),.012,CL.himo);
 }else{
  // Kopf: eine Kugel, die Haare sind eine Kappe auf ihr (hinten oben, Haaransatz kurz vor dem Scheitel).
  // Der Rand der Kappe wird als 3D-Kreis auf der Kugel berechnet und im Bild auf die sichtbare Seite geklemmt.
  // Kopf 0,18 m breit, mit Kinn 0,23 m hoch (Scheitel 1,70 m, Kinn 1,48 m)
  {const H=v3(bx,1.61,bz+.02),r=.09,dir=V.norm(v3(0,.75,-.66)),e1=v3(1,0,0),e2=V.cross(dir,e1),TH=f=>1.38+.3*Math.cos(f)**2+.3*Math.max(0,Math.sin(f)),cap=[];
   // TH: Haaransatz über den Ohren und im Nacken tiefer als an der Stirn
   for(let k=0;k<=6;k++)for(let i=0,m=k?32:1;i<m;i++){const f=i/m*2*Math.PI,a=TH(f)*k/6,ca=Math.cos(a),sa=Math.sin(a),
     q=V.add(V.mul(dir,ca),V.add(V.mul(e1,sa*Math.cos(f)),V.mul(e2,sa*Math.sin(f))));cap.push(W(U(V.add(H,V.mul(q,r)))))}
   const C0=W(U(H)),wd=q=>V.norm(V.sub(W(U(V.add(H,q))),C0));
   // Ohren auf Höhe der Kopfmitte, leicht hinten; das abgewandte Ohr liegt hinter dem Kopf und verschwindet
   // Hals, Ohren, Augen und Nase gehören zum Kopf (eine Form, keine Innenlinien)
   const HP=q=>W(U(V.add(H,q)));
   prims.push({t:"h",a:C0,jaw:W(U(v3(bx,1.55,bz+.04))),jr:.07,r,c:CL.skin,hc:CL.hair,cap,capN:32,dir:wd(dir),e1:wd(e1),e2:wd(e2),TH,
    neck:pc([0,1.455,-.008],[0,1.56,0],.05),fwd:V.norm(V.sub(PU(0,1.3,1),PU(0,1.3,0))),torso:TP,ears:[-1,1].map(sx=>HP(v3(sx*.088,-.012,-.008))),eyes:[-1,1].map(sx=>HP(v3(sx*.034,.004,.082))),nose:HP(v3(0,-.024,.091))})}
 }
 // oh: rechte Hand lässt los und hängt seitlich (Sagetō), das Shinai bleibt in der linken Hand.
 // ol: linke Hand lässt los und hängt seitlich. go: Schwert rutscht entlang seiner Achse um go zurück, der Bezugspunkt
 // (lx/ly/lz) liegt dann am Schwert bei go (z. B. am Tsuba): Bokuto in der rechten Hand (go ≈ 0,27, ol 1) oder an der
 // linken Hüfte (Taitō: Griff zeigt nach vorne, Klinge nach hinten, go ≈ 0,27, oh 1).
 const d=bdir(p),Lr=v3(bx+p.lx,p.ly-sq,bz+p.lz),B0=V.sub(Lr,V.mul(d,p.go||0)),at=t=>V.add(B0,V.mul(d,t)),
  R=lerp(at(.24),U(v3(bx+.24,.8,bz+.04)),p.oh||0),L=lerp(Lr,U(v3(bx-.24,.8,bz+.04)),p.ol||0);
 if(o.weapon==="bokuto"){seg(at(-.03),at(.27),.017,CL.bok);ball(at(.28),.03,CL.tsuba);seg(at(.29),at(1.02),.016,CL.bok,.012);}
 else if(o.weapon){seg(at(-.04),at(.3),.019,CL.tsuka);ball(at(.31),.034,CL.tsuba);seg(at(.32),at(1.03),.017,CL.bam,.014);seg(at(.86),at(.89),.02,CL.tsuka);seg(at(1.03),at(1.15),.016,CL.tsuka);}
 for(const [S,Hd,sx] of [[U(v3(bx-.19,1.42,bz)),L,-1],[U(v3(bx+.19,1.42,bz)),R,1]]){
  const E=ik3(S,Hd,ARM,ARM,v3(sx,-1,-.2));
  if(o.armor)seg(S,E,.055,col.gi);else seg(S,E,.064,col.gi,.056);
  // Faust: umfasst den Griff (links am Ende, rechts direkt unter dem Tsuba), länglich entlang der Klinge. Beim Te-no-uchi wird sie kurz etwas kleiner (zusammendrücken).
  const held=sx<0?(p.ol||0)<.5:(p.oh||0)<.5,fr=(o.armor?.052:.037)*(1-.12*(p.tn||0)),fc=o.armor?CL.kote:CL.skin;
  const fist=()=>{if(!held||!o.weapon){ball(Hd,o.armor?.058:.034,fc);return}
   const back=V.norm(V.sub(V.sub(Hd,E),V.mul(d,V.dot(V.sub(Hd,E),d)))),ctr=V.add(Hd,V.mul(back,-.004));
   // dz: die Faust liegt immer vor dem Griff, den sie umschließt
   if(o.armor){prims.push({t:"s",a:W(V.sub(ctr,V.mul(d,.04))),b:W(V.add(ctr,V.mul(d,.04))),r:fr,r2:fr,c:fc,dz:-.06});return}
   // Faust ohne Rüstung, feingliedrig und in Hautfarbe: Handrücken, Finger (um den Griff gelegt, auf der Seite weg vom Unterarm)
   // und Daumen (entlang des Griffs zur Spitze) als eine Form ohne Innenlinien
   const T=(u,v)=>W(V.add(ctr,V.add(V.mul(d,u),V.mul(back,v)))),k=1-.12*(p.tn||0);
   prims.push({t:"k",c:CL.skin,dz:-.1,parts:[{a:T(-.03,-.004),b:T(.03,-.004),r:.027*k,r2:.027*k},{a:T(-.026,.02),b:T(.026,.02),r:.019*k,r2:.019*k},{a:T(.018,-.012),b:T(.05,-.002),r:.012,r2:.01}]})};
  if(o.armor){seg(E,Hd,.055,CL.kote,.05);seg(V.add(E,V.mul(V.sub(Hd,E),.3)),V.add(E,V.mul(V.sub(Hd,E),.5)),.065,CL.cuff);fist()}
  else{seg(V.add(E,V.mul(V.sub(Hd,E),.25)),V.add(E,V.mul(V.sub(Hd,E),.86)),.032,CL.skin,.021);seg(E,V.add(E,V.mul(V.sub(Hd,E),.3)),.06,col.gi);fist()}
 }
 // Zusätzliche Punkte für Prüfwerkzeuge (tools/check-animations.js): Schultern, Hände, Hüften, Knöchel, Kopfmitte, Klingenanfang
 const legs=[[.09,p.rfx+.02,p.rf],[-.09,p.lfx-.02,p.lf]].map(([hx,fx,fz])=>({hip:W(v3(bx+hx,hy,bz)),ank:W(v3(fx,.27,fz))}));
 return{tip:W(at(o.weapon==="bokuto"?1.02:1.15)),mono:W(at(o.weapon==="bokuto"?.9:.97)),R:W(R),head:W(U(v3(bx,1.85,bz))),headC:W(U(v3(bx,1.6,bz+.02))),
  L:W(L),Sl:W(U(v3(bx-.19,1.42,bz))),Sr:W(U(v3(bx+.19,1.42,bz))),legs,blade0:W(at(.3)),chest:W(U(v3(bx,1.25,bz))),belly:W(U(v3(bx,1.0,bz)))};
}
// BOX: Bildausschnitt aller Figurenteile der letzten Szene [x0,y0,x1,y1], z. B. für Vorschaubilder
let BOX=null;
function shade(c,k){const h=c.replace('#','');let r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
 const f=x=>Math.round(k<0?x*(1+k):x+(255-x)*k);return'#'+[f(r),f(g),f(b)].map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('')}
let HID=0;
// Konvexe Hülle (monotone Kette) für die Haarkappe
function lum(c){const h=c.replace('#','');return(.299*parseInt(h.slice(0,2),16)+.587*parseInt(h.slice(2,4),16)+.114*parseInt(h.slice(4,6),16))/255}
function hull2(p){p=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),lo=[],up=[];
 for(const q of p){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}
 for(const q of p.reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}
 return lo.slice(0,-1).concat(up.slice(0,-1))}
function renderPrims(cam,prims){
 const bx=[1e9,1e9,-1e9,-1e9],grow=(x,y,r)=>{bx[0]=Math.min(bx[0],x-r);bx[1]=Math.min(bx[1],y-r);bx[2]=Math.max(bx[2],x+r);bx[3]=Math.max(bx[3],y+r)};
 // comp: mehrere Kapseln als eine Form, erst alle mit Umriss, dann alle Flächen (keine Innenlinien)
 const comp=(parts,c,oc,ow)=>{let zs=0;const caps=parts.map(o=>{const A=cam(o.a),B=cam(o.b),r1=o.r*A.s,r2=o.r2*B.s;grow(A.x,A.y,r1);grow(B.x,B.y,r2);zs+=(A.z+B.z)/2;
    const g=Math.atan2(B.y-A.y,B.x-A.x),nx=-Math.sin(g),ny=Math.cos(g);
    return a=>`<circle cx="${n(A.x)}" cy="${n(A.y)}" r="${n(r1)}" ${a}/><circle cx="${n(B.x)}" cy="${n(B.y)}" r="${n(r2)}" ${a}/><path d="M${n(A.x+nx*r1)} ${n(A.y+ny*r1)}L${n(B.x+nx*r2)} ${n(B.y+ny*r2)}L${n(B.x-nx*r2)} ${n(B.y-ny*r2)}L${n(A.x-nx*r1)} ${n(A.y-ny*r1)}Z" ${a}/>`});
   return{z:zs/parts.length,s:caps.map(f=>f(`fill="${oc}" stroke="${oc}" stroke-width="${ow}" stroke-linejoin="round"`)).join("")+caps.map(f=>f(`fill="${c}"`)).join("")}};
 // Blickrichtung der Kamera (Richtung zunehmender Tiefe) an einem Punkt
 const fdir=C=>{const f0=cam(C).z;return V.norm(v3(cam(V.add(C,v3(.01,0,0))).z-f0,cam(V.add(C,v3(0,.01,0))).z-f0,cam(V.add(C,v3(0,0,.01))).z-f0))};
 const it=prims.map(q=>{if(q.t==="h"){let mk="";const P=cam(q.a),R=q.r*P.s,C=q.a,f=fdir(C);grow(P.x,P.y,R);
   // Haare: sichtbare Flächen der Kappe als Netz (der Haaransatz bleibt rund), auf den Kopfkreis zugeschnitten
   const cp=q.cap.map(v=>{const Q=cam(v);return[Q.x,Q.y,V.dot(V.norm(V.sub(v,C)),f)]}),N=q.capN,id=(k,i)=>k?1+(k-1)*N+(i%N):0,face=[];
   for(let k=0;k<6;k++)for(let i=0;i<N;i++){const ix=k?[id(k,i),id(k+1,i),id(k+1,i+1),id(k,i+1)]:[0,id(1,i),id(1,i+1)];
    if(ix.reduce((a,j)=>a+cp[j][2],0)/ix.length<.3){const Pq=ix.map(j=>cp[j]);let A=0;for(let u=0;u<Pq.length;u++){const a=Pq[u],b=Pq[(u+1)%Pq.length];A+=a[0]*b[1]-b[0]*a[1]}
     // alle Flächen gleich herum, sonst löschen sich überlappende Flächen gegenseitig aus (Löcher)
     if(A<0)Pq.reverse();face.push("M"+Pq.map(v=>n(v[0])+" "+n(v[1])).join("L")+"Z")}}
   // Hals, Kinn und Kopf als eine Form (äußere Tangenten zwischen Kopf- und Kinnkreis)
   const J=cam(q.jaw),JR=q.jr*J.s;grow(J.x,J.y,JR);const oc=shade(q.c,-.35),cc=(x,y,r,a)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${a}/>`;
   const dd=Math.hypot(J.x-P.x,J.y-P.y)||1e-6,ux=(J.x-P.x)/dd,uy=(J.y-P.y)/dd,c=Math.max(-1,Math.min(1,(R-JR)/dd)),sn=Math.sqrt(1-c*c),
    k1=[ux*c-uy*sn,uy*c+ux*sn],k2=[ux*c+uy*sn,uy*c-ux*sn],
    quad=`M${n(P.x+k1[0]*R)} ${n(P.y+k1[1]*R)}L${n(J.x+k1[0]*JR)} ${n(J.y+k1[1]*JR)}L${n(J.x+k2[0]*JR)} ${n(J.y+k2[1]*JR)}L${n(P.x+k2[0]*R)} ${n(P.y+k2[1]*R)}Z`,
    NA=cam(q.neck.a),NB=cam(q.neck.b),nr1=q.neck.r*NA.s,nr2=q.neck.r*NB.s,ng=Math.atan2(NB.y-NA.y,NB.x-NA.x),nx=-Math.sin(ng),ny=Math.cos(ng),
    neck=a=>cc(NA.x,NA.y,nr1,a)+cc(NB.x,NB.y,nr2,a)+`<path d="M${n(NA.x+nx*nr1)} ${n(NA.y+ny*nr1)}L${n(NB.x+nx*nr2)} ${n(NB.y+ny*nr2)}L${n(NB.x-nx*nr2)} ${n(NB.y-ny*nr2)}L${n(NA.x-nx*nr1)} ${n(NA.y-ny*nr1)}Z" ${a}/>`,
    low=a=>neck(a)+cc(J.x,J.y,JR,a)+`<path d="${quad}" ${a}/>`,
    shape=a=>(mk?`<g mask="url(#${mk})">${low(a)}</g>`:low(a))+ears.replaceAll("FILL",a)+cc(P.x,P.y,R,a);
   // Kragen im Nacken: Teile hinter dem Hals vor dem Kopf zeichnen, Teile davor danach
   // Von hinten gesehen liegt der Kopf in der Reihenfolge hinter dem Rumpf: Die Jacke verdeckt den Halsansatz (durchgehend
   // Jackenfarbe im Nacken). Ein eigener Kragenring wirkte wie eine Wurst und ploppte je nach Blickwinkel auf.
   const bk=V.dot(q.fwd,f)>.35;let mdef="";
   // Von hinten: Hals und Kinn nur dort zeichnen, wo die Jacke nicht davorliegt (Maske aus dem Umriss des Oberkörpers)
   if(bk&&q.torso){mk="nm"+(++HID);mdef=`<mask id="${mk}" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><rect x="-2000" y="-2000" width="5000" height="5000" fill="#fff"/>${comp(q.torso,"#000","#000",0).s}</mask>`}
   const vis=v=>V.dot(V.norm(V.sub(v,C)),f);let feat="";
   // Ohren gehören zur Form (stehen am Umriss etwas ab), die zugewandte Ohrmuschel bekommt innen einen dunkleren Fleck
   let ears="";for(const e of q.ears){const d=vis(e);if(d<.12){const E=cam(e),w=Math.max(.4,Math.min(1,.3-d)),el=`<ellipse cx="${n(E.x)}" cy="${n(E.y)}" rx="${n(.014*E.s*w)}" ry="${n(.021*E.s)}" `;ears+=el+`FILL/>`;
     // zugewandtes Ohr liegt über den Haaren
     if(d<0)feat+=el+`fill="${q.c}" stroke="${oc}" stroke-width=".8"/><ellipse cx="${n(E.x)}" cy="${n(E.y+.002*E.s)}" rx="${n(.007*E.s*w)}" ry="${n(.011*E.s)}" fill="${CL.ear}"/>`}}
   for(const e of q.eyes){const d=vis(e);if(d<-.2){const E=cam(e);feat+=`<ellipse cx="${n(E.x)}" cy="${n(E.y)}" rx="${n(.0065*E.s*Math.max(.35,Math.min(1,-d*1.3)))}" ry="${n(.0095*E.s)}" fill="${CL.hair}"/>`}}
   // Nase nur als kleine Beule am Umriss (Teil der Form), von vorne unsichtbar
   {const d=vis(q.nose);if(d<.25&&d>-.45){const E=cam(q.nose);ears+=`<circle cx="${n(E.x)}" cy="${n(E.y)}" r="${n(.012*E.s)}" FILL/>`}}
   return{z:P.z-q.r*.8,s:mdef+shape(`fill="${oc}" stroke="${oc}" stroke-width="1.2" stroke-linejoin="round"`)+shape(`fill="${q.c}"`)+
    (face.length?`<clipPath id="hc${++HID}"><circle cx="${n(P.x)}" cy="${n(P.y)}" r="${n(R)}"/></clipPath><path clip-path="url(#hc${HID})" d="${face.join("")}" fill="${q.hc}" stroke="${q.hc}" stroke-width=".6" stroke-linejoin="round"/>`:"")+feat}}
  if(q.t==="k"){const r=comp(q.parts,q.c,shade(q.c,-.35),1.2);r.z+=q.dz;return r}
  if(q.t==="f"){const r=comp(q.parts,q.c,q.oc||shade(q.c,-.45),q.ow||1.6);
   // deco: Kragen und Haut vorne, nur wenn die Brust zur Kamera zeigt
   const fd=q.deco?V.dot(q.fwd,fdir(q.parts[0].a)):1;
   // Ausschnitt und Kanten des Kragens blenden zur Seitenansicht hin aus (sonst bündeln sie sich am Rand zu Streifen)
   if(fd<.15)for(const d of q.deco){if(fd>-.25)continue;const op=n(Math.min(1,(-.25-fd)*3));const P=d.poly||d.line,Q=P.map(cam),pth="M"+Q.map(v=>n(v.x)+" "+n(v.y)).join("L");
    if(d.poly)r.s+=`<path d="${pth}Z" fill="${d.c}" stroke="${shade(d.c,-.35)}" stroke-width=".8" stroke-linejoin="round" opacity="${op}"/>`;
    else r.s+=`<path d="${pth}" fill="none" stroke="${d.c}" stroke-width="${n(Math.max(.7,.0045*Q[0].s))}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`}
   return r}
  if(q.t==="b"){const P=cam(q.a),r=q.r*P.s;grow(P.x,P.y,r);return{z:P.z+(q.dz||0),s:`<circle cx="${n(P.x)}" cy="${n(P.y)}" r="${n(r)}" fill="${q.c}"${r>2.5?` stroke="${shade(q.c,-.35)}" stroke-width=".6"`:""}/>`+(r>5&&!q.flat?`<circle cx="${n(P.x-r*.3)}" cy="${n(P.y-r*.35)}" r="${n(r*.35)}" fill="${shade(q.c,.2)}" opacity=".6"/>`:"")}}
  const A=cam(q.a),B=cam(q.b),z=(A.z+B.z)/2+(q.dz||0),r1=q.r*A.s,r2=q.r2*B.s;grow(A.x,A.y,r1);grow(B.x,B.y,r2);
  if(Math.abs(r1-r2)<.6){const w=r1+r2,ol=w>3?`<path d="M${n(A.x)} ${n(A.y)}L${n(B.x)} ${n(B.y)}" stroke="${shade(q.c,-.35)}" stroke-width="${n(w+1.2)}" stroke-linecap="round"/>`:"";
   const g=Math.atan2(B.y-A.y,B.x-A.x),ox=Math.sin(g)*w*.22,oy=-Math.cos(g)*w*.22,sg=oy<0?1:-1;
   const hl=w>5?`<path d="M${n(A.x+sg*ox)} ${n(A.y+sg*oy)}L${n(B.x+sg*ox)} ${n(B.y+sg*oy)}" stroke="${shade(q.c,.18)}" stroke-width="${n(w*.3)}" stroke-linecap="round" opacity=".7"/>`:"";
   return{z,s:ol+`<path d="M${n(A.x)} ${n(A.y)}L${n(B.x)} ${n(B.y)}" stroke="${q.c}" stroke-width="${n(w)}" stroke-linecap="round"/>`+hl}};
  const g=Math.atan2(B.y-A.y,B.x-A.x),nx=-Math.sin(g),ny=Math.cos(g);
  return{z,s:`<path d="M${n(A.x+nx*r1)} ${n(A.y+ny*r1)}L${n(B.x+nx*r2)} ${n(B.y+ny*r2)}L${n(B.x-nx*r2)} ${n(B.y-ny*r2)}L${n(A.x-nx*r1)} ${n(A.y-ny*r1)}Z" fill="${q.c}" stroke="${shade(q.c,-.35)}" stroke-width=".6"/><circle cx="${n(A.x)}" cy="${n(A.y)}" r="${n(r1)}" fill="${q.c}"/>${q.flat?`<path d="M${n(A.x)} ${n(A.y)}L${n((B.x*2+A.x)/3)} ${n((B.y*2+A.y)/3)}" stroke="${shade(q.c,-.25)}" stroke-width="1"/>`:`<circle cx="${n(B.x)}" cy="${n(B.y)}" r="${n(r2)}" fill="${q.c}"/>`}`}});
 BOX=bx;it.sort((a,b)=>b.z-a.z);return it.map(i=>i.s).join("")}
function lastBox(){return BOX}
// Farben der Bühne (nur noch hell; setStage bleibt für die Werkzeuge)
const STAGES={light:{wall:"#efe6d4",floor:"#e0cfac",grid:"#d2bd92",label:"#3d3d3a",halo:"#efe6d4",shadow:"#5a4320",trail:"#8794b8"}};
let ST=STAGES.light;function setStage(t){ST=STAGES[t]||STAGES.light}
function floor(cam){const ls=[];for(let x=-5;x<=5.01;x+=.5){const a=cam(v3(x,0,-4)),b=cam(v3(x,0,6));ls.push(`M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}`)}for(let z=-4;z<=6.01;z+=.5){const a=cam(v3(-5,0,z)),b=cam(v3(5,0,z));ls.push(`M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}`)}
 const hz=cam(cam.far).y;
 // Wand und Boden breiter als das Bild, damit die App den Ausschnitt seitlich erweitern kann (fitStage)
 return `<rect x="-600" y="-600" width="1580" height="1600" fill="${ST.wall}"/><rect x="-600" y="${n(Math.max(-600,hz))}" width="1580" height="1600" fill="${ST.floor}"/><path d="${ls.join("")}" stroke="${ST.grid}" stroke-width="1"/>`}
// helpers for poses
// Arme: Ober- und Unterarm je 0,34 m (Schulter bis Griff 0,68 m bei 1,7 m Körpergröße)
const ARM=.34,REACH=.66;
// reach: zieht die Hände (lx/ly/lz, relativ zur Hüfte) so weit zur Schulter, dass beide Hände erreichbar sind.
// Die Schwertrichtung bleibt gleich. Rechte Hand sitzt 0,24 m vor der linken auf dem Griff.
function reach(h){const d=V.norm(v3(h.dx,h.dy,h.dz));let L=v3(h.lx,h.ly,h.lz);const Sr=v3(.19,1.42,0),Sl=v3(-.19,1.42,0);
 for(let i=0;i<40;i++){const R=V.add(L,V.mul(d,.24)),er=V.len(V.sub(R,Sr))-REACH,el=V.len(V.sub(L,Sl))-REACH;
  if(er<=0&&el<=0)break;if(er>0)L=V.add(L,V.mul(V.norm(V.sub(Sr,R)),er*.6+.002));if(el>0)L=V.add(L,V.mul(V.norm(V.sub(Sl,L)),el*.6+.002))}
 return{...h,lx:+L.x.toFixed(3),ly:+L.y.toFixed(3),lz:+L.z.toFixed(3)}}
function aim(T,hand0,len,extra){
 // Hände erreichbar machen: Richtung zum Ziel schätzen, Hände nachziehen, dann Schritt berechnen
 let hand=hand0;for(let i=0;i<3;i++){const dx0=T.x-hand.lx,dy0=T.y-hand.ly,hz0=Math.sqrt(Math.max(len*len-dx0*dx0-dy0*dy0,.01));const r=reach({...hand,dx:dx0,dy:dy0,dz:hz0});hand={lx:r.lx,ly:r.ly,lz:r.lz}}
 const dx=T.x-hand.lx,dy=T.y-hand.ly,hz=Math.sqrt(Math.max(len*len-dx*dx-dy*dy,.01));
 const s=T.z-hand.lz-hz;const d=V.norm(v3(dx,dy,hz));return{rf:.15+s,lf:-.2+s,...hand,dx:d.x,dy:d.y,dz:d.z,...(extra||{})}}
// Okuri-ashi-Schlag mit Ziel: Im Treffer steht der rechte Fuß L/2 weiter vorne, der linke L/2 weiter hinten als in h.
// Körpermitte und Hände bleiben, die Spitze trifft, und der rechte Fuß setzt mit dem Treffer auf. Danach zieht der
// linke Fuß nach (fol), der Körper rückt L/2 vor, die Hände gehen um L/2 zurück (Spitze bleibt am Ziel). end = Stand danach.
function lunge(h,L){L=L??.2;const end={...h,rf:h.rf+L/2,lf:h.lf+L/2,lz:h.lz-L/2,f:0};
 return{hit:{...h,rf:h.rf+L/2,lf:h.lf-L/2},fol:{rf:end.rf,lf:end.lf,lz:end.lz,f:0},end}}
function merge(a,b){if(typeof b!=="object"||b===null)return b;const o={...a};for(const k in b)o[k]=(typeof b[k]==="object"&&b[k]!==null)?merge(a[k]||{},b[k]):b[k];return o}
// Schritt: [dauer_ms, patch, beschriftung, ausruf, durchgang]. Ist durchgang gesetzt, ist die Pose nur ein Wegpunkt: Die Bewegung bremst dort nicht ab.
function seq(base,steps){let c=base;const fr=[{d:0,p:base,c:""}];for(const [d,pt,cap,ki,w] of steps){c=merge(c,pt);fr.push({d,p:c,c:cap||"",ki:ki||"",w:!!w})}return fr}
function lerp(a,b,t){if(typeof a==="number")return a+((b===undefined?a:b)-a)*t;const o={};for(const k in a)o[k]=lerp(a[k],b?b[k]:undefined,t);return o}
const Ez=t=>t<.5?2*t*t:1-((-2*t+2)**2)/2;
// Abbremsen nur an echten Haltepunkten, an Wegpunkten (w) läuft die Bewegung mit Schwung durch
// Schlag nach einem Wegpunkt (hit): läuft mit Schwung an und beschleunigt trotzdem bis in den Treffer.
const ease=(t,w0,w1,hit)=>hit&&w0?.4*t+.6*t*t:w0&&w1?t:w1?t*t:w0?1-(1-t)*(1-t):Ez(t);
// Schwertrichtung per Winkel mischen statt als Vektor: gleichmäßiges Drehen, gleicher Weg
function slerpDir(a,b,t){const A=V.norm(v3(a.dx,a.dy,a.dz)),B=V.norm(v3(b.dx,b.dy,b.dz)),c=Math.max(-1,Math.min(1,V.dot(A,B)));
 if(c>.9995)return null;const g=Math.acos(c),s=Math.sin(g),r=V.add(V.mul(A,Math.sin((1-t)*g)/s),V.mul(B,Math.sin(t*g)/s));return{dx:r.x,dy:r.y,dz:r.z}}
// Bewegen sich beide Füße, tritt der Fuß in Bewegungsrichtung zuerst (0–65 % der Zeit), der andere folgt (35–100 %).
// So schreitet die Figur, statt zu gleiten. Am Ende stehen beide Füße wie vorher am Ziel, Treffpunkte bleiben gleich.
const RF=["rf","rfx","rh"],LF=["lf","lfx","lh"];
function stepFeet(q,a,b,u){
 const mr=Math.hypot(b.rf-a.rf,b.rfx-a.rfx),ml=Math.hypot(b.lf-a.lf,b.lfx-a.lfx);if(mr<.03||ml<.03)return;
 const mz=(b.rf+b.lf)-(a.rf+a.lf),mx=(b.rfx+b.lfx)-(a.rfx+a.lfx);if(Math.hypot(mz,mx)<.04)return;
 // Bei langen Schritten (> 0,45 m) zieht der hintere Fuß früher nach, sonst wird der Stand unnatürlich breit
 const lng=Math.hypot(mz,mx)/2>.45,a1=lng?.55:.65,b0=lng?.12:.35;
 const rLead=mz*(a.rf-a.lf)+mx*(a.rfx-a.lfx)>=0,eL=Ez(Math.min(1,u/a1)),eT=Ez(Math.max(0,(u-b0)/(1-b0)));
 for(const f of rLead?RF:LF)q[f]=lerp(a[f],b[f],eL);for(const f of rLead?LF:RF)q[f]=lerp(a[f],b[f],eT)}
// Im Schlagabschnitt (hit) laufen die Füße mit dem Schlag: Der rechte Fuß setzt im Moment des Treffers auf
// (Ki-ken-tai-itchi), statt wie beim Schreiten schon nach 65 % der Zeit. Der linke Fuß bleibt dafür in der
// Trefferpose zurück und zieht im nächsten Abschnitt nach (siehe lunge).
// Ausruf im Bild (kv) und Trefferblitz (f) erscheinen erst in den letzten 10 % des Schlags, also mit dem Treffer.
// Im Schlag (Ki-ken-tai-itchi): Der vordere Fuß läuft weich an (2u²−u³) und setzt im Moment des Treffers mit Schwung auf
// (Fumikomi), während das Schwert bis in den Treffer beschleunigt. Kommt der Schlag aus einem Wegpunkt, läuft der Fuß mit
// derselben Kurve wie die Klinge weiter (kein Stocken). Der hintere Fuß drückt erst ab und rutscht ab 30 % der Zeit nach
// (bei langem Weg über 0,5 m schon ab 10 %, sonst wird er zu schnell). Beim Schlag im Rückwärtsgehen (Hiki-waza)
// bleibt der Körper bis kurz vor dem Treffer beim Partner, damit die Klinge frei an ihm vorbeikommt.
// Macht ein Fuß nur einen kleinen Rest (unter einem Viertel des Wegs des anderen, z. B. Hiki-dō: links ist schon beim
// Ausholen zurückgetreten), laufen beide Füße mit dem Schlag und setzen im Treffer auf, statt dass der große Schritt vorher ausläuft.
function hitFeet(q,a,b,u,e0,ts){const mz=(b.rf+b.lf)-(a.rf+a.lf),dr=Math.abs(b.rf-a.rf),dl=Math.abs(b.lf-a.lf),both=dr>=.03&&dl>=.03&&Math.min(dr,dl)>=.25*Math.max(dr,dl);
 const part=dr>=.03&&dl>=.03&&!both,lead=mz>=0?RF:LF,trail=mz>=0?LF:RF,eL=e0!=null?(part&&mz<0?u**1.4:e0):mz>=0?2*u*u-u*u*u:part?u**1.4:u*u,t0=Math.abs(b.lf-a.lf)>.5?.1:.3,eT=both?(ts?Math.max(0,(u-t0)/(1-t0))**1.6:Ez(Math.max(0,(u-t0)/(1-t0)))):eL;
 for(const f of lead)q[f]=lerp(a[f],b[f],eL);for(const f of trail)q[f]=lerp(a[f],b[f],eT);
 // Fumikomi (fk in der Trefferpose): Der rechte Fuß hebt leicht ab, fliegt flach nach vorne und setzt im Treffer flach auf.
 // Höhe nach Schrittlänge (höchstens 7 cm), Abheben früh, Aufsetzen steil (Stampfen). Ändert keine Treffpunkte.
 if(b.fk&&mz>0){const dz=b.rf-a.rf,H=Math.min(.07,.03+.08*dz);if(dz>.05){q.ry=H*Math.sin(Math.PI*u**.75);q.rh=0}}}
// Handgelenk-Einschnappen: Im Schlag laufen die Hände etwas voraus (eh = e + WS·sin(πe)) und werden zum Treffer hin
// langsamer, die Klinge dreht mit voller Geschwindigkeit weiter. In den letzten Momenten klappt die Klinge also über
// die Handgelenke auf das Ziel. Anfang und Ende bleiben gleich (Treffpunkte unverändert). Nicht bei Tsuki, Kiai und
// Hiki-waza (Schlag im Rückwärtsgehen, sonst streift die Klinge den Partner).
const WS=.15;
function mix(a,b,u,w0,w1,hit,sl){const e=sl?herm(u,sl[0],sl[1]):ease(u,w0,w1,hit),q=lerp(a,b,e);
 if(hit&&hit!=="Tsuki!"&&hit!=="Yaaa!"){const eh=Math.min(1,e+WS*Math.sin(Math.PI*Math.max(0,Math.min(1,e))));for(const k in q)if(q[k]&&b[k]&&q[k].lx!==undefined&&b[k].rf+b[k].lf>=a[k].rf+a[k].lf-.01)for(const f of ['lx','ly','lz'])q[k][f]=lerp(a[k][f],b[k][f],eh)}
 for(const k in q)if(q[k]&&q[k].dx!==undefined&&b[k]){const d=slerpDir(a[k],b[k],e);if(d)Object.assign(q[k],d);if(hit){hitFeet(q[k],a[k],b[k],u,w0?e:null,hit==="Tsuki!");const h=Math.max(0,(u-.9)/.1);for(const f of ['kv','f'])if(b[k][f]>a[k][f])q[k][f]=a[k][f]+(b[k][f]-a[k][f])*h}else stepFeet(q[k],a[k],b[k],u)}return q}
// Schläge (Abschnitt mit ausruf) beschleunigen bis in den Treffer und stoppen dort hart (Tenouchi),
// statt vorher abzubremsen. So ist der Treffer im Bild ein klarer Moment, auf den Ruf und Zahl passen.
// Geschwindigkeit an Wegpunkten stetig: Jeder Abschnitt läuft als kubische Kurve (Hermite), deren Anfangs- und
// Endsteigung aus der Bewegung der Nachbarabschnitte folgt. Am Wegpunkt gilt die mittlere Geschwindigkeit beider
// Abschnitte, an Haltepunkten 0, im Treffer das Doppelte des Mittels (Beschleunigung bis in den Treffer).
function poseDist(a,b){let m=0;for(const k in b){const x=a[k],y=b[k];if(!x||!y||y.dx===undefined)continue;
 const ang=Math.acos(Math.max(-1,Math.min(1,(x.dx*y.dx+x.dy*y.dy+x.dz*y.dz)/(Math.hypot(x.dx,x.dy,x.dz)*Math.hypot(y.dx,y.dy,y.dz)||1))));
 const d=ang*.9+Math.hypot(x.lx-y.lx,x.ly-y.ly,x.lz-y.lz)+.5*Math.hypot(x.rf-y.rf,x.lf-y.lf)+.5*Math.hypot((x.ox||0)-(y.ox||0),(x.oz||0)-(y.oz||0))+.6*Math.abs((x.yaw||0)-(y.yaw||0));if(d>m)m=d}return m}
function slopes(fr){if(fr._sl)return fr._sl;const n=fr.length,D=[0],S=[0],V=new Array(n).fill(0),sl=[null];
 for(let i=1;i<n;i++){D[i]=poseDist(fr[i-1].p,fr[i].p);S[i]=fr[i].d>1?D[i]/fr[i].d:0}
 for(let i=1;i<n;i++){if(fr[i].d<=1)continue;
  if(fr[i].ki&&!fr[i].w)V[i]=2*S[i];else if(fr[i].w&&i+1<n&&fr[i+1].d>1)V[i]=(D[i]+D[i+1])/(fr[i].d+fr[i+1].d)}
 for(let i=1;i<n;i++){const T=fr[i].d,d=D[i];if(T<=1||d<1e-4){sl[i]=null;continue}
  const v0=fr[i-1].ki&&!fr[i-1].w||fr[i-1].d<=1&&i>1?0:V[i-1],c=x=>Math.max(0,Math.min(3,x));sl[i]=[c(v0*T/d),c(V[i]*T/d)]}
 return fr._sl=sl}
const herm=(t,m0,m1)=>(t*t*t-2*t*t+t)*m0+(-2*t*t*t+3*t*t)+(t*t*t-t*t)*m1;
// Te-no-uchi: in den ersten TND ms nach einem Schlag (bei kürzerem Folgeabschnitt in dessen Dauer, ab 60 ms) (nicht bei Tsuki und Kiai) steigt tn von 0 auf 1 und fällt wieder
const TND=160;
function poseAt(fr,t){const tot=fr.reduce((s,f)=>s+f.d,0);let tm=t%tot,ci=1,kw="";
 for(let i=1;i<fr.length;i++){if(fr[i].c)ci=i;if(fr[i].ki)kw=fr[i].ki;if(tm<=fr[i].d){let p=mix(fr[i-1].p,fr[i].p,tm/fr[i].d,fr[i-1].w,fr[i].w||!!fr[i].ki,fr[i].ki||false,slopes(fr)[i]);
  const pk=fr[i-1].ki;const T=Math.min(TND,fr[i].d);if(pk&&pk!=="Tsuki!"&&pk!=="Yaaa!"&&!fr[i].ki&&tm<T&&T>=60&&p.k)p={...p,k:{...p.k,tn:Math.sin(Math.PI*tm/T)**2}};
  return{p,c:ci,kw,seg:i}}tm-=fr[i].d}
 return{p:fr[fr.length-1].p,c:ci,kw}}
const ME={x:0,z:0,yaw:0};
const UP={lx:0,ly:1.78,lz:.08,dx:0,dy:.72,dz:-.69};
const KH={lx:0,ly:1.0,lz:.32,dx:0,dy:.33,dz:.94};
const C=(e,t,f)=>({e,t,f});
// ---------- exercises ----------
// Ohne Rüstung (Keikogi und Hakama): Im 6. und 5. Kyu wird ohne Rüstung geprüft, sie ist erst ab dem 4. Kyu Pflicht.
// Auch die Partner (Sayu-Men, Ki-ken-tai-itchi, Rei, Kiai) tragen keine Rüstung (auf Wunsch).
const SOLO=[{key:"k",place:ME,col:CL.me,armor:false,weapon:"shinai"}];
const camSide=C(v3(2.5,1.5,.3),v3(0,.75,.35),330),camBack=C(v3(1.4,1.9,-2.1),v3(0,1.05,.6),330),camFeet=C(v3(1.4,2.7,-1.6),v3(0,.35,.45),360),camFrontS=C(v3(-1.3,1.7,3.0),v3(0,1.0,.4),330);
const B=BASE;
function solo(steps,base){return seq({k:base||B},steps.map(([d,pt,c,ki,w])=>[d,{k:pt},c,ki,w]))}
const EX={};
// Ein Schritt vor und zurück (Suri-ashi, Basics)
const OKURI1=[[380,{rf:.45},"Rechter Fuß gleitet vor"],[250,{lf:.1},"Linker zieht sofort nach"],[500,{},"Grundstellung"],
 [380,{lf:-.2},"Linker Fuß gleitet zurück"],[250,{rf:.15},"Rechter zieht nach"],[600,{},"Grundstellung"]];
// Prüfung: eine Bahn. Die Figur startet um die halbe Strecke versetzt (oz), damit die Bahn mittig im Bild liegt.
// Kameras weiter weg als sonst, damit die ganze Bahn ins Bild passt.
const camLaneSide=C(v3(4.4,1.6,0),v3(0,.6,0),330),camLaneBack=C(v3(1.6,2.9,-3.4),v3(0,.3,0),330);
const OKN=5,OKS=.3,OKD=OKN*OKS;
function okLane(){const o=[[400,{},"Chūdan-no-kamae"]];for(let i=1;i<=OKN;i++)o.push([300,{rf:.15+i*OKS},i===1?"Okuri-ashi vorwärts: rechter Fuß gleitet vor":""],[220,{lf:-.2+i*OKS},i===1?"Linker zieht sofort nach":""]);
 o.push([500,{},"Halten"]);for(let i=OKN-1;i>=0;i--)o.push([300,{lf:-.2+i*OKS},i===OKN-1?"Rückwärts: linker Fuß gleitet zurück":""],[220,{rf:.15+i*OKS},i===OKN-1?"Rechter zieht nach":""]);
 o.push([500,{},"Grundstellung"]);return o}
EX.okuri={prints:true,figs:SOLO,cams:[["Von der Seite",camLaneSide],["Schräg von hinten",camLaneBack]],fr:solo(okLane(),{...B,oz:-OKD/2})};
// Geprüft wird nur vorwärts: eine Bahn mit sechs Schritten, kurz halten, dann Schnitt zurück an den Start (kein Rückwärtsgehen)
const AYN=6,AYS=.35;
function ayLane(){const o=[[400,{},"Chūdan-no-kamae"]];let r=.15,l=-.2;
 for(let i=0;i<AYN;i++){const left=i%2===0;if(left){l=r+AYS;o.push([500,{lf:l,lh:0,rh:1},i?"":"Linker Fuß geht am rechten vorbei"])}else{r=l+AYS;o.push([500,{rf:r,rh:0,lh:1},i===1?"Rechter geht vorbei":""])}}
 o.push([700,{},"Halten, wieder im Kamae (rechter Fuß vorne)"],[1,{rf:.15,lf:-.2,rh:0,lh:1},"Zurück an den Start"],[300,{},""]);return o}
const AYD=(AYN)*AYS;
EX.ayumi={prints:true,figs:SOLO,cams:[["Von der Seite",camLaneSide],["Schräg von hinten",camLaneBack]],fr:solo(ayLane(),{...B,oz:-AYD/2})};
EX.hiraki={prints:true,figs:SOLO,cams:[["Schräg von hinten",camFeet],["Von vorne",camFrontS]],fr:solo([
 [500,{rfx:.42,rf:.42},"Rechter Fuß schräg nach rechts vorne"],[400,{lfx:.24,lf:.1,yaw:-.5},"Linker zieht nach, Körper dreht zur Mitte"],[500,{},""],
 [700,{rfx:.1,rf:.15,lfx:-.1,lf:-.2,yaw:0},"Zurück"],
 // Nach links führt der linke Fuß und bleibt vorne, der rechte wird zum hinteren Fuß (kendo-guide.com, Footwork: Hiraki-ashi)
 [500,{lfx:-.42,lf:.42},"Linker Fuß schräg nach links vorne"],[400,{rfx:-.24,rf:.1,yaw:.5},"Rechter zieht nach und bleibt hinten, Körper dreht zur Mitte"],[500,{},""],
 [700,{rfx:.1,rf:.15,lfx:-.1,lf:-.2,yaw:0},"Zurück"]])};
// Spitze endet auf Kopfhöhe des gedachten Gegners (~1,6 m)
const SHO=reach({lx:0,ly:1.4,lz:.45,dx:0,dy:.17,dz:1});
EX.shomen={figs:SOLO,cams:[["Schräg von hinten",camBack],["Von der Seite",camSide]],fr:solo([
 [700,UP,"Ausholen: Hände über die Stirn, Shinai etwa 45° nach hinten"],
 [250,{...SHO,rf:.45,kv:1},"Men! Rechter Fuß gleitet vor, Arme strecken sich","Men!"],[120,{dy:.13},"Handgelenke stoppen den Schlag auf Kopfhöhe"],
 [220,{lf:.1},"Linker Fuß zieht sofort nach"],[350,{},"Kurz halten"],
 [700,{...UP,lf:-.2,kv:0},"Ausholen, linker Fuß gleitet zurück"],
 [250,{...SHO,rf:.15,kv:1},"Men! Rechter Fuß folgt zurück","Men!"],[120,{dy:.13},"Handgelenke stoppen den Schlag"],[350,{},"Kurz halten"],
 [800,{...KH,kv:0},"Zurück in Chudan-Kamae"]])};
const JUP={lx:0,ly:1.76,lz:-.02,dx:0,dy:-.55,dz:-.83},JDN=reach({lx:0,ly:.92,lz:.5,dx:0,dy:-.58,dz:.815}); // Spitze endet auf Kniehöhe (~0,45 m)
// Zwischenpose: Spitze kommt über den Kopf nach vorne. Ohne sie würde die Interpolation das Shinai unten durch den Körper schwingen.
const JMID={lx:0,ly:1.78,lz:.2,dx:0,dy:.8,dz:.6};
EX.joge={figs:SOLO,cams:[["Von der Seite",camSide],["Schräg von hinten",camBack]],fr:solo([
 [250,JMID,"Shinai steigt vorne nach oben","",1],[450,JUP,"Weit ausholen, bis die Spitze fast den Rücken berührt"],[320,{...JMID,rf:.3},"Spitze kommt über den Kopf nach vorne","",1],[180,{...JDN,rf:.45,kv:1},"Großer Bogen nach vorne unten, bis Kniehöhe. Rechter Fuß vor","#"],
 [280,{lf:.1},"Linker zieht nach"],[300,{},""],
 [250,{...JMID,lf:-.05,kv:0},"Shinai steigt vorne nach oben","",1],[450,{...JUP,lf:-.2},"Weit ausholen, linker Fuß zurück"],[320,{...JMID,rf:.3},"Spitze über den Kopf nach vorne","",1],[180,{...JDN,rf:.15,kv:1},"Bogen nach unten, rechter Fuß folgt zurück","#"],[450,{},""],
 [1000,{...KH,kv:0},"Chudan-Kamae"]])};
// Naname-buri mit Hiraki-ashi, wie im Verein des Nutzers: auf der Stelle, die Füße wechseln sich bei jedem Schlag ab,
// die Hüfte dreht mit. Erster Schlag nach links (von rechts oben), dabei rechter Fuß vorne und Drehung nach links.
// Nächster Schlag nach rechts (von links oben), dabei linker Fuß vorne und Drehung nach rechts. Ausholen weit wie bei Joge-buri,
// Schnitt etwa 45° bis Kniehöhe.
const NTR={lx:.06,ly:1.7,lz:.18,dx:.55,dy:.7,dz:.45},NTL={lx:-.06,ly:1.7,lz:.18,dx:-.55,dy:.7,dz:.45};
const NCR=reach({lx:0,ly:.95,lz:.48,dx:.25,dy:-.55,dz:.7}),NCL=reach({lx:0,ly:.95,lz:.48,dx:-.3,dy:-.55,dz:.7});
const NR={rfx:.12,rf:.2,lfx:-.12,lf:-.18,yaw:-.45},NL={lfx:-.12,lf:.2,rfx:.12,rf:-.18,yaw:.45},NMID={rf:.01,lf:.01,yaw:0};
EX.naname={prints:true,figs:SOLO,cams:[["Schräg von vorne",C(v3(2.0,2.2,2.6),v3(0,1.0,.2),300)],["Schräg von hinten",C(v3(-1.5,2.6,-1.9),v3(.05,.8,.25),290)]],fr:solo([
 [250,JMID,"Shinai steigt vorne nach oben","",1],[450,JUP,"Weit ausholen wie bei Joge-buri"],
 [300,NTR,"Hände drehen, Shinai kippt nach rechts","",1],
 [200,{...NCR,...NR,kv:1},"Schlag nach links bis Kniehöhe, rechter Fuß vorne, Hüfte dreht nach links","#"],[350,{},""],
 [250,{...JMID,kv:0},"Shinai steigt vorne nach oben","",1],[450,JUP,"Weit ausholen"],
 [300,{...NTL,...NMID},"Shinai kippt nach links, die Füße beginnen zu wechseln","",1],
 [200,{...NCL,...NL,kv:1},"Schlag nach rechts bis Kniehöhe, linker Fuß vorne, Hüfte dreht nach rechts","#"],[350,{},""],
 [250,{...JMID,kv:0},"Shinai steigt vorne nach oben","",1],[450,JUP,"Weit ausholen"],
 [300,{...NTR,...NMID},"Shinai kippt nach rechts, Füße wechseln","",1],
 [200,{...NCR,...NR,kv:1},"Schlag nach links, rechter Fuß vorne","#"],[350,{},""],
 [250,{...JMID,kv:0},"Shinai steigt vorne nach oben","",1],[450,JUP,"Weit ausholen"],
 [300,{...NTL,...NMID},"Shinai kippt nach links, Füße wechseln","",1],
 [200,{...NCL,...NL,kv:1},"Schlag nach rechts, linker Fuß vorne","#"],[450,{},""],
 [600,{...reach(KH),kv:0},"Chūdan-no-kamae"],[600,{rfx:.1,rf:.15,lfx:-.1,lf:-.2,yaw:0},"Rechter Fuß wieder vorne"],[400,{},""]])};
// Sayu with partner
const OPs={x:0,z:1.75,yaw:Math.PI},MU=.18;
const OPP={...B,...reach({lx:.05,ly:.95,lz:.25,dx:.35,dy:-.55,dz:.75})};
const HL={lx:0,ly:1.3,lz:.42};
// Treffer mit dem Monouchi (oberes Viertel der Klinge), nicht mit der Spitze: Zielpunkt liegt MU (Shinai) bzw. MB (Bokuto) vor der Spitze
const sA=aim(v3(.11,1.63,1.69),HL,1.15-MU,{f:1,kv:1}),sB=aim(v3(-.11,1.63,1.69),HL,1.15-MU,{f:1,kv:1}),sAL=lunge(sA),sBL=lunge(sB);
EX.sayu={figs:[SOLO[0],{key:"m",place:OPs,col:CL.op,armor:false,weapon:"shinai"}],cams:[["Über die Schulter",C(v3(1.75,2.05,-1.75),v3(0,1.15,.85),330)],["Hinter dem Partner",C(v3(-1.85,2.05,3.5),v3(0,1.15,.85),330)]],
 fr:seq({k:B,m:OPP},[
 [650,{k:UP},"Ausholen: Shinai gerade über den Kopf"],
 [160,{k:{lx:.02,ly:1.7,lz:.2,dx:.6,dy:.78,dz:-.15}},"Hände drehen, Shinai kippt etwa 45° zur Seite","",1],
 [260,{k:sAL.hit},"Treffer schräg von oben auf die Kopfseite, rechter Fuß setzt mit dem Treffer auf","Men!"],
 [200,{k:sAL.fol},"Linker Fuß zieht nach"],[350,{},"Kurz halten"],
 [700,{k:{...UP,rf:.15,lf:-.2,kv:0}},"Zurückgleiten und gerade nach oben ausholen"],
 [160,{k:{lx:-.02,ly:1.7,lz:.2,dx:-.6,dy:.78,dz:-.15}},"Shinai kippt zur anderen Seite","",1],
 [260,{k:sBL.hit},"Treffer auf die andere Kopfseite, rechter Fuß setzt mit dem Treffer auf","Men!"],
 [200,{k:sBL.fol},"Linker Fuß zieht nach"],[350,{},"Kurz halten"],
 [800,{k:{...B}},"Zurück in Chudan-Kamae"]])};
// Bokuto forms
const MP={x:0,z:2.3,yaw:Math.PI};
const FIGB=[{key:"k",place:ME,col:CL.me,armor:false,weapon:"bokuto",label:"Kakarite"},{key:"m",place:MP,col:CL.op,armor:false,weapon:"bokuto",label:"Motodachi"}];
function mWorld(mp,q){return toW(MP,mp,q)}
function mR(mp){const pr=[];return figure(mp,FIGB[1],pr).R}
const M0={...B};
const mMen={dx:.32,dy:.12,dz:.94},mKote={dx:0,dy:.58,dz:.81},mDo={...UP},mTsuki=(({dx,dy,dz,lx,ly,lz})=>({dx,dy,dz,lx,ly,lz}))(reach({...B,dx:.28,dy:.02,dz:.96}));
// Ziel am Partner: Punkt q relativ zur Körpermitte des Partners, auch wenn er einen Schritt zurück steht
const mAt=(mp,q)=>mWorld(mp,v3(q.x,q.y,q.z+(mp.rf+mp.lf)/2-(B.rf+B.lf)/2));
const BL=.97,MB=.12;
const kMen=aim(mAt(M0,v3(0,1.71,.06)),{lx:0,ly:1.32,lz:.5},BL-MB,{f:1,kv:1});
const kKote=(()=>{const r=mR({...M0,...mKote});return aim(v3(r.x,r.y+.02,r.z+.05),{lx:0,ly:1.2,lz:.45},BL-MB,{f:1,kv:1})})();
// Dō: Schlag schräg von oben, Hände auf Brusthöhe und etwas rechts, Spitze tiefer auf der rechten Körperseite des Partners
const kDo=aim(mAt({...M0,...mDo},v3(.21,1.12,.07)),{lx:.06,ly:1.32,lz:.4},BL-MB,{f:1,kv:1});
// Tsuki: Motodachi weicht im selben Moment einen ganzen Schritt zurück, Kakarite stößt entsprechend weiter vor.
// Die Spitze bleibt TSG vor der Kehle stehen: Im Kihon wird die Kehle nicht wirklich getroffen.
const TSG=.1,mStep={rf:B.rf-.3,lf:B.lf-.3},mStepT=mStep;
const kTsuki=aim(mAt({...M0,...mTsuki,...mStepT},v3(0,1.45,.1+TSG)),{lx:0,ly:1.2,lz:.66},BL+.02,{f:0,kv:1}); // kein Trefferblitz: die Spitze bleibt vor der Kehle
const back={k:{...B},m:{...M0}},kTsL=lunge(kTsuki);
// Nach jedem Treffer (Quelle: Bokuto ni yoru Kendo Kihon-waza Keiko-ho): Kakarite geht einen kleinen Schritt zurück
// in Chūdan und zeigt Zanshin, dann einen weiteren Schritt zurück auf den Ausgangsplatz.
// Kleiner Schritt zurück: um den tieferen Monouchi-Treffer (MB) weiter, damit die Bokuto in Chūdan frei sind
const ZS=.15+MB,zan=h=>({...B,rf:h.rf-ZS,lf:h.lf-ZS,f:0,kv:0});
const UPM={lx:0,ly:1.72,lz:.12,dx:0,dy:.8,dz:-.6},UPK={lx:0,ly:1.45,lz:.25,dx:0,dy:.95,dz:-.1};
// Erst mit dem Fuß zurück (Spitze bleibt oben, Wegpunkt), dann in Chūdan, sonst fährt die Klinge durch den Kopf des Partners
const off=h=>({rf:h.rf-ZS,lf:h.lf-ZS,f:0,kv:0});
const zanStep=(h,m)=>[[220,{k:off(h)},"","",1],[330,{k:zan(h),m},"Kleiner Schritt zurück in Chūdan: Zanshin"]];
const tech=(open,openCap,raise,hit,cap,ki)=>[
 [550,{m:open},openCap],...(raise?[[500,{k:raise},"Kakarite holt aus"]]:[]),
 ...(L=>[[440,{k:L.hit},cap,ki],[180,{k:L.fol},"Linker Fuß zieht nach"],[170,{},""],...zanStep(L.end,M0)])(lunge(hit)),[500,{},""],
 [850,back,"Schritt zurück auf den Ausgangsplatz"],[300,{},""]];
const F1S=[
 ...tech(mMen,"Motodachi öffnet Men: Spitze leicht nach rechts",UPM,kMen,"Men! Schritt vor, Schlag auf den Kopf","Men!"),
 ...tech(mKote,"Motodachi öffnet Kote: Spitze leicht hoch",UPK,kKote,"Kote! Schlag auf das rechte Handgelenk","Kote!"),
 ...tech(mDo,"Motodachi hebt beide Arme über die Augen: Dō ist offen",UP,kDo,"Dō! Gerade vor, Schlag auf die rechte Körperseite","Dō!"),
 [550,{m:mTsuki},"Motodachi senkt die Spitze leicht nach rechts"],
 [440,{k:kTsL.hit,m:mStepT},"Tsuki! Stoß zur Kehle, Motodachi geht gleichzeitig einen Schritt zurück","Tsuki!"],
 [300,{k:{...kTsL.fol,lz:kTsL.end.lz-.1}},"Linker Fuß zieht nach, Kakarite zieht das Bokuto leicht zurück"],
 ...zanStep({...kTsL.end,lz:kTsL.end.lz-.1},{...M0,...mStepT}),[500,{},""],
 [850,back,"Kakarite geht zurück, Motodachi gleichzeitig einen Schritt vor"],[300,{},""]];
const FORM1=seq({k:B,m:M0},F1S);
// Kihon 2: Kote, dann Men. Motodachi öffnet Kote (Spitze hoch), geht nach dem Kote-Treffer einen Schritt zurück
// und öffnet dabei Men (Spitze leicht nach rechts). Kakarite setzt mit einem weiteren Schritt nach.
const mBack={...mStep,...mMen};
const kMen2=aim(mAt({...M0,...mBack},v3(0,1.71,.06)),{lx:0,ly:1.32,lz:.5},BL-MB,{f:1,kv:1});
const kKoL=lunge(kKote),kM2L=lunge(kMen2),z2=zan(kM2L.end),mid={rf:(z2.rf+B.rf)/2,lf:(z2.lf+B.lf)/2};
const F2S=[
 [550,{m:mKote},"Motodachi öffnet Kote: Spitze leicht hoch"],[450,{k:UPK},"Kakarite holt aus"],
 [440,{k:kKoL.hit},"Kote! Schritt vor","Kote!"],
 [500,{m:mBack,k:{...UPM,rf:kKoL.end.rf,lf:kKoL.end.lf,f:0,kv:0}},"Motodachi geht einen Schritt zurück und öffnet Men, Kakarite holt sofort aus"],
 [440,{k:kM2L.hit},"Men! Kakarite setzt mit einem weiteren Schritt nach","Men!"],[180,{k:kM2L.fol},"Linker Fuß zieht nach"],[170,{},""],
 ...zanStep(kM2L.end,{...M0,...mStep}),[500,{},""],
 [600,{k:{...B,...mid}},"Schritt zurück"],
 [850,back,"Letzter Schritt zurück, Motodachi gleichzeitig einen Schritt vor"],[300,{},""]];
const FORM2=seq({k:B,m:M0},F2S);
const camDuoB=C(v3(1.7,2.1,-2.1),v3(0,1.0,1.2),330),camDuoS=C(v3(3.6,1.6,1.15),v3(0,1.0,1.15),330);
EX.form1={figs:FIGB,cams:[["Über die Schulter",camDuoB],["Von der Seite",camDuoS]],fr:FORM1};
EX.form2={figs:FIGB,cams:[["Über die Schulter",camDuoB],["Von der Seite",camDuoS]],fr:FORM2};
EX.form1k={...EX.form1,hl:"k"};EX.form1m={...EX.form1,hl:"m"};
// ---------- 5. Kyu ----------
// Stand um S Meter nach vorne versetzt (im eigenen Rahmen), Hände und Schwert bleiben wie in der Pose
const k5At=(pose,S)=>({...pose,rf:.15+S,lf:-.2+S});
// Choyaku-suburi (Haya-suburi): Yōi = Hände über den Kopf. Dann Men mit Schritt vor (rechts, links sofort nach),
// beim Schritt zurück (links zuerst, rechts nach) wieder über den Kopf. Nicht zurück in Chūdan, nicht hüpfen, groß schlagen.
// Quelle: kendo-guide.com „Haya Suburi“
const K5UP={...UP,ly:1.8,lz:.06};
EX.choyaku={figs:SOLO,cams:[["Schräg von hinten",camBack],["Von der Seite",C(v3(3.3,1.45,.3),v3(0,.95,.35),330)]],fr:solo([
 [900,K5UP,"Yōi: Hände über den Kopf"],[300,{},""],
 ...Array.from({length:10},()=>[
  [230,{...SHO,rf:.45,lf:-.2,kv:1},"Men: rechter Fuß setzt mit dem Schlag auf, Schlag auf Kopfhöhe","#"],[150,{dy:.13,lf:.1},"Linker Fuß zieht sofort nach",""],
  [300,{...K5UP,rf:.15,lf:-.2,kv:0},"Schritt zurück, links zuerst, Hände wieder über den Kopf"]]).flat(),
 [300,{},""],[800,{...KH},"Zurück in Chūdan-no-kamae"],[500,{},""]])};
// Men-Kirikaeshi ohne Motodachi (Quelle: Budo World, „Kirikaeshi“; Kendō Shidō Yōryō): Shōmen, dann Sayu-men
// abwechselnd, mit dem linken Men des Gegners beginnend, viermal vorwärts und fünfmal rückwärts. Danach Abstand nehmen,
// wieder Shōmen und dieselbe Folge, zum Schluss Shōmen. Ohne Partner entfällt das Tai-atari nach dem Shōmen.
// Vorwärts: rechter Fuß tritt mit dem Treffer vor, links folgt. Rückwärts: links tritt beim Ausholen zurück, rechts folgt mit dem Treffer.
const K5HL={lx:0,ly:1.3,lz:.42};
const KKA=aim(v3(.11,1.63,1.5),K5HL,1.15,{kv:1}),KKB=aim(v3(-.11,1.63,1.5),K5HL,1.15,{kv:1});
const KKM=aim(v3(0,1.68,1.5),{lx:0,ly:1.32,lz:.45},1.15,{kv:1});
// Kippen oben über dem Kopf: Spitze schon seitlich, aber noch hinten. Den großen Bogen nach vorne macht der Schlag selbst.
const KTR={lx:.02,ly:1.7,lz:.2,dx:.6,dy:.78,dz:-.15},KTL={lx:-.02,ly:1.7,lz:.2,dx:-.6,dy:.78,dz:-.15};
const K5ST=.3;
// Okuri-ashi über eine Strecke: n Schritte, jeweils rechts vor, links zieht nach (deutlich sichtbare Bahn)
// sx = [[rfx0,lfx0],[rfx1,lfx1]]: seitliches Versetzen, über die ersten drei Schritte verteilt (sonst zu schneller erster Schritt).
function k5Walk(r0,l0,D,n,cap,ex,du,sx){const out=[];for(let i=1;i<=n;i++){const d=D*i/n,[a,b]=du?du[i-1]:[210,200],
 w=sx?Math.min(1,i/3):0,X=sx?j=>sx[0][j]+(sx[1][j]-sx[0][j])*w:null;
 out.push([a,{rf:r0+d,...(i===1?ex||{}:{}),...(sx?{rfx:X(0)}:{})},i===1?cap:"","",1],[b,{lf:l0+d,...(sx?{lfx:X(1)}:{})},""])}return out}
// Durchgehen nach dem Schlag mit Schwung (kendo-guide.com, Q&A Fumikomi: nach dem Schlag läuft der Körper weiter,
// man kann nicht sofort anhalten): direkt nach dem Nachziehen des linken Fußes schnelle Okuri-ashi-Schritte, die langsamer werden.
// Durchlaufen nach dem ersten Shōmen im Kirikaeshi (zwei Schritte)
const KRUN=.6;
const RUSH=[[180,165],[195,175],[225,195],[260,220]];
// Uchikomi läuft schneller durch (auf Wunsch, v97): etwa 25 % kürzere Schritte in der Zeit.
const RUSHU=[[145,135],[155,140],[180,155],[210,180]];
function k5Back(r0,l0,D,cap){const n=Math.ceil(D/.3-1e-9),out=[];for(let i=1;i<=n;i++){const d=D*i/n;
 out.push([300,{lf:l0-d},i===1?cap:"","",1],[260,{rf:r0-d},""])}return out}
function k5Kiri(S0,last){const out=[[650,{...UP,...k5At({},S0),f:0,kv:0},"Ausholen"],[300,{...k5At(KKM,S0+.5),lf:-.2+S0,fk:1},"Shōmen: großer Schritt vor, rechter Fuß setzt mit dem Treffer auf (Fumikomi)","Men!"]];
 let S=S0+.5;const side=i=>i%2===0?[KTR,KKA,"linke Kopfseite"]:[KTL,KKB,"rechte Kopfseite"];
 if(last)return out;
 // Ohne Motodachi kein Tai-atari: nach dem Shōmen zieht der linke Fuß sofort nach, dann zwei Okuri-ashi-Schritte
 // durchlaufen (auf Wunsch, v98), erst dann beginnen die vier Sayu-Men vor.
 out.push([180,{...KH,...k5At({},S),f:0,fk:0},"Linker Fuß zieht sofort nach"],...k5Walk(.15+S,-.2+S,KRUN,2,"Zwei Schritte durchlaufen (Okuri-ashi), Chūdan",{kv:0},RUSH),[200,{},""]);S+=KRUN;
 for(let i=0;i<4;i++){const [tl,hb,nm]=side(i);S+=K5ST;
  out.push([260,{...UP,lf:-.2+S-K5ST,f:0,kv:0,fk:0},i?"Ausholen, gerade über den Kopf, linker Fuß zieht nach":"Ausholen, gerade über den Kopf","",1],[80,tl,"","",1],[170,{...k5At(hb,S),lf:-.2+S-K5ST},`Men auf die ${nm}, rechter Fuß setzt mit dem Treffer auf`,"Men!"])}
 out.push([200,{lf:-.2+S},"Linker Fuß zieht nach"]);
 for(let i=0;i<5;i++){const [tl,hb,nm]=side(i);S-=K5ST;
  out.push([270,{...UP,lf:-.2+S,f:0,kv:0},"Ausholen, linker Fuß tritt zurück","",1],[80,tl,"","",1],[170,k5At(hb,S),`Men auf die ${nm}, rechter Fuß folgt zurück`,"Men!"])}
 out.push([400,{...KH,...k5At({},S-.2),f:0,kv:0},"Abstand nehmen, Chūdan-no-kamae"],...k5Back(.15+S-.2,-.2+S-.2,S-.2-S0,""),[250,{},""]);return out}
EX.kirikaeshi={figs:SOLO,cams:[["Schräg von hinten",C(v3(1.7,2.0,-1.9),v3(0,1.05,1.1),310)],["Von der Seite",C(v3(4.1,1.5,1.1),v3(0,1.0,1.1),330)]],fr:solo([
 [500,{},"Chūdan-no-kamae"],...k5Kiri(0),...k5Kiri(0),...k5Kiri(0,1),
 [180,{...k5At({},.5),f:0,fk:0},"Linker Fuß zieht sofort nach"],...k5Walk(.65,.3,1.2,4,"Mit Schwung durchgehen (Okuri-ashi), dabei in Chūdan, Zanshin",{...KH,kv:0},RUSH),[500,{},""],
 ...k5Back(.15+1.7,-.2+1.7,1.7,"Zurück an den Start"),[400,{},""]])};
// Uchikomi ohne Motodachi: 2× Men, 2× Kote-Men, 2× Kote-Men-Dō, 1× Men. Schläge in die Luft auf einen gedachten Partner
// auf Schlagdistanz, jeder Schlag mit eigenem Schritt vor (Fumikomi). Bei Kote-Men ist der Kopf das tiefere Ziel,
// der zweite Schritt folgt daraus. Für Dō weicht der gedachte Partner einen Schritt zurück, der Schlagende setzt nach. Nach jedem Durchgang geht man durch, dreht sich um (links herum)
// und beginnt den nächsten Durchgang in die Gegenrichtung.
const K5OPP=figure(B,{place:OPs,col:CL.op,armor:false,weapon:"shinai"},[]).R;
// Gedachter Partner auf Schlagdistanz (Issoku-ittō): 0,55 m weiter als beim Sayu-Men, sonst wäre Kote ein Schritt zurück
const UD=.55;
const UMen=(back)=>aim(v3(0,1.68,1.6+UD+back),{lx:0,ly:1.32,lz:.45},1.15,{kv:1});
const UKote=(back)=>aim(v3(K5OPP.x,K5OPP.y+.02,K5OPP.z+.05+UD+back),{lx:0,ly:1.2,lz:.45},1.15,{kv:1});
const UDo=(back)=>aim(v3(-.21,1.12,OPs.z-.07+UD+back),{lx:.06,ly:1.32,lz:.4},1.15,{kv:1});
const UPS=(UPK);
// Umrechnen: Stand nach vorne um S versetzt → gleicher Ort, aber über ox/oz (für das Umdrehen auf der Stelle)
function k5Conv(st,S){const c=Math.cos(st.yaw),s=Math.sin(st.yaw);return{ox:st.ox+S*s,oz:st.oz+S*c}}
function k5Run(st,kind){const out=[[450,{...KH,ox:st.ox,oz:st.oz,yaw:st.yaw,rf:.15,lf:-.2,f:0,kv:0},"Chūdan-no-kamae, Blick nach vorne"]];
 const hits=kind==="m"?[["Men!",UMen(0),UP]]:kind==="km"?[["Kote!",UKote(0),UPS],["Men!",UMen(0),UPM]]:[["Kote!",UKote(0),UPS],["Men!",UMen(0),UPM],["Dō!",UDo(.35),UP]];
 let lfP=-.2;hits.forEach(([w,h,up],i)=>{
  out.push([i?270:450,{...up,f:0,kv:0},i?"Sofort wieder ausholen":"Ausholen"]);
  if(w==="Dō!")out.push([120,{lx:.06,ly:1.5,lz:.25,dx:.55,dy:.75,dz:-.35},"Hände drehen für den Dō-Schlag","",1]);
  out.push([w==="Kote!"||!i?270:240,{...h,lf:Math.max(lfP,h.lf-.4),fk:1},`${w} Schritt vor, rechter Fuß stampft mit dem Treffer auf`,w],[200,{lf:h.lf,f:0,fk:0},"Linker Fuß zieht sofort nach"]);lfP=h.lf});
 const last=hits[hits.length-1][1],S=last.rf-.15;
 const UW=1.2;out.push(...k5Walk(.15+S,-.2+S,UW,4,"Mit Schwung durchgehen (Okuri-ashi), dabei in Chūdan, Zanshin",{...KH,kv:0},kind==="kmd"?[[190,150],...RUSHU.slice(1)]:RUSHU,kind==="kmd"?[[.1,-.1],[.3,.1]]:null),[400,{},""]);
 const ow=k5Conv(st,S+UW),ns={ox:ow.ox+(kind==="kmd"?.2*Math.cos(st.yaw):0),oz:ow.oz,yaw:st.yaw-Math.PI};
 out.push([1,{ox:ns.ox,oz:ns.oz,rf:.15,lf:-.2,rfx:.1,lfx:-.1},"","",1],[550,{yaw:ns.yaw},"Umdrehen, links herum"],[250,{},""]);
 return [out,ns]}
// Am Ende mit Okuri-ashi zurück zum Startplatz gehen und umdrehen, dann passt die Schleife ohne Sprung
const K5U=(()=>{let st={ox:0,oz:0,yaw:0};const all=[];for(const kd of ["m","m","km","km","kmd","kmd","m"]){const [o,ns]=k5Run(st,kd);all.push(...o);st=ns}
 const L=Math.hypot(st.ox,st.oz),h=L/2,ow=k5Conv(st,L);
 all.push([300,{},""],...k5Walk(.15,-.2,L,Math.ceil(L/.35),"Zurück zum Startplatz"),[200,{},""],
  [1,{ox:ow.ox,oz:ow.oz,rf:.15,lf:-.2},"","",1],[550,{yaw:st.yaw-Math.PI},"Umdrehen"],[300,{},""],[1,{yaw:0,ox:0,oz:0},"","",1]);return all})();
EX.uchikomi={figs:SOLO,cams:[["Von der Seite",C(v3(4.3,1.6,.8),v3(0,1.0,.8),300)],["Schräg von oben",C(v3(2.8,3.2,-1.4),v3(0,.8,.8),300)]],fr:solo([...K5U,[200,{},""]])};
// Bokuto Kihon 3–5 (Quelle: „Bokuto ni yoru Kendo Kihon-waza Keiko-ho“, Text wie bei Kihon 1 und 2; kendo-guide.com:
// Harai von Omote, Hiki-dō und Nuki-dō auf den rechten Dō).
// Kihon 3, Harai-men: Kakarite schlägt mit einem Schritt das Bokuto des Partners von Omote (linke Seite der eigenen Klinge)
// nach oben links weg und schlägt Men. Danach kleiner Schritt zurück (Zanshin) und Schritt auf den Ausgangsplatz.
const mHarai={dx:.34,dy:.34,dz:.88},kMenL=lunge(kMen);
const F3S=[
 [600,{},"Beide in Chūdan-no-kamae"],
 [260,{k:{dx:.13,dy:.22,dz:.97,rf:.3}},"Spitze kurz nach rechts unten, rechter Fuß beginnt den Schritt","",1],
 [200,{k:{dx:-.26,dy:.52,dz:.81,rf:.42},m:mHarai},"Harai: von links nach oben weggeschlagen, das Bokuto des Partners fliegt zur Seite","",1],
 [260,{k:{...UPM,rf:.5}},"Ausholen","",1],
 [440,{k:kMenL.hit},"Men! Treffer mit demselben Schritt","Men!"],[180,{k:kMenL.fol},"Linker Fuß zieht nach"],[170,{},""],
 ...zanStep(kMenL.end,M0),[500,{},""],
 [850,back,"Schritt zurück auf den Ausgangsplatz"],[300,{},""]];
const FORM3=seq({k:B,m:M0},F3S);
// Kihon 4, Hiki-dō aus Tsubazeriai: Kakarite schlägt Men, Motodachi fängt ab (Arme beider etwa auf Schulterhöhe).
// Beide gehen einen halben Schritt vor und senken die Hände in Tsubazeriai. Kakarite drückt die Hände des Partners
// nach unten, Motodachi hebt als Reaktion die Arme über den Kopf. Kakarite geht einen Schritt gerade zurück und schlägt
// dabei den rechten Dō, dann kleiner Schritt zurück (Zanshin). Beide gehen einen Schritt zurück in Chūdan.
const K4S=.3,K4M=.24;
const k4Block={...kMen,rf:kMen.rf-MB,lf:kMen.lf-MB,lx:0,ly:1.42,lz:.36,dx:0,dy:.32,dz:.95,f:0,kv:1};
const m4Block={lx:-.04,ly:1.42,lz:.3,dx:.3,dy:.78,dz:.55};
const k4BL=lunge(k4Block);
const k4Tsu={lx:0,ly:1.04,lz:.24,dx:.36,dy:.66,dz:.66,rf:kMen.rf-MB+K4S,lf:kMen.lf-MB+K4S,kv:0};
const m4Tsu={lx:0,ly:1.04,lz:.24,dx:.36,dy:.66,dz:.66,rf:.15+K4M,lf:-.2+K4M};
const m4Up={...UP,rf:.15+K4M,lf:-.2+K4M};
const k4Do=aim(mAt(m4Up,v3(.21,1.12,.07)),{lx:.06,ly:1.32,lz:.4},BL-MB,{f:1,kv:1});
const F4S=[
 [500,{k:UPM},"Kakarite holt aus"],
 [440,{k:k4BL.hit,m:m4Block},"Men! Motodachi fängt den Schlag ab, die Arme beider etwa auf Schulterhöhe","Men!"],[180,{k:{rf:k4BL.end.rf,lf:k4BL.end.lf}},"Linker Fuß zieht nach"],[150,{},""],
 [650,{k:k4Tsu,m:m4Tsu},"Beide gehen einen halben Schritt vor und senken die Hände: Tsubazeriai"],[300,{},""],
 [350,{k:{ly:.94,lz:.22}},"Kakarite drückt die Hände des Partners nach unten"],
 [380,{m:m4Up,k:{...UPK,lf:k4Do.lf+.05}},"Motodachi hebt die Arme über den Kopf, Kakarite holt aus und tritt mit links zurück","",1],
 [140,{k:{lx:.06,ly:1.5,lz:.25,dx:.6,dy:.75,dz:-.25}},"","",1],
 [360,{k:k4Do},"Dō! Schlag mit dem Schritt gerade zurück","Dō!"],[350,{k:{f:0}},""],
 ...zanStep(k4Do,{...M0,rf:.15+K4M,lf:-.2+K4M}),[500,{},""],
 [850,back,"Beide gehen einen Schritt zurück in Chūdan auf den Ausgangsplatz"],[300,{},""]];
const FORM4=seq({k:B,m:M0},F4S);
// Kihon 5, Men-nuki-dō: Motodachi schlägt Men mit einem Schritt vor. Kakarite tritt vor und etwas nach rechts,
// weicht so aus und schlägt den rechten Dō, den Blick beim Partner. Danach dreht er sich zum Partner,
// beide gehen einen Schritt zurück in Chūdan (Kakarite mit Zanshin) und kehren im Bogen auf die Ausgangsplätze zurück.
const K5X=.45,K5SM=.6;
const m5Men=aim(v3(0,1.71,1.9),{lx:0,ly:1.32,lz:.5},BL);
const k5Do=(()=>{const T=mAt({...M0,...m5Men},v3(.21,1.12,.07)),a=aim(v3(T.x-K5X,T.y,T.z),{lx:.06,ly:1.32,lz:.4},BL-MB,{f:1,kv:1});return{...a,rfx:.1+K5X,lfx:-.1+K5X}})();
// Gleicher Ort, aber über ox/oz statt über die Füße (zum Drehen auf der Stelle) und zurück
const k5ToO=p=>{const c=Math.cos(p.yaw||0),s=Math.sin(p.yaw||0),x=(p.rfx+p.lfx)/2,z=(p.rf+p.lf)/2+.025;
 return{ox:(p.ox||0)+x*c+z*s,oz:(p.oz||0)-x*s+z*c,rf:.15,lf:-.2,rfx:.1,lfx:-.1}};
const k5FromO=p=>{const c=Math.cos(p.yaw||0),s=Math.sin(p.yaw||0),X=p.ox,Z=p.oz,dx=X*c-Z*s,dz=X*s+Z*c;
 return{ox:0,oz:0,rf:p.rf+dz,lf:p.lf+dz,rfx:p.rfx+dx,lfx:p.lfx+dx}};
const k5L=lunge(k5Do,.1),m5L=lunge(m5Men,.1),kAfter={...B,...k5L.end},mAfter={...M0,...m5L.end};
const K5YAW=-Math.atan2(K5X,(MP.z-K5SM-.15-.025)-((k5L.end.rf+k5L.end.lf)/2+.025));
const kO={...kAfter,...k5ToO(kAfter)},mO={...mAfter,...k5ToO(mAfter)};
// Beim Drehen bleibt die Spitze tief (die beiden stehen nah), erst mit dem Schritt zurück kommt Chūdan
const K5LOW=reach({lx:0,ly:.92,lz:.28,dx:0,dy:-.62,dz:.78});
const kTurn={...kO,...K5LOW,yaw:K5YAW,f:0,kv:0},mTurn={...mO,...K5LOW,yaw:K5YAW};
const kBack={...kTurn,...KH,rf:-.2-MB,lf:-.55-MB},mBack5={...mTurn,...KH,rf:-.2-MB,lf:-.55-MB};
const F5S=[
 [600,{},"Beide in Chūdan-no-kamae"],
 [500,{m:UPM},"Motodachi holt zum Men aus"],
 [300,{k:{...UP,rf:.28,rfx:.25}},"Kakarite hebt das Bokuto und setzt den rechten Fuß schräg nach rechts vor","",1],
 [120,{k:{lx:.06,ly:1.5,lz:.25,dx:.55,dy:.75,dz:-.35}},"","",1],
 [360,{k:k5L.hit,m:m5L.hit},"Dō! Motodachi schlägt ins Leere, Kakarite weicht nach rechts vorne aus und schlägt den rechten Dō","Dō!"],[180,{k:k5L.fol,m:m5L.fol},"Beide ziehen den linken Fuß nach"],[220,{},""],
 [1,{k:kO,m:mO},"","",1],
 [600,{k:kTurn,m:mTurn},"Kakarite dreht sich zum Partner, Motodachi ebenso, die Spitzen bleiben tief"],[300,{},""],
 [550,{k:kBack,m:mBack5},"Beide gehen einen Schritt zurück in Chūdan-no-kamae, Kakarite mit Zanshin"],[400,{},""],
 [1,{k:{...kBack,...k5FromO(kBack)},m:{...mBack5,...k5FromO(mBack5)}},"","",1],
 [1000,{k:{...B},m:{...M0}},"Beide kehren im Bogen auf die Ausgangsplätze zurück"],[400,{},""]];
const FORM5=seq({k:B,m:M0},F5S);
EX.form3={figs:FIGB,cams:[["Über die Schulter",camDuoB],["Von der Seite",camDuoS]],fr:FORM3};
EX.form4={figs:FIGB,cams:[["Von der Seite",camDuoS],["Über die Schulter",camDuoB]],fr:FORM4};
EX.form5={figs:FIGB,cams:[["Schräg von oben",C(v3(2.2,3.6,-.6),v3(.1,.6,1.2),300)],["Von hinten links",C(v3(-1.7,2.4,-1.6),v3(.2,.9,1.2),300)]],fr:FORM5};
// ---------- Basics ----------
// Chūdan-no-kamae: aus gesenkter Spitze in die Mittelhaltung, dann Okuri-ashi, die Haltung bleibt
EX.kamae={figs:SOLO,cams:[["Von der Seite",camSide],["Schräg von hinten",camBack]],fr:solo([
 [700,reach({lx:0,ly:.88,lz:.3,dx:0,dy:-.45,dz:.89}),"Spitze gesenkt"],
 [1100,KH,"Spitze steigt auf Kehlenhöhe des Partners: Chūdan-no-kamae"],[1200,{},"Linke Faust eine Faust breit vor dem Bauchnabel"],
 [450,{rf:.45},"Okuri-ashi vor, die Haltung bleibt"],[300,{lf:.1},""],[600,{},""],
 [450,{lf:-.2},"Okuri-ashi zurück"],[300,{rf:.15},""],[900,{},"Chūdan-no-kamae"]])};
// Rei: beide stehen in Sagetō, verbeugen sich etwa 15° und richten sich wieder auf
const SAGE={lx:-.12,ly:.9,lz:.05,dx:0,dy:-.42,dz:.91,oh:1};
const OPR={x:0,z:2.7,yaw:Math.PI};
EX.rei={figs:[SOLO[0],{key:"m",place:OPR,col:CL.op,armor:false,weapon:"shinai"}],
 cams:[["Von der Seite",C(v3(3.1,1.45,1.35),v3(0,1.0,1.35),340)],["Über die Schulter",C(v3(1.7,2.1,-2.1),v3(0,1.0,1.35),300)]],
 fr:seq({k:{...B,...SAGE},m:{...B,...SAGE}},[
 [900,{},"Beide stehen aufrecht, Shinai in der linken Hand (Sagetō)"],
 [800,{k:{bend:.27},m:{bend:.27}},"Verbeugung etwa 15°, Blick bleibt beim Partner"],[700,{},"Kurz halten"],
 [800,{k:{bend:0},m:{bend:0}},"Aufrichten"],[1200,{},""]])};
// Sonkyo: aus Chūdan in die Hocke auf den Fußballen, Knie öffnen sich, Oberkörper bleibt aufrecht
const SON={sq:.46,rh:1,lh:1,rf:.12,lf:-.06,rfx:.13,lfx:-.13,lz:.28,dy:.3,dz:.95};
EX.sonkyo={figs:SOLO,cams:[["Von der Seite",camSide],["Von vorne",camFrontS]],fr:solo([
 [800,{},"Chūdan-no-kamae"],[1400,SON,"In die Hocke: Fersen hoch, Knie öffnen sich, Rücken bleibt gerade"],
 [1400,{},"Sonkyo halten, Spitze zeigt weiter auf den Partner"],
 [1300,{...B},"Aufstehen in Chūdan-no-kamae"],[700,{},""]])};
// Suri-ashi: gleitende Füße, linke Ferse leicht angehoben (Ansicht von der Seite)
EX.suri={prints:true,figs:SOLO,cams:[["Von der Seite",camSide],["Schräg von hinten",camFeet]],fr:solo(OKURI1)};
// Ki-ken-tai-itchi: Ruf, Schlag und Aufstampfen des rechten Fußes im selben Moment
// Ziel: vordere Oberseite des Men (Kopfmitte des Partners bei z ≈ 1,73, y 1,6, Radius 0,13)
const kM=aim(v3(0,1.68,1.6),{lx:0,ly:1.32,lz:.45},1.15-MU,{f:1,kv:1}),kML=lunge(kM);
EX.kiken={figs:[SOLO[0],{key:"m",place:OPs,col:CL.op,armor:false,weapon:"shinai"}],
 cams:[["Über die Schulter",C(v3(1.75,2.05,-1.75),v3(0,1.15,.85),330)],["Von der Seite",C(v3(3.4,1.5,.9),v3(0,1.0,.9),330)]],
 fr:seq({k:B,m:OPP},[
 [650,{k:UP},"Ausholen"],
 [260,{k:{...kML.hit,fk:1}},"Men! Schlag, Ruf und Aufstampfen (Fumikomi) gleichzeitig","Men!"],
 [220,{k:{...kML.fol,fk:0}},"Linker Fuß zieht sofort nach"],[700,{},"Zanshin"],
 [1100,{k:{...B,kv:0}},"Zurück in Chūdan-no-kamae"]])};
// Grundschläge (Basics): Men, Kote, Dō, Tsuki mit dem Shinai. Partner öffnet die Trefferfläche, Kakarite schlägt mit
// Fumikomi (lunge), linker Fuß zieht nach, kurz Zanshin, zurück in Chūdan. Trefferflächen nach den Shiai-Regeln (Datotsu-bui).
// Tsuki: ohne Rüstung bleibt die Spitze TSG vor der Kehle stehen (kein Trefferblitz), wie im Bokuto Kihon.
const OPKo={...OPP,...reach({lx:.05,ly:1.0,lz:.25,dx:.3,dy:-.3,dz:.9})},OPDo={...OPP,...UP},OPTs={...OPP,...reach({lx:.05,ly:.93,lz:.25,dx:.45,dy:-.62,dz:.64})};
const gKote=(()=>{const r=figure(OPKo,{place:OPs,col:CL.op,armor:false,weapon:"shinai"},[]).R;return aim(v3(r.x,r.y+.03,r.z+.04),{lx:0,ly:1.2,lz:.45},1.15-MU,{f:1,kv:1})})();
const gDo=aim(toW(OPs,OPDo,v3(.21,1.12,.07)),{lx:.06,ly:1.32,lz:.4},1.15-MU,{f:1,kv:1});
// Tsuki: Der Partner geht im selben Moment einen Schritt zurück (wie im Bokuto Kihon 1), sonst wäre im Chūdan-Abstand
// kaum Weg für den Stoß und die Spitze stünde fast still. Ziel ist die Kehle des zurückgetretenen Partners.
const OPTsB={...OPTs,rf:OPTs.rf-.3,lf:OPTs.lf-.3};
const gTsu=aim(toW(OPs,OPTs,v3(0,1.45,.1+TSG-.3)),{lx:0,ly:1.2,lz:.62},1.15,{f:0,kv:1});
const gStrike=(open,raise,hit,ki,tsuki)=>{const L=lunge(hit,.2),sp=tsuki?{...L.fol,lz:L.end.lz-.1}:L.fol;return seq({k:B,m:OPP},[
 [500,{},"Chūdan-no-kamae"],[550,{m:open},"Partner öffnet "+ki.replace("!","")],
 ...(raise?[[480,{k:raise},"Ausholen"]]:[[250,{},""]]),
 [tsuki?320:260,{k:{...L.hit,fk:1},...(tsuki?{m:OPTsB}:{})},ki+" Schlag, Ruf und Aufstampfen gleichzeitig"+(tsuki?", der Partner geht einen Schritt zurück":""),ki],
 [220,{k:{...sp,fk:0}},"Linker Fuß zieht nach"],[700,{},"Zanshin"],
 [1000,{k:{...B,kv:0,f:0},m:OPP},"Zurück in Chūdan-no-kamae"],[300,{},""]])};
const GSIDE=C(v3(3.4,1.5,.9),v3(0,1.0,.9),330),GSIDEL=C(v3(-3.4,1.5,.9),v3(0,1.0,.9),330),GSHO=C(v3(1.75,2.05,-1.75),v3(0,1.15,.85),330);
const gEx=(fr,side)=>({figs:[SOLO[0],{key:"m",place:OPs,col:CL.op,armor:false,weapon:"shinai"}],cams:[["Von der Seite",side||GSIDE],["Über die Schulter",GSHO]],fr});
EX.gmen=gEx(gStrike({},UP,kM,"Men!"));
EX.gkote=gEx(gStrike(OPKo,UPK,gKote,"Kote!"));
// Dō auf der rechten Körperseite des Partners: von dieser Seite aus gesehen (sonst verdeckt der Partner den Treffer)
EX.gdo=gEx(gStrike(OPDo,UP,gDo,"Dō!"),GSIDEL);
EX.gtsuki=gEx(gStrike(OPTs,null,gTsu,"Tsuki!",1));
// Kiai: der freie Kampfschrei. Typisch beim Aufstehen aus Sonkyo, vor dem ersten Angriff (kein Schlag, kein Ziel)
const OPK={x:0,z:2.65,yaw:Math.PI};
EX.kiai={figs:[SOLO[0],{key:"m",place:OPK,col:CL.op,armor:false,weapon:"shinai"}],
 cams:[["Über die Schulter",C(v3(1.8,2.0,-1.9),v3(0,1.0,1.3),320)],["Von der Seite",C(v3(3.4,1.4,1.32),v3(0,.95,1.32),320)]],
 fr:seq({k:{...B,...SON},m:{...B,...SON}},[
 [900,{},"Beide in Sonkyo"],
 [1200,{k:{...B},m:{...B}},"Aufstehen in Chūdan-no-kamae"],[450,{},""],
 [380,{k:{lz:.37,bend:.06,kv:1}},"Kiai: lauter Kampfschrei aus dem Bauch","Yaaa!"],
 [1400,{},"Schrei halten, Spannung nach vorne"],
 [500,{k:{lz:.32,bend:0,kv:0}},""],[600,{},""],
 [1200,{k:{...B,...SON},m:{...B,...SON}},"Zurück in Sonkyo"]])};
const CAMCACHE=new Map();
function getCam(c){if(!CAMCACHE.has(c))CAMCACHE.set(c,camera(c.e,c.t,c.f));return CAMCACHE.get(c)}
// bare: ohne Boden und Namensschilder (Vorschaubilder der Liste), 1 auch ohne Fußspuren, 2 mit Fußspuren. (Vorschaubilder der Liste). Blitz und Ausruf steuert die Pose (f, kv).
// t (Animationszeit, optional): zeichnet die Klingenspur der letzten Millisekunden
// Mitfahrende Kamera (dritter Eintrag in cams gesetzt): Ausschnitt folgt den beiden Figuren entlang z. Stehen sie nah
// beieinander, fährt die Kamera heran (Abstand bis auf CTMIN), stehen sie weit auseinander (Rei auf neun Schritte),
// zieht sie zurück bis zur gegebenen Kamera. Geglättet: Die Kamera zieht schon vor dem Auseinandergehen zurück.
const CTDT=50,CTW=24,CTS=14,CTMIN=.5,CTCACHE=new Map();
function camTrack(ex){if(CTCACHE.has(ex))return CTCACHE.get(ex);
 const tot=ex.fr.reduce((a,f)=>a+f.d,0),n=Math.ceil(tot/CTDT)+1,lo=[],hi=[];
 for(let i=0;i<n;i++){const p=poseAt(ex.fr,i*CTDT).p,zk=(p.k.oz||0)+(p.k.rf+p.k.lf)/2,zm=MP.z-((p.m.oz||0)+(p.m.rf+p.m.lf)/2);
  lo.push(Math.min(zk,zm)-.8);hi.push(Math.max(zk,zm)+.8)}
 const win=(a,w,f)=>a.map((_,i)=>f(a.slice(Math.max(0,i-w),i+w+1)));
 const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const l=win(win(lo,CTW,a=>Math.min(...a)),CTS,avg),h=win(win(hi,CTW,a=>Math.max(...a)),CTS,avg);
 const big=Math.max(...h.map((v,i)=>v-l[i])),r={tot,c:l.map((v,i)=>(v+h[i])/2),k:l.map((v,i)=>Math.max(CTMIN,(h[i]-v)/big))};
 CTCACHE.set(ex,r);return r}
function dynCam(ex,c,t){const r=camTrack(ex),x=Math.max(0,Math.min(r.k.length-1.001,(t%r.tot)/CTDT)),i=Math.floor(x),u=x-i,
  k=r.k[i]+(r.k[i+1]-r.k[i])*u,cz=r.c[i]+(r.c[i+1]-r.c[i])*u,T=v3(c.t.x,c.t.y,cz);
 return camera(V.add(T,V.mul(V.sub(c.e,c.t),k)),T,c.f)}
// Umriss einer Fußsohle (rechter Fuß, x nach außen, z nach vorne) für die Vorschaubilder der Fußarbeit in app.js
const SOLE=[[.034,-.1],[.042,-.06],[.04,-.01],[.048,.05],[.046,.1],[.03,.135],[.005,.15],[-.022,.145],[-.04,.12],[-.042,.075],[-.026,.035],[-.016,0],[-.022,-.045],[-.03,-.085],[-.005,-.112]];
function scene(ex,ci,p,kw,bare,t){const cam=ex.cams[ci][2]&&t!=null?dynCam(ex,ex.cams[ci][1],t):getCam(ex.cams[ci][1]),prims=[],out={},fp=[],sh=[];
 for(const o of ex.figs)out[o.key]=figure(p[o.key],{...o,prints:ex.prints,fp,sh:bare?null:sh},prims);
 const poly=q=>q.pts.map(v=>{const P=cam(v);return n(P.x)+" "+n(P.y)}).join("L");
 let s=(bare?"":floor(cam))+(bare===1?"":fp.map(q=>`<path d="M${poly(q)}Z" fill="${q.c}" opacity=".8"/>`).join(""))+
  sh.map(q=>`<path d="M${poly(q)}Z" fill="${ST.shadow}" opacity="${n(q.a*100)/100}"/>`).join("")+renderPrims(cam,prims);
 if(t!=null)s+=trail(ex,cam,t);
 // f steigt während des Schlags von 0 auf 1. Der Blitz leuchtet erst ab 0,9, also erst beim Auftreffen.
 // Er sitzt am Monouchi (Treffpunkt der Klinge), nur bei Tsuki an der Spitze.
 const fk=Math.max(0,(p.k.f-.9)/.1);if(fk>.02){const T=cam(kw==="Tsuki!"?out.k.tip:out.k.mono);s+=`<circle cx="${n(T.x)}" cy="${n(T.y)}" r="${n(5+10*fk)}" fill="#ffd23f" opacity="${n(.75*fk)}"/>`}
 if(!bare)for(const o of ex.figs)if(o.label){const h=cam(out[o.key].head),on=ex.hl===o.key;
  const lft=o.key==="k";s+=`<text x="${n(h.x+(lft?-10:10))}" y="${n(h.y)}" text-anchor="${lft?"end":"start"}" font-size="${on?14:12}" font-weight="${on?700:500}" fill="${on?"#e0583a":ST.label}" stroke="${ST.halo}" stroke-width="3" paint-order="stroke">${o.label}</text>`}
 if(kw&&kw!=="#"&&p.k.kv>.05){const hd=cam(out.k.head),a=p.k.kv;s+=`<text x="${n(hd.x)}" y="${n(hd.y-14-10*a)}" text-anchor="middle" font-size="${n(22+14*a)}" font-weight="800" fill="#b8361f" stroke="#fff" stroke-width="5" paint-order="stroke" opacity="${n(Math.min(1,a*1.4))}" font-style="italic">${kw}</text>`}
 return s}
// Klingenspur: Band zwischen Monouchi und Spitze über die letzten ~130 ms, sichtbar nur bei schneller Klinge
// (also im Schlag), blasst nach hinten aus. Zeigt den Weg des Schlags (groß ausholen, Mittellinie, schräger Weg).
const TRS=6,TRDT=12;
// Monouchi und Spitze ohne die ganze Figur zu zeichnen (gleiche Rechnung wie in figure())
function blade(p,o){const bz=(p.rf+p.lf)/2+.025,bx=(p.rfx+p.lfx)/2,d=bdir(p),B0=V.sub(v3(bx+p.lx,p.ly-(p.sq||0),bz+p.lz),V.mul(d,p.go||0)),
 at=t=>toW(o.place,p,V.add(B0,V.mul(d,t))),bk=o.weapon==="bokuto";return[at(bk?.9:.97),at(bk?1.02:1.15)]}
function trail(ex,cam,t){const fr=ex.fr,tot=fr.reduce((a,f)=>a+f.d,0);if(!tot)return"";let s="";
 // nur im Schlag selbst (Abschnitt mit Ausruf), nicht beim Ausholen
 const sg=poseAt(fr,t).seg;if(!sg||!fr[sg].ki)return"";
 const smp=[];for(let i=0;i<=TRS;i++){const tt=((t-i*TRDT)%tot+tot)%tot,P=poseAt(fr,tt).p;smp.push(P)}
 // Schmaler Keil hinter der Spitze (keine Fahne): Die Innenkante rückt mit dem Alter vom Monouchi zur Spitze,
 // die Deckkraft fällt quadratisch ab, sichtbar erst ab 10 m/s, höchstens 0,35.
 const L=(a,b,k)=>V.add(a,V.mul(V.sub(b,a),k)),kin=i=>.35+.65*i/TRS;
 for(const o of ex.figs){if(!o.weapon)continue;const pts=smp.map(P=>blade(P[o.key],o));
  for(let i=0;i<TRS;i++){const [m0,t0]=pts[i],[m1,t1]=pts[i+1],v=V.len(V.sub(t0,t1))/(TRDT/1000);
   if(v>45)break;const a=Math.min(1,Math.max(0,(v-10)/10))*.35*(1-i/TRS)**2;if(a<.02)continue;
   const q=[L(m0,t0,kin(i)),t0,t1,L(m1,t1,kin(i+1))].map(cam);s+=`<path d="M${q.map(P=>n(P.x)+" "+n(P.y)).join("L")}Z" fill="${ST.trail}" opacity="${n(a*100)/100}"/>`}}
 return s}
// Prüfungsform Kihon 1 und 2 mit Reihō, wie bei Nihon Kendo Kata (Quelle: Kaminarikan, „Bokuto ni yoru Kendo
// Kihon-waza Keiko-ho“: neun Schritte Abstand, drei Schritte vor auf Issoku-ittō, nach jeder Form fünf Schritte zurück).
// Beide Figuren machen den Rahmen gleichzeitig (gleiche Patches, gespiegelt über ihren Platz). Jede steht am Anfang
// KD weiter hinten (oz), so liegen etwa 4,5 m zwischen ihnen. Für die Formen wird auf oz 0 umgerechnet.
const KD=1.35;
const SAGR={lx:.24,ly:.87,lz:.1,dx:0,dy:-1,dz:0,go:.27,ol:1,oh:0}; // Sagetō: Bokuto hängt senkrecht in der rechten Faust (direkt über dem Gummiring), Hand etwas angehoben, Spitze etwa 12 cm über dem Boden
const KTRANS={lx:-.04,ly:1.0,lz:.3,dx:-.92,dy:-.15,dz:-.36,go:.27,ol:0,oh:0};      // vor dem Bauch: linke Hand übernimmt
const TAITO={lx:-.24,ly:.93,lz:.1,dx:-.3,dy:-.2,dz:-.93,go:.27,ol:0,oh:1};       // linke Hüfte, Griff nach vorne
const DRAW0={...TAITO,oh:0};                                                     // rechte Hand am Griff
const DRAW1={lx:-.1,ly:1.02,lz:.45,dx:-.3,dy:-.2,dz:-.93,go:.27,ol:1,oh:0};      // nach vorne herausziehen
const DRAW2={lx:.04,ly:1.0,lz:.3,dx:-.75,dy:.1,dz:.65,go:.05,ol:1,oh:0};       // Spitze schwingt links herum nach vorne
const KSON={...SON,go:0,ol:0,oh:0};
const TOKU={...reach({lx:0,ly:.9,lz:.3,dx:-.18,dy:-.5,dz:.85}),go:0,ol:0,oh:0}; // Kamae lösen: Spitze nach unten links
const both=p=>({k:p,m:p});
// Fünf kleine Schritte zurück (links beginnend) und drei Schritte vor (rechts beginnend), Ayumi-ashi, Bezug oz 0
const k5back=(cap,end)=>[[450,both({lf:-.45,lh:0,rh:1}),cap],[450,both({rf:-.525,rh:0,lh:1})],[450,both({lf:-.95,lh:0,rh:1})],[450,both({rf:-1.2,rh:0,lh:1})],[450,both(end||{lf:-1.55,lh:1,rh:0})]];
const k3fwd=cap=>[[500,both({rf:-.8,rh:0,lh:1}),cap],[650,both({lf:-.2,lh:0,rh:1})],[550,both({rf:.15,rh:0,lh:1})]]; // erster Schritt kurz (rechter Fuß steht schon vorne), Stand höchstens 0,75 m
const between=[[700,both(TOKU),"Kamae lösen: Spitzen sinken nach unten links"],...k5back("Fünf kleine Schritte zurück, links beginnend"),
 [700,both({...KH}),"Chūdan-no-kamae"],[300,{},""],...k3fwd("Drei Schritte vor auf Schlagdistanz, rechts beginnend"),[500,{},""]];
const fullSeq=forms=>[
 [1200,{},"Ausgangsstellung: neun Schritte Abstand, Bokuto in der rechten Hand (Sagetō)"],
 [800,both({bend:.27}),"Rei: Verbeugung etwa 15°, Blick bleibt beim Partner"],[600,{},""],[800,both({bend:0}),"Aufrichten"],[400,{},""],
 [450,both(KTRANS),"Bokuto vor dem Bauch in die linke Hand","",1],[550,both(TAITO),"Taitō: Bokuto an der linken Hüfte, Daumen am Tsuba"],[500,{},""],
 [600,both({rf:.45,rh:0,lh:1}),"Drei große Schritte vor, rechts beginnend"],[600,both({lf:.95,lh:0,rh:1})],
 [500,both({rf:1.47,...DRAW0,rh:0,lh:0}),"Beim dritten Schritt greift die rechte Hand den Griff"],
 [400,both({...DRAW1,sq:.15}),"Bokuto ziehen","",1],[350,both({...DRAW2,sq:.32}),"","",1],
 [700,both({...KSON,rf:KD+.12,lf:KD-.06}),"Sonkyo: die Spitzen treffen sich"],[900,{},""],
 [1100,both({...B,oz:-KD,rf:KD+.15,lf:KD-.2}),"Aufstehen in Chūdan-no-kamae"],[1,both({oz:0,rf:.15,lf:-.2}),"","",1],[400,{},""],
 ...between.slice(0,between.length-4),...k3fwd("Drei Schritte vor auf Schlagdistanz"),[500,{},""],
 ...forms.flatMap((f,i)=>i?[...between,...f]:f),
 [900,both({...KSON}),"Sonkyo"],[400,{},""],
 [350,both({...DRAW2,sq:.46}),"Osame-tō: Bokuto zurück an die linke Hüfte","",1],[400,both({...DRAW1,sq:.46}),"","",1],
 [450,both({...TAITO,sq:.46}),"Linke Hand nimmt das Bokuto, rechte Hand lässt los"],[300,{},""],
 [1000,both({sq:0,rh:0,lh:0,rf:.15,lf:-.06,rfx:.1,lfx:-.1}),"Aufstehen"],[300,{},""],
 [450,both({lf:-.45}),"Fünf kleine Schritte zurück an den Ausgangsplatz"],[450,both({rf:-.7})],[450,both({lf:-1.0})],[450,both({rf:-1.35})],[450,both({lf:-1.35})],[400,{},""],
 [450,both({...KTRANS}),"Bokuto vor dem Bauch in die rechte Hand","",1],[550,both({...SAGR}),"Sagetō"],[400,{},""],
 [800,both({bend:.27}),"Rei"],[600,{},""],[800,both({bend:0}),"Aufrichten"],[800,{},""],
 [1,both({oz:-KD,rf:0,lf:0}),"","",1]];
const FULLS=fullSeq([F1S,F2S]);
const FULL0={...B,...SAGR,oz:-KD,rf:0,lf:0,rh:0,lh:0};
EX.formfull={figs:FIGB,cams:[["Von der Seite",C(v3(6.2,1.7,1.15),v3(0,.85,1.15),330),1],["Schräg von oben",C(v3(4.6,4.2,-.9),v3(0,.6,1.15),330),1]],fr:seq({k:FULL0,m:FULL0},FULLS)};
// 5. Kyu: derselbe Rahmen mit Kihon 3, 4 und 5
EX.formfull5={figs:FIGB,cams:[["Von der Seite",C(v3(6.2,1.7,1.15),v3(0,.85,1.15),330),1],["Schräg von oben",C(v3(4.6,4.2,-.9),v3(0,.6,1.15),330),1]],fr:seq({k:FULL0,m:FULL0},fullSeq([F3S,F4S,F5S]))};
if(typeof module!=="undefined")module.exports={EX,scene,setStage,lastBox};
