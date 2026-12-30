/* แผงควบคุมของผู้คุม และการแตะ/ลากบนเวที (ใช้ร่วมกันทุกเกม) */
const btn=(parent,label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.appendChild(b);return b};
const picks=[];
const game=()=>GAMES[gameId];
const charOf=k=>game().characters[k.kind];
function commit(){trackPlace();placeOnGrid();renderDesk();applySound();flush()}
function choices(id,map,key){for(const [v,n] of Object.entries(map)){const b=btn($(id),n,()=>{if(key==='scene'&&S.scene!==v)selected=null;S[key]=v;commit()});picks.push([b,key,v])}}
const tok=()=>S.tokens.find(k=>k.id===selected);
const change=fn=>{const k=tok();if(k){fn(k);commit()}};

/* ปุ่มที่เหมือนกันทุกเกม: สร้างครั้งเดียว */
choices('weather',WEATHER,'weather');choices('amb',AMB,'amb');
for(const [v,n] of Object.entries(FX))btn($('fx'),n,()=>{S.fx={n:Date.now(),type:v};burst(v);commit()});
for(const [v,n] of Object.entries(SFX))btn($('sfx'),n,()=>{if(!ac)enableSound();S.snd={n:Date.now(),type:v};playSfx(v);commit()});
for(const [v,n] of Object.entries(ACTS))btn($('acts'),n,()=>change(k=>{if(v==='down')k.down=true;else if(v==='up')k.down=false;else{k.act=v;k.actN=Date.now()}}));

SKIN_TONES.forEach((color,i)=>{const b=btn($('skins'),'',()=>change(k=>k.skin=i));b.style.background=color;b.dataset.skin=i;b.setAttribute('aria-label','สีผิวแบบที่ '+(i+1))});
BUILDS.forEach((name,i)=>{btn($('builds'),name,()=>change(k=>k.build=i)).dataset.build=i});
function renderLooks(k){
 const c=k&&charOf(k);$('looks').hidden=!(c&&c.variants);if($('looks').hidden)return;
 const l=lookOf(c,k);
 for(const b of $('skins').children)b.classList.toggle('on',+b.dataset.skin===l.skin);
 for(const b of $('builds').children)b.classList.toggle('on',+b.dataset.build===l.build);
}

/* ปุ่มฉากและรายชื่อตัวละคร: สร้างใหม่ทุกครั้งที่เปลี่ยนเกม */
function buildGameControls(){
 for(let i=picks.length-1;i>=0;i--)if(picks[i][1]==='scene')picks.splice(i,1);
 $('scenes').textContent='';$('newKind').textContent='';
 choices('scenes',Object.fromEntries(Object.entries(game().scenes).map(([k,v])=>[k,v.name])),'scene');
 const groups={}; /* จัดหมวดตาม group ในไฟล์ characters.js */
 for(const [v,c] of Object.entries(game().characters)){
  let box=$('newKind');
  if(c.group){if(!groups[c.group]){groups[c.group]=document.createElement('optgroup');groups[c.group].label=c.group;box.appendChild(groups[c.group])}box=groups[c.group]}
  box.appendChild(new Option(c.name,v));
 }
 $('tokenScene').textContent='';
 for(const [v,sc] of Object.entries(game().scenes))$('tokenScene').add(new Option(sc.name,v));
 buildSoundFolders();buildWorldControls();
}

/* เสียงจากไฟล์: 1 โฟลเดอร์ = 1 หมวดที่พับ/กางได้ */
function buildSoundFolders(){
 const box=$('mySounds');box.textContent='';
 const cats=game().sounds||[];
 if(!cats.length)box.textContent='ยังไม่มีไฟล์เสียง';
 for(const cat of cats){
  const d=document.createElement('details'),sum=document.createElement('summary'),grid=document.createElement('div');
  sum.textContent=cat.folder+' ('+cat.files.length+')'+(cat.loop===false?'':' · วนซ้ำ');grid.className='grid';d.open=true;d.append(sum,grid);box.appendChild(d);
  for(const f of cat.files){
   const path=soundPath(cat,f);
   if(cat.loop===false)btn(grid,soundName(f),()=>{if(!ac)enableSound();S.clip={n:Date.now(),file:path};playClip(path);commit()});
   else btn(grid,soundName(f),()=>{if(!ac)enableSound();S.music=S.music===path?'':path;commit()}).dataset.music=path; /* กดซ้ำ = หยุด */
  }
 }
}
$('stopMine').onclick=()=>{S.music='';S.clip={n:Date.now(),file:''};stopClips();commit()};
$('mvol').oninput=()=>{S.mvol=+$('mvol').value;commit()};

/* ตัวละครใหม่เริ่มแบบซ่อนเสมอ ผู้คุมต้องกด "แสดง" ผู้เล่นจึงเห็น */
function addToken(){
 if(S.tokens.length>=MAX_TOKENS){status('ตัวละครเต็ม ('+MAX_TOKENS+' ตัว)');return}
 const kind=$('newKind').value,c=game().characters[kind];if(!c)return;
 const hp=c.hp||10,n=S.tokens.length,id='t'+Date.now().toString(36);
 S.tokens.push({id,kind,name:$('newName').value.trim()||c.name,x:300+(n*190)%1100,y:700+(n%3)*50,face:1,size:1,hidden:true,down:false,act:'',actN:0,say:'',scene:S.scene,cells:c.cells||1,...(c.variants?lookOf(c):{}),color:c.color||TOKEN_COLORS[n%TOKEN_COLORS.length],...kitFor(c),hp,maxHp:hp,showHp:true,stats:statsFor(c)});
 selected=id;$('newName').value='';commit();
}
$('add').onclick=addToken;
$('flip').onclick=()=>change(k=>k.face*=-1);
$('bigger').onclick=()=>change(k=>{if(gridOn())k.cells=Math.min(4,k.cells+1);else k.size=Math.min(2,k.size*1.15)});
$('smaller').onclick=()=>change(k=>{if(gridOn())k.cells=Math.max(1,k.cells-1);else k.size=Math.max(.5,k.size/1.15)});
$('del').onclick=()=>{S.tokens=S.tokens.filter(k=>k.id!==selected);selected=null;commit()};
$('hp').onchange=()=>change(k=>setHp(k,$('hp').value));
$('maxHp').onchange=()=>change(k=>{const full=k.hp===k.maxHp;k.maxHp=toHp($('maxHp').value,1,HP_LIMIT);setHp(k,full?k.maxHp:k.hp)});
$('damage').onclick=()=>change(k=>{const n=toHp($('hpStep').value,0,HP_LIMIT);if(!n)return;setHp(k,k.hp-n);k.act='hurt';k.actN=Date.now()});
$('heal').onclick=()=>change(k=>setHp(k,k.hp+toHp($('hpStep').value,0,HP_LIMIT)));
$('showHp').onchange=()=>change(k=>k.showHp=$('showHp').checked);
/* ช่องกรอกค่าสถานะ 6 ช่อง */
for(const [v,n] of Object.entries(STATS)){
 const label=document.createElement('label'),name=document.createElement('span'),input=document.createElement('input'),mod=document.createElement('b');
 name.textContent=n;label.title=STAT_NAMES[v];input.type='number';input.min=1;input.max=30;input.id='stat-'+v;mod.id='mod-'+v;
 input.onchange=()=>change(k=>k.stats[v]=toStat(input.value));
 label.append(name,input,mod);$('stats').appendChild(label);
}
$('tokenScene').onchange=()=>change(k=>k.scene=$('tokenScene').value);
$('sayBtn').onclick=()=>change(k=>{k.say=$('say').value.trim()});
$('atlas').onclick=()=>{S.atlas=!S.atlas;commit()};
$('allPlaces').onchange=()=>{S.allPlaces=$('allPlaces').checked;commit()};
$('trailClear').onclick=()=>{S.trail=S.at?[S.at]:[];commit()};
$('curtain').onclick=()=>{S.curtain=!S.curtain;commit()};
$('sceneSay').onclick=()=>{const sc=game().scenes[S.scene];$('caption').value=sc.say||''};
$('capShow').onclick=()=>{S.caption=$('caption').value.trim();commit()};
$('capHide').onclick=()=>{S.caption='';commit()};
$('notes').onchange=()=>{S.notes=$('notes').value.slice(0,4000);commit()};

const TABS={scene:'ฉาก',actors:'ตัวละคร',dice:'ลูกเต๋า',fx:'เอฟเฟกต์',sound:'เสียง',kit:'สกิล·ของ'};
for(const [v,n] of Object.entries(TABS)){const b=btn($('tabs'),n,()=>{document.querySelectorAll('[data-tab]').forEach(s=>s.hidden=s.dataset.tab!==v);[...$('tabs').children].forEach(x=>x.classList.toggle('on',x===b))});if(v==='scene')b.classList.add('on')}

function renderDesk(){
 picks.forEach(([b,key,v])=>b.classList.toggle('on',S[key]===v));
 $('curtain').textContent=S.curtain?'เปิดม่านให้ผู้เล่นดู':'ปิดม่าน';$('curtain').classList.toggle('on',S.curtain);
 document.querySelectorAll('[data-music]').forEach(b=>b.classList.toggle('on',b.dataset.music===S.music));
 $('mvol').value=S.mvol;
 const scenes=game().scenes,list=$('list'),away=$('away');list.textContent='';away.textContent='';
 $('hereTitle').textContent='ในฉากนี้: '+scenes[S.scene].name;
 for(const k of S.tokens){const row=document.createElement('div');row.className='tok';
  const where=here(k)?'':' · อยู่ '+scenes[k.scene].name;
  const b=btn(row,k.name+' · '+(charOf(k)?charOf(k).name:'ไม่พบ')+' · HP '+k.hp+'/'+k.maxHp+(k.hidden?' (ซ่อน)':'')+where,()=>{selected=k.id;renderDesk()});b.classList.toggle('on',k.id===selected);
  if(here(k)){btn(row,k.hidden?'แสดง':'ซ่อน',()=>{k.hidden=!k.hidden;commit()});list.appendChild(row)}
  else{btn(row,'พามาที่นี่',()=>{k.scene=S.scene;selected=k.id;commit()});away.appendChild(row)}}
 if(!list.children.length)list.textContent='ยังไม่มีตัวละครในฉากนี้';
 $('awayBox').hidden=!away.children.length;
 const k=tok();$('sel').hidden=!k;renderLooks(k);if(k){$('selName').textContent='สั่ง: '+k.name;$('tokenScene').value=k.scene;$('hp').value=k.hp;$('maxHp').value=k.maxHp;$('showHp').checked=k.showHp!==false;
  for(const v in STATS){$('stat-'+v).value=k.stats[v];$('mod-'+v).textContent=signed(modifier(k.stats[v]))}}
 $('sceneSay').hidden=!game().scenes[S.scene].say;
 renderRollWho();renderInventory();renderGridControls();renderWorldControls();
}

/* แตะ / ลากตัวละครบนเวที */
let drag=null;
const cvPos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*1600,y:(e.clientY-r.top)/r.height*900}};
const clamp=p=>({x:Math.max(40,Math.min(1560,p.x)),y:Math.max(560,Math.min(850,p.y))});
/* ตำแหน่งที่ใช้อยู่ขึ้นกับโหมด: ภาพฉาก = x,y  ตาราง = gx,gy */
const hitToken=p=>{const list=S.tokens.filter(here);
 if(gridOn())return list.reverse().find(k=>Math.hypot(p.x-k.gx,p.y-k.gy)<+S.cell*k.cells*.5);
 return list.sort((a,b)=>b.y-a.y).find(k=>Math.abs(p.x-k.x)<70*k.size&&p.y<k.y+30&&p.y>k.y-heightOf(charOf(k))*.85*k.size)};
cv.onpointerdown=e=>{if(role!=='dm'||!gameId)return;if(atlasOn())return tapWorld(cvPos(e));const p=cvPos(e),hit=hitToken(p);
 if(hit){selected=hit.id;drag={id:hit.id,sx:p.x,sy:p.y,dx:p.x-(gridOn()?hit.gx:hit.x),dy:p.y-(gridOn()?hit.gy:hit.y),from:{gx:hit.gx,gy:hit.gy},moved:false};cv.setPointerCapture(e.pointerId);renderDesk()}
 else if(tok()&&here(tok()))change(k=>Object.assign(k,gridOn()?snap(p.x,p.y,k.cells):{...clamp(p),face:p.x<k.x?-1:1}))};
cv.onpointermove=e=>{if(!drag)return;const p=cvPos(e);if(!drag.moved&&Math.hypot(p.x-drag.sx,p.y-drag.sy)<14)return;drag.moved=true;const k=tok();if(!k)return;
 const at={x:p.x-drag.dx,y:p.y-drag.dy};
 Object.assign(k,gridOn()?snap(at.x,at.y,k.cells):clamp(at));
 const a=anim.get(k.id);if(a){a.x=gridOn()?k.gx:k.x;a.y=gridOn()?k.gy:k.y}};
cv.onpointerup=cv.onpointercancel=()=>{if(drag&&drag.moved)commit();drag=null};
/* ขณะลากบนตาราง บอกระยะที่เดิน (เห็นเฉพาะผู้คุม) */
function drawMeasure(){
 const k=drag&&drag.moved&&tok();if(!k)return;
 const n=gridDistance(drag.from,k);
 L(drag.from.gx,drag.from.gy,k.gx,k.gy,'#e8b04bcc',5);
 g.textAlign='center';g.font='600 30px "IBM Plex Sans Thai",sans-serif';outlined(n+' ช่อง · '+n*FEET_PER_CELL+' ฟุต',k.gx,Math.max(34,k.gy-+S.cell*k.cells*.55));
}
