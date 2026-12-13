// Führt alle Prüfungen aus und meldet am Ende, ob alles in Ordnung ist. Vor jedem Veröffentlichen ausführen.
// Aufruf: node tools/check-all.js
const {spawnSync}=require('child_process'),path=require('path');
const checks=[['Bewegungsfehler','check-animations.js',o=>/keine Befunde/.test(o)],['Klinge im eigenen Körper','check-clipping.js',o=>/fertig/.test(o)&&!/Treffer:/.test(o)],
 ['Schlag und Fußschritt','check-strikes.js',o=>/keine Befunde/.test(o)],['Vergleich mit gespeichertem Stand','snapshot.js',o=>/keine Abweichung/.test(o)]];
let bad=0;for(const [name,file,ok] of checks){const r=spawnSync('node',[path.join(__dirname,file)],{encoding:'utf8'});const out=(r.stdout||'')+(r.stderr||'');
 const pass=ok(out);if(!pass)bad++;console.log(`${pass?'OK    ':'FEHLER'} ${name}`);if(!pass)console.log(out.split('\n').filter(l=>l.trim()&&!/\(Info\)/.test(l)).slice(-15).map(l=>'   '+l).join('\n'))}
console.log(bad?`\n${bad} Prüfung(en) mit Befund`:'\nalle Prüfungen bestanden');process.exit(bad?1:0);
