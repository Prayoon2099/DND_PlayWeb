/* โหลดเกมจากโฟลเดอร์ games/  (ปกติไม่ต้องแก้ไฟล์นี้) */
const GAMES={};
const IMAGES={};

/* ชื่อเกม = ชื่อโฟลเดอร์ของไฟล์ที่กำลังทำงาน */
function currentGame(){
 const parts=document.currentScript.src.split('/');
 const id=decodeURIComponent(parts[parts.length-2]);
 return GAMES[id]||(GAMES[id]={id,info:null,scenes:null,characters:null,sounds:null});
}
/* คำสั่งนี้ถูกเรียกจากไฟล์ในโฟลเดอร์เกม */
function gameInfo(info){currentGame().info=info}
function gameScenes(scenes){currentGame().scenes=scenes}
function gameCharacters(chars){currentGame().characters=chars}

function gameSounds(sounds){currentGame().sounds=sounds} /* ไม่มีก็เล่นได้ */

function loadScript(src){
 return new Promise(done=>{const s=document.createElement('script');s.src=src;s.async=false;s.onload=s.onerror=done;document.body.appendChild(s)});
}
async function loadGames(){
 for(const id of window.GAME_LIST||[])
  for(const file of ['game.js','scenes.js','characters.js','sounds.js'])
   await loadScript('games/'+encodeURIComponent(id)+'/'+file);
}
/* คืนรายชื่อไฟล์ที่โหลดไม่สำเร็จ (ว่าง = เกมพร้อมเล่น) */
function missingFiles(id){
 const g=GAMES[id]||{};
 return [['info','game.js'],['scenes','scenes.js'],['characters','characters.js']].filter(([k])=>!g[k]||(k==='scenes'&&!Object.keys(g[k]).length)).map(([,f])=>f);
}
const ready=id=>!!GAMES[id]&&!missingFiles(id).length;

/* รูปภาพ: path นับจากโฟลเดอร์ของเกมนั้น */
function image(id,path){
 const url='games/'+encodeURIComponent(id)+'/'+path;
 if(!IMAGES[url]){const im=new Image();im.onerror=()=>{im.failed=true};im.src=url;IMAGES[url]=im}
 return IMAGES[url];
}
const loaded=im=>im.complete&&im.naturalWidth>0;
