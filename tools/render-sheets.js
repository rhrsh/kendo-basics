const {EX,scene}=require('../anim3d.js');const fs=require('fs');const {execSync}=require('child_process');
const which=process.argv.slice(2);
for(const k of (which.length?which:Object.keys(EX))){const ex=EX[k];const dir='sheets/'+k;fs.mkdirSync(dir,{recursive:true});
 const files=[];
 ex.fr.forEach((f,i)=>{if(i>0&&!f.c)return;for(let c=0;c<ex.cams.length;c++){const fn=`${dir}/${String(i).padStart(2,'0')}_${c}`;
  fs.writeFileSync(fn+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="380" height="330" viewBox="0 0 380 330">${scene(ex,c,f.p)}<text x="5" y="12" font-size="10" fill="red">${k} ${i} c${c}: ${f.c}</text></svg>`);
  execSync(`rsvg-convert ${fn}.svg -o ${fn}.png`);files.push(fn+'.png')}});
 execSync(`montage ${files.join(' ')} -tile ${ex.cams.length*2}x -geometry 300x260+2+2 sheets/${k}.png`);console.log(k,files.length)}
