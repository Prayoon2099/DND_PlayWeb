/* เสียงจากไฟล์ของผู้ใช้ (games/<เกม>/assets/sounds/...) ใช้ระบบเดียวกันทุกเกม */
let myGain=null, musicUrl='', musicNode=null, musicTicket=0, clipNodes=[], clipTicket=0;
const clipCache={};
/* เปิดไฟล์ index.html ตรง ๆ (file://) เบราว์เซอร์ไม่ให้ใช้ fetch จึงต้องเล่นด้วย <audio> แทน */
const LOCAL_FILE=location.protocol==='file:';
const elementVolume=()=>Math.min(1,S.mvol*vol);
function playElement(url,path,loop,onEnd){
 const a=new Audio(url);a.loop=loop;a.volume=elementVolume();a.onended=onEnd||null;
 a.play().catch(e=>{if(e.name!=='AbortError')soundFailed(path)});
 return {el:a,stop:()=>a.pause()};
}
const FADE=1.2; /* วินาทีที่ใช้ค่อย ๆ สลับเพลง */

const soundUrl=(id,path)=>'games/'+encodeURIComponent(id)+'/'+path.split('/').map(encodeURIComponent).join('/');
const soundOut=()=>{if(!myGain){myGain=ac.createGain();myGain.gain.value=S.mvol;myGain.connect(master)}return myGain};
async function loadSound(url){
 const res=await fetch(url);if(!res.ok)throw new Error(res.status);
 return ac.decodeAudioData(await res.arrayBuffer());
}
const soundFailed=path=>status('เล่นไฟล์เสียงไม่ได้: '+path);

/* เพลง: เล่นทีละเพลง เปลี่ยนเพลงแล้วเพลงเก่าค่อย ๆ เบาลง  path ว่าง = หยุด */
function setMusic(path){
 if(!ac)return;
 const url=path&&gameId?soundUrl(gameId,path):'';
 if(url===musicUrl)return;
 musicUrl=url;const ticket=++musicTicket;
 if(musicNode){musicNode.stop();musicNode=null}
 if(!url)return;
 const loop=soundLoops(path);
 if(LOCAL_FILE){musicNode=playElement(url,path,loop);return}
 loadSound(url).then(buf=>{
  if(ticket!==musicTicket)return; /* ผู้คุมเปลี่ยนเพลงไปแล้วระหว่างโหลด */
  const src=ac.createBufferSource(),gain=ac.createGain(),t=ac.currentTime;
  src.buffer=buf;src.loop=loop;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(1,t+FADE);
  src.connect(gain).connect(soundOut());src.start();
  musicNode={src,stop(){const now=ac.currentTime;gain.gain.cancelScheduledValues(now);gain.gain.setValueAtTime(gain.gain.value,now);gain.gain.linearRampToValueAtTime(0,now+FADE);src.stop(now+FADE)}};
 }).catch(()=>{if(ticket===musicTicket){musicUrl='';soundFailed(path)}});
}
/* หมวดของไฟล์นี้ตั้งให้วนซ้ำหรือไม่ */
function soundLoops(path){
 const list=(GAMES[gameId]&&GAMES[gameId].sounds)||[];
 const cat=list.find(c=>c.files.some(f=>soundPath(c,f)===path));
 return !cat||cat.loop!==false;
}
/* 1 รายการใน sounds.js = ชื่อไฟล์ หรือ {file:'ชื่อไฟล์', name:'ชื่อปุ่ม'} */
const soundPath=(cat,f)=>'assets/sounds/'+cat.folder+'/'+(f.file||f);
const soundName=f=>f.name||(f.file||f).replace(/\.[^.]+$/,'');

/* เสียงเอฟเฟกต์: เล่นครั้งเดียว ซ้อนกันได้ */
function playClip(path){
 if(!ac||!path||!gameId)return;
 const url=soundUrl(gameId,path),ticket=clipTicket;
 const drop=node=>{clipNodes=clipNodes.filter(x=>x!==node)};
 if(LOCAL_FILE){const node=playElement(url,path,false,()=>drop(node));clipNodes.push(node);return}
 const buf=clipCache[url]||(clipCache[url]=loadSound(url));
 buf.then(b=>{
  if(ticket!==clipTicket)return;
  const src=ac.createBufferSource();src.buffer=b;src.connect(soundOut());src.start();
  clipNodes.push(src);src.onended=()=>drop(src);
 }).catch(()=>{delete clipCache[url];soundFailed(path)});
}
function stopClips(){clipTicket++;clipNodes.forEach(s=>s.stop());clipNodes=[]}

function syncElementVolume(){[musicNode,...clipNodes].forEach(n=>{if(n&&n.el)n.el.volume=elementVolume()})}

/* ทำให้เสียงตรงกับสถานะปัจจุบัน */
function applySound(){
 setAmb(S.amb);
 if(myGain)myGain.gain.value=S.mvol;
 syncElementVolume();
 setMusic(S.music);
}
