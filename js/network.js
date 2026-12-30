/* เชื่อมจอผู้คุมกับผู้เล่น (PeerJS: ผู้คุมเป็นเจ้าของห้อง ผู้เล่นเชื่อมเข้ามา) */
const PREFIX='dndstage-';
let conns=[];
const status=s=>$('status').textContent=s;

/* ข้อมูลที่ส่งให้ผู้เล่น: ไม่มีตัวที่ซ่อนอยู่และไม่มีบันทึกลับ */
const publicState=()=>{const base={game:gameId,curtain:S.curtain,amb:S.curtain?'none':S.amb,music:S.curtain?'':S.music,mvol:S.mvol,clip:S.clip,fx:S.fx,sheet:publicSheet(),snd:S.snd,
  at:S.at,pin:S.pin,trail:S.trail,allPlaces:S.allPlaces,
  dice:S.curtain||S.dice.secret?{n:S.dice.n,rolls:[]}:S.dice}; /* ทอยลับไม่ถูกส่งออกไป */
 return S.curtain?{...base,tokens:[],caption:''}:{...base,mode:S.mode,cell:S.cell,floors:S.floors,scene:S.scene,atlas:S.atlas,weather:S.weather,caption:S.caption,tokens:S.tokens.filter(k=>!k.hidden&&here(k)).map(({stats,skills,items,energy,maxEnergy,...k})=>k.showHp===false?{...k,hp:0,maxHp:0}:k) /* ผู้เล่นไม่ได้รับค่าสถานะ */}}; /* ซ่อนเลือด = ไม่ส่งตัวเลข */
const saveKey=id=>'dnd-stage-'+id; /* แต่ละเกมบันทึกเวทีแยกกัน */
function flush(){
 if(gameId)try{localStorage.setItem(saveKey(gameId),JSON.stringify(S))}catch(e){}
 const d=publicState();conns.forEach(c=>{if(c.open)c.send(d)});
}
const newPeer=id=>new Peer(id,window.PEER_OPTIONS||{});
function hostRoom(code){
 const peer=newPeer(PREFIX+code);
 const count=()=>status('ห้อง '+code+' · ผู้เล่นเชื่อมต่อ '+conns.length+' จอ');
 peer.on('open',count);
 peer.on('connection',c=>{
  c.on('open',()=>{conns.push(c);c.send(publicState());count()});
  c.on('close',()=>{conns=conns.filter(x=>x!==c);count()});
 });
 peer.on('disconnected',()=>setTimeout(()=>{if(!peer.destroyed)peer.reconnect()},3000));
 peer.on('error',e=>status(e.type==='unavailable-id'?'ห้องนี้เปิดอยู่ในแท็บอื่น ปิดแท็บนั้นแล้วรีเฟรช':'เชื่อมต่อมีปัญหา ('+e.type+')'));
}
function joinRoom(code){
 let peer,timer;
 const retry=()=>{clearTimeout(timer);timer=setTimeout(connect,3000)};
 function connect(){
  if(peer)peer.destroy();
  const p=peer=newPeer();
  p.on('open',()=>{const c=p.connect(PREFIX+code,{reliable:true});
   c.on('data',receive);
   c.on('close',()=>{if(p===peer)retry()});
  });
  p.on('error',()=>{if(p===peer)retry()});
 }
 S.curtain=true;connect();
}
function receive(d){ /* ฝั่งผู้เล่น */
 const next={...blank(),...d};
 if(next.game!==gameId){gameId=next.game;seen=null;anim.clear();parts=[];clearDice();party=null;myAtlas=false;$('pMap').classList.remove('on');$('pMap').hidden=!(GAMES[gameId]&&GAMES[gameId].info.world)} /* เปลี่ยนเกม: ไม่เล่นเอฟเฟกต์เก่าซ้ำ */
 if(seen){if(next.fx.n!==seen.fx&&!next.curtain)burst(next.fx.type);if(next.snd.n!==seen.snd&&!next.curtain)playSfx(next.snd.type)}
 if(seen&&next.dice.n!==seen.dice){if(next.dice.rolls.length)showDice(next.dice);else clearDice()}
 if(next.curtain)clearDice();
 const newClip=seen&&next.clip.n!==seen.clip;
 renderSheet(next.curtain?null:next.sheet);
 seen={fx:next.fx.n,snd:next.snd.n,clip:next.clip.n,dice:next.dice.n};S=next;applySound();
 if(S.curtain||!gameId)stopClips();
 else if(newClip){if(S.clip.file)playClip(S.clip.file);else stopClips()}
}
