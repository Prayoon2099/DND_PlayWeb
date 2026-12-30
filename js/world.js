/* แผนที่โลก: บอกว่าคณะผู้เล่นอยู่ที่ไหน  ข้อมูลอยู่ใน world ของ games/<เกม>/game.js (เกมที่ไม่มีก็ไม่แสดงปุ่ม) */
let myAtlas=false; /* ผู้เล่นกดดูแผนที่เองที่เครื่องตัวเอง */
const worldOf=()=>gameId&&GAMES[gameId]&&GAMES[gameId].info.world;
const atlasOn=()=>!!worldOf()&&(S.atlas||(role==='player'&&myAtlas));
const placeOfScene=scene=>{const w=worldOf();return w?Object.keys(w.places).find(k=>w.places[k].scenes.includes(scene)):undefined};

function moveParty(key){
 S.at=key;S.pin=null;
 if(S.trail[S.trail.length-1]!==key)S.trail=[...S.trail,key].slice(-40);
}
/* เปลี่ยนฉากตอนม่านเปิด หมุดเดินตามเอง (ร้านค้า/ในบ้าน ไม่ย้ายหมุด) */
function trackPlace(){
 if(!worldOf()||S.curtain||S.seenScene===S.scene)return;
 S.seenScene=S.scene;const key=placeOfScene(S.scene);if(key)moveParty(key);
}

/* เส้นทางตามถนนจากสถานที่ a ไป b (ไม่มีถนนต่อถึงกัน = เส้นตรง) */
function roadBetween(w,a,b){
 const queue=[[a,[[w.places[a].x,w.places[a].y]]]],done=new Set([a]);
 while(queue.length){
  const [at,pts]=queue.shift();if(at===b)return pts;
  for(const r of w.roads){const fwd=r.a===at,next=fwd?r.b:r.b===at?r.a:null;if(!next||done.has(next))continue;
   done.add(next);queue.push([next,[...pts,...(fwd?r.pts:[...r.pts].reverse())]])}
 }
 return [[w.places[a].x,w.places[a].y],[w.places[b].x,w.places[b].y]];
}
function along(pts,f){ /* จุดที่สัดส่วน f (0-1) ของเส้น */
 const len=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]));let d=f*len.reduce((s,x)=>s+x,0);
 for(let i=0;i<len.length;i++){if(d<=len[i]){const k=len[i]?d/len[i]:0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k]}d-=len[i]}
 return pts[pts.length-1];
}

let party=null; /* ตำแหน่งหมุดที่กำลังเคลื่อน */
function partyAt(w,t){
 const at=w.places[S.at]?S.at:'',target=S.pin?[S.pin.x,S.pin.y]:at?[w.places[at].x,w.places[at].y]:null;
 if(!target)return null;
 const id=gameId+'|'+target.join(',');
 if(!party||party.game!==gameId)party={game:gameId,id,pts:[target,target],t0:-9,dur:1,pos:target,at};
 else if(party.id!==id){
  const byRoad=!S.pin&&at&&party.at&&w.places[party.at];
  const pts=byRoad?[party.pos,...roadBetween(w,party.at,at).slice(1)]:[party.pos,target];
  const length=pts.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]),0);
  Object.assign(party,{id,pts,t0:t,dur:Math.max(.6,Math.min(4,length/260)),at:S.pin?'':at});
 }
 const f=Math.min(1,(t-party.t0)/party.dur);
 party.pos=along(party.pts,f*f*(3-2*f));party.walking=f<1;
 return party.pos;
}

function paintWorld(G,t,dm){
 const w=G.info.world,im=image(G.id,w.image);
 if(!loaded(im)){R(0,0,1600,900,'#24232e');if(im.failed)missingLabel(800,450,'ไม่พบแผนที่ '+w.image);return}
 paintCover(im,im.naturalWidth,im.naturalHeight);
 /* หมอกลอยรอบขอบแผนที่ */
 for(let i=0;i<22;i++){const side=i%4,p=(rnd(i)*1900+t*(6+rnd(i+9)*9))%1900-150,edge=20+rnd(i+3)*50+Math.sin(t*.3+i)*18;
  glow(side<2?p:side===2?edge-40:1640-edge,side===0?edge-40:side===1?940-edge:p*.56,150+rnd(i+5)*90,'rgba(222,228,240,.3)')}
 /* เส้นทางที่คณะเดินมาแล้ว */
 const trail=S.trail.filter(k=>w.places[k]);
 g.save();g.setLineDash([4,16]);g.lineDashOffset=-t*14;g.lineCap='round';g.lineJoin='round';
 for(const [color,width] of [['#0009',11],['#ffd36a',6]]){g.strokeStyle=color;g.lineWidth=width;
  for(let i=1;i<trail.length;i++){g.beginPath();roadBetween(w,trail[i-1],trail[i]).forEach((p,n)=>n?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}}
 g.restore();
 /* ป้ายชื่อสถานที่: ที่ยังไม่เคยไป ผู้เล่นเห็นเป็น ??? */
 g.textAlign='center';g.textBaseline='middle';
 for(const [key,p] of Object.entries(w.places)){
  const known=trail.includes(key)||S.at===key,text=known||dm||S.allPlaces?p.name:'???';
  g.font='600 24px "Pridi","IBM Plex Sans Thai",serif';
  const wd=g.measureText(text).width+26,x=Math.max(wd/2+6,Math.min(1594-wd/2,p.x)),y=Math.min(872,p.y+(p.label||48));
  C(p.x,p.y,8,known?'#ffd36a':'#d8d4e4');
  g.globalAlpha=known?1:dm&&!S.allPlaces?.62:.85;
  R(x-wd/2,y-19,wd,38,'rgba(20,14,10,.82)');g.strokeStyle=known?'#e8b04b':'#8d86a6';g.lineWidth=2;g.strokeRect(x-wd/2,y-19,wd,38);
  g.fillStyle=known?'#fdf0cc':'#d8d4e4';g.fillText(text,x,y+1);g.globalAlpha=1;
 }
 /* หมุดคณะผู้เล่น */
 const pos=partyAt(w,t);
 if(pos){
  const [x,y]=pos,bob=party.walking?Math.abs(Math.sin(t*9))*9:Math.sin(t*3)*5,top=y-66-bob,ring=(t*.8)%1;
  g.strokeStyle=`rgba(255,80,60,${1-ring})`;g.lineWidth=5;g.beginPath();g.ellipse(x,y,16+ring*48,(16+ring*48)*.55,0,0,7);g.stroke();
  E(x,y,15,7,'#0007');glow(x,top,70,'rgba(255,200,90,.55)');
  g.fillStyle='#d93a2b';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(x,y-6-bob);
  g.bezierCurveTo(x-12,top+30,x-28,top+18,x-28,top);g.arc(x,top,28,Math.PI,0);g.bezierCurveTo(x+28,top+18,x+12,top+30,x,y-6-bob);g.fill();g.stroke();
  C(x,top,11,'#fff');
  const here_=S.pin?'':w.places[S.at].name,scene=G.scenes[S.scene],owner=placeOfScene(S.scene);
  const sub=!S.pin&&scene&&(!owner||owner===S.at)&&scene.name!==here_?scene.name:'';
  const text='คณะของเจ้าอยู่ที่นี่'+(sub?' · '+sub:'');
  g.font='600 26px "IBM Plex Sans Thai",sans-serif';
  const wd=g.measureText(text).width+30,bx=Math.max(wd/2+6,Math.min(1594-wd/2,x)),by=Math.max(26,top-54);
  R(bx-wd/2,by-21,wd,42,'#d93a2b');g.fillStyle='#fff';g.fillText(text,bx,by+1);
 }
 g.textBaseline='alphabetic';
}

/* แผงผู้คุม */
function buildWorldControls(){
 const w=worldOf();$('worldBox').hidden=!w;$('pMap').hidden=!w;$('places').textContent='';party=null;
 if(w)for(const [key,p] of Object.entries(w.places))btn($('places'),p.name,()=>{moveParty(key);commit()}).dataset.place=key;
}
function renderWorldControls(){
 if(!worldOf())return;
 $('atlas').textContent=S.atlas?'ปิดแผนที่ กลับไปที่ฉาก':'เปิดแผนที่ให้ผู้เล่นดู';$('atlas').classList.toggle('on',S.atlas);
 $('allPlaces').checked=S.allPlaces;
 for(const b of $('places').children)b.classList.toggle('on',!S.pin&&b.dataset.place===S.at);
}
/* ผู้คุมแตะแผนที่: ใกล้สถานที่ = ย้ายไปที่นั่น, ที่อื่น = ปักหมุดตรงจุดที่แตะ */
function tapWorld(p){
 const hit=Object.entries(worldOf().places).find(([,q])=>Math.hypot(p.x-q.x,p.y-q.y)<55||Math.hypot(p.x-q.x,p.y-q.y-(q.label||48))<30);
 if(hit)moveParty(hit[0]);else S.pin={x:Math.round(p.x),y:Math.round(p.y)};
 commit();
}
