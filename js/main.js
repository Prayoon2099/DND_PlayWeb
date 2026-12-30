/* เริ่มโปรแกรม และสลับระหว่างหน้าเลือกเกม / หน้าเวที */
let idle;
function wake(){$('float').classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>$('float').classList.add('idle'),3500)}
addEventListener('pointermove',wake);addEventListener('pointerdown',wake);
$('soundBtn').onclick=$('pSound').onclick=enableSound;
$('vol').oninput=()=>{vol=+$('vol').value;if(master)master.gain.value=vol;syncElementVolume()};
$('pFull').onclick=()=>{const d=document.documentElement;(document.fullscreenElement?document.exitFullscreen():d.requestFullscreen?d.requestFullscreen():Promise.reject()).catch(()=>{})};
$('pMap').onclick=()=>{myAtlas=!myAtlas;$('pMap').classList.toggle('on',myAtlas)};
$('homeBtn').onclick=()=>{location.hash=''};

function loadStage(id){
 let saved=null;
 try{saved=JSON.parse(localStorage.getItem(saveKey(id))||(id==='GAME_Fantasy'?localStorage.getItem('dnd-stage'):null))}catch(e){}
 const s={...blank(),...saved,atlas:false,music:'',dice:blank().dice,sheet:null},scenes=GAMES[id].scenes; /* เปิดเกมใหม่ยังไม่เล่นเพลง */
 if(!scenes[s.scene])s.scene=Object.keys(scenes)[0];
 for(const k of s.tokens)if(k.maxHp===undefined){const c=GAMES[id].characters[k.kind];k.maxHp=k.hp=(c&&c.hp)||10;k.showHp=true} /* เวทีที่บันทึกไว้ก่อนมีระบบเลือด */
 for(const k of s.tokens)if(!k.stats)k.stats=statsFor(GAMES[id].characters[k.kind]);
 for(const k of s.tokens)if(!k.skills)Object.assign(k,kitFor(GAMES[id].characters[k.kind]));
 for(const k of s.tokens)if(!scenes[k.scene])k.scene=s.scene; /* เวทีเก่า หรือฉากถูกลบ */
 for(const k of s.tokens)if(!k.cells)k.cells=(GAMES[id].characters[k.kind]||{}).cells||1;
 return s;
}
function resetStage(){selected=null;anim.clear();parts=[];shake=flash=0;clearDice();$('diceResult').textContent=''}

function openGame(id){
 gameId=id;S=loadStage(id);resetStage();
 $('home').hidden=true;$('play').hidden=false;$('homeBtn').hidden=false;
 $('title').textContent=GAMES[id].info.title;
 buildGameControls();placeOnGrid();$('caption').value=S.caption;$('notes').value=S.notes;
 commit();
}
function showHome(){
 gameId=null;S=blank();resetStage();renderSheet(null);stopClips();applySound();flush(); /* ผู้เล่นจะเห็น "รอผู้คุมเลือกเกม" */
 $('home').hidden=false;$('play').hidden=true;$('homeBtn').hidden=true;
 $('title').textContent='โรงละครนักผจญภัย';
}

/* การ์ดเกมในหน้าแรก สร้างจาก games/list.js อัตโนมัติ */
function buildHome(){
 const box=$('games');box.textContent='';
 for(const id of window.GAME_LIST||[]){
  const card=document.createElement('button');card.type='button';card.className='card';
  const add=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;card.appendChild(el);return el};
  if(ready(id)){
   const G=GAMES[id],sc=Object.values(G.scenes)[0],thumb=add('canvas','');thumb.width=480;thumb.height=270;
   const paint=()=>{const t=thumb.getContext('2d');
    if(sc.image){const im=image(id,sc.image);loaded(im)?t.drawImage(im,0,0,480,270):im.addEventListener('load',paint,{once:true})}
    else{paintScene(id,sc,1);t.drawImage(cv,0,0,480,270)}};
   paint();
   add('strong',G.info.title);add('span',G.info.description||'');
   add('small',Object.keys(G.scenes).length+' ฉาก · '+Object.keys(G.characters).length+' ตัวละคร');
   card.onclick=()=>{location.hash='game-'+encodeURIComponent(id)};
  }else{
   add('strong',id);add('span','โหลดไม่สำเร็จ ตรวจไฟล์ในโฟลเดอร์ games/'+id+': '+missingFiles(id).join(', '));card.disabled=true;
  }
  box.appendChild(card);
 }
}
function route(){
 const m=location.hash.match(/^#game-(.+)$/),id=m&&decodeURIComponent(m[1]);
 if(id&&ready(id))openGame(id);else showHome();
}
const roomFromHash=()=>(location.hash.match(/^#join-([a-z0-9]+)$/)||[])[1];

async function start(){
 requestAnimationFrame(frame);
 const join=roomFromHash();
 if(join){document.body.classList.add('player');$('home').hidden=true;$('play').hidden=false}
 await loadGames();
 if(typeof Peer==='undefined')status('โหลดระบบเชื่อมต่อไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วรีเฟรช');
 addEventListener('hashchange',()=>{if(join||roomFromHash())location.reload();else route()});
 if(join){
  role='player';wake();
  if(typeof Peer!=='undefined')joinRoom(join);
  return;
 }
 let code=null;
 try{code=localStorage.getItem('dnd-room')}catch(e){}
 if(!code){code=Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>'abcdefghjkmnpqrstuvwxyz23456789'[n%31]).join('');try{localStorage.setItem('dnd-room',code)}catch(e){}}
 const link=location.href.split('#')[0]+'#join-'+code;
 $('copyBtn').onclick=()=>navigator.clipboard.writeText(link).then(()=>status('คัดลอกลิงก์แล้ว'),()=>prompt('ลิงก์ผู้เล่น',link));
 $('playerBtn').onclick=()=>window.open(link,'_blank');
 role='dm';$('desk').hidden=false;
 buildHome();route();
 if(typeof Peer!=='undefined')hostRoom(code);
}
start();
