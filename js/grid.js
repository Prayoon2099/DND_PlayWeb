/* โหมดตาราง (battle map): มองจากด้านบน ตัวละครเป็นวงกลมมีชื่อ ใช้ร่วมกันทุกเกม */
const MODES={story:'ภาพฉาก',grid:'ตาราง'};
const CELLS={100:'ช่องใหญ่',75:'ช่องกลาง',60:'ช่องเล็ก'};
const FEET_PER_CELL=5;
/* พื้นตาราง: [ชื่อปุ่ม, สีพื้น, สีลาย, สีเส้นตาราง]  เพิ่มพื้นใหม่ได้ที่นี่ */
const FLOORS={
 grass:['หญ้า','#4f7a45','#5d8a50','#0006'],
 stone:['หิน','#5d5a66','#6b6874','#0008'],
 wood:['ไม้','#7a5233','#8a5f3c','#0007'],
 sand:['ทราย','#c9ad74','#d6bc86','#0005'],
 paper:['กระดาษ','#e8dcc0','#dfd0ad','#5a462866'],
 space:['อวกาศ','#1b2236','#252e47','#7fd8ff44'],
 picture:['ภาพของฉาก'],
};
const TOKEN_COLORS=['#3f6fb8','#b8443a','#3f8f6b','#8a52b0','#c07a2a','#5d6470'];

const gridOn=()=>S.mode==='grid';
const floorOf=()=>{const sc=game().scenes[S.scene];return FLOORS[S.floors[S.scene]]?S.floors[S.scene]:sc&&FLOORS[sc.floor]?sc.floor:sc&&sc.map?'picture':'stone'};
/* พื้นที่ตารางอยู่กลางเวที 1600x900 */
function board(){const c=+S.cell,cols=Math.floor(1600/c),rows=Math.floor(900/c);return {c,cols,rows,x:(1600-cols*c)/2,y:(900-rows*c)/2}}
/* ปรับตำแหน่งให้ลงช่อง  n = ตัวละครกินกี่ช่องต่อด้าน */
function snap(x,y,n){
 const b=board(),fit=(v,start,count)=>start+(Math.max(0,Math.min(count-n,Math.round((v-start)/b.c-n/2)))+n/2)*b.c;
 return {gx:fit(x,b.x,b.cols),gy:fit(y,b.y,b.rows)};
}
/* ตัวละครที่ยังไม่มีตำแหน่งบนตาราง ให้หาช่องว่างให้ */
function placeOnGrid(){
 if(!gridOn())return;
 const b=board();
 for(const k of S.tokens){
  if(k.gx!==undefined){Object.assign(k,snap(k.gx,k.gy,k.cells));continue}
  const taken=p=>S.tokens.some(o=>o!==k&&o.scene===k.scene&&o.gx!==undefined&&Math.hypot(o.gx-p.gx,o.gy-p.gy)<b.c*(o.cells+k.cells)/2*.9);
  let spot;
  for(let row=1;row<b.rows&&!spot;row++)for(let col=1;col<b.cols&&!spot;col++){const p=snap(b.x+(col+k.cells/2)*b.c,b.y+(row+k.cells/2)*b.c,k.cells);if(!taken(p))spot=p}
  Object.assign(k,spot||snap(800,450,k.cells));
 }
}
const gridDistance=(a,b)=>Math.round(Math.max(Math.abs(a.gx-b.gx),Math.abs(a.gy-b.gy))/+S.cell); /* เดินทแยง = 1 ช่อง */

function paintMap(G,t){
 const sc=G.scenes[S.scene],floor=floorOf(),b=board();let line='#fff5';
 if(floor==='picture'){
  if(sc.map)paintScene(G.id,{image:sc.map},t);else paintScene(G.id,sc,t);
  line='#fff6';
 }else{
  const [,base,spot,edge]=FLOORS[floor];line=edge;R(0,0,1600,900,base);
  for(let i=0;i<420;i++)E(rnd(i)*1600,rnd(i+500)*900,4+rnd(i+9)*16,3+rnd(i+4)*9,spot);
 }
 for(let i=0;i<=b.cols;i++)L(b.x+i*b.c,b.y,b.x+i*b.c,b.y+b.rows*b.c,line,2);
 for(let i=0;i<=b.rows;i++)L(b.x,b.y+i*b.c,b.x+b.cols*b.c,b.y+i*b.c,line,2);
}

const tokenColor=k=>k.color||TOKEN_COLORS[[...k.kind].reduce((s,ch)=>s+ch.charCodeAt(0),0)%TOKEN_COLORS.length];
const initial=name=>{const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th').segment(name)].map(s=>s.segment):[...name];
 const i=seg[0]&&/^[เแโใไ]/.test(seg[0])&&seg[1]?1:0;return (seg[i]||'?').toUpperCase()}; /* ข้ามสระหน้าภาษาไทย */
const outlined=(text,x,y)=>{g.lineWidth=5;g.strokeStyle='#000c';g.strokeText(text,x,y);g.fillStyle='#fff';g.fillText(text,x,y)};

/* วาดตัวละครแบบวงกลม  a = ตำแหน่งที่กำลังเคลื่อน, live = ท่าทางที่กำลังเล่น */
function drawMarker(k,a,live,e,dm){
 const c=+S.cell,r=c*k.cells*.42,font=Math.max(18,c*.24);
 g.save();g.globalAlpha=k.hidden?.45:1;
 const dx=live==='hurt'?Math.sin(e*55)*8*(1-e):0,dy=live==='jump'?-Math.sin(e/.9*Math.PI)*c*.5:0,x=a.x+dx,y=a.y+dy;
 E(a.x+4,a.y+6,r,r,'#0006');
 C(x,y,r,k.down?'#4a4a50':tokenColor(k));
 g.strokeStyle='#f3e6c4';g.lineWidth=4;g.beginPath();g.arc(x,y,r,0,7);g.stroke();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${r*.95}px "IBM Plex Sans Thai",sans-serif`;g.fillText(initial(k.name),x,y+2);g.textBaseline='alphabetic';
 if(k.down){L(x-r*.7,y-r*.7,x+r*.7,y+r*.7,'#ff6b5e',7);L(x+r*.7,y-r*.7,x-r*.7,y+r*.7,'#ff6b5e',7)}
 if(live){g.strokeStyle=live==='hurt'?'#ff3b30':live==='cast'?'#8ee8ff':'#ffd23d';g.lineWidth=8*(1-e);g.beginPath();g.arc(x,y,r+6+e*c*.4,0,7);g.stroke()}
 if(selected===k.id&&dm){g.strokeStyle='#e8b04b';g.lineWidth=5;g.setLineDash([12,8]);g.beginPath();g.arc(x,y,r+8,0,7);g.stroke();g.setLineDash([])}
 g.restore();
}
/* ชื่อและเลือดวาดทีหลังวงกลมทุกวง จะได้ไม่ถูกบัง */
function drawMarkerLabel(k,a){
 const c=+S.cell,r=c*k.cells*.42,font=Math.max(18,c*.24);
 g.save();g.globalAlpha=k.hidden?.55:1;g.textAlign='center';g.font=`600 ${font}px "IBM Plex Sans Thai",sans-serif`;
 const y=Math.min(a.y+r+font*.7,900-(k.maxHp?24:6));outlined(k.name,a.x,y);drawHp(k,a.x,y+5,c*k.cells*.82);
 g.restore();
 if(k.say&&!k.hidden)bubble(a.x,a.y-r-22,k.say);
}
