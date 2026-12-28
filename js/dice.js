/* ลูกเต๋า: สุ่มผล แอนิเมชันบนเวที และเสียงทอย (ใช้ร่วมกันทุกเกม) */
const DICE_TYPES=[4,6,8,10,12,20];   /* เพิ่มชนิดลูกเต๋าได้ที่นี่ */
const MAX_DICE=5;
const ROLL_TIME=1.8, SHOW_TIME=8;    /* วินาที: หมุน / แสดงผลค้าง */
let diceShow=null;

function randomRoll(sides){ /* 1..sides โอกาสเท่ากันทุกหน้า */
 const a=new Uint32Array(1),limit=4294967296-4294967296%sides;
 do crypto.getRandomValues(a);while(a[0]>=limit);
 return a[0]%sides+1;
}
/* ผลรวม = ลูกเต๋าทุกลูก + ตัวบวกลบ (บวกครั้งเดียว) */
const diceTotal=(rolls,bonus)=>rolls.reduce((s,r)=>s+r.v,0)+(bonus||0);
function showDice({rolls,secret,bonus=0,label=''}){
 diceShow={rolls,secret,bonus,label,start:performance.now()/1000};
 if(ac){for(let i=0;i<14;i++)noise(.05,{f:1200+Math.random()*2500,gain:.35,at:i*ROLL_TIME/17+Math.random()*.05});tone(180,.2,{gain:.4,to:70,at:ROLL_TIME*.9})}
}
function clearDice(){diceShow=null}

/* รูปร่างของลูกเต๋าแต่ละชนิด (รัศมี 1) */
function diceShape(sides){
 const ring=(n,rot)=>Array.from({length:n},(_,i)=>{const a=rot+i*2*Math.PI/n;return[Math.cos(a),Math.sin(a)]});
 if(sides===4)return ring(3,-Math.PI/2).map(([x,y])=>[x*1.2,y*1.2+.15]);
 if(sides===6)return ring(4,Math.PI/4);
 if(sides===8)return ring(4,-Math.PI/2).map(([x,y])=>[x*.95,y*1.15]);
 if(sides===10)return[[0,-1.15],[1.05,-.1],[0,1],[-1.05,-.1]];
 if(sides===12)return ring(5,-Math.PI/2).map(([x,y])=>[x*1.08,y*1.08]);
 return ring(6,-Math.PI/2).map(([x,y])=>[x*1.1,y*1.1]);
}
const DICE_COLORS={4:'#3f8f6b',6:'#b8443a',8:'#3f6fb8',10:'#8a52b0',12:'#c07a2a',20:'#4a3f8f'};

function drawDie(x,y,size,sides,value,angle,done){
 g.save();g.translate(x,y);g.rotate(angle);
 const pts=diceShape(sides).map(([a,b])=>[a*size,b*size]);
 P(pts,DICE_COLORS[sides]||'#555');
 const top=done&&sides===20&&value===20,fail=done&&sides===20&&value===1;
 g.strokeStyle=top?'#ffd23d':fail?'#ff4a3d':'#f3e6c4';g.lineWidth=top||fail?10:5;g.lineJoin='round';
 g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();
 if(sides===20||sides===12){g.strokeStyle='#ffffff44';g.lineWidth=3;pts.forEach(p=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]*.6,p[1]*.6);g.stroke()})}
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`700 ${size*.75}px "IBM Plex Sans Thai",sans-serif`;g.fillText(value,0,sides===4?size*.22:4);
 g.restore();
}
function drawDice(t){
 if(!diceShow)return;
 const e=t-diceShow.start,{rolls,secret,bonus,label}=diceShow;
 if(e>ROLL_TIME+SHOW_TIME){diceShow=null;return}
 const done=e>=ROLL_TIME,p=Math.min(1,e/ROLL_TIME),ease=1-Math.pow(1-p,3),gap=230;
 g.save();g.globalAlpha=Math.min(1,(ROLL_TIME+SHOW_TIME-e)*2);
 const wide=Math.max(rolls.length*gap+80,520);
 R(800-wide/2,120,wide,done?480:370,'rgba(10,8,14,.72)');
 rolls.forEach((r,i)=>{
  const tx=800+(i-(rolls.length-1)/2)*gap,left=1-ease;
  const x=tx+left*(i%2?-1:1)*420, y=340-Math.abs(Math.sin(p*Math.PI*3.5+i))*170*left;
  const value=done?r.v:1+Math.floor(rnd(Math.floor(e*14*(1.2-p))+i*31)*r.d);
  drawDie(x,y,82,r.d,value,left*(i%2?-1:1)*(11+i),done);
  g.fillStyle='#f3e6c4';g.textAlign='center';g.font='600 28px "IBM Plex Sans Thai",sans-serif';g.fillText('d'+r.d,tx,462);
 });
 g.textAlign='center';g.fillStyle='#ffd87a';g.font='600 62px "Pridi",serif';
 const sum=diceTotal(rolls,0);
 if(done)g.fillText(bonus?sum+' '+signed(bonus).replace(/^(.)/,'$1 ')+' = '+(sum+bonus):(rolls.length>1?'รวม ':'ได้ ')+sum,800,550);
 if(label){g.fillStyle='#f3e6c4';g.font='600 30px "IBM Plex Sans Thai",sans-serif';g.fillText(label,800,secret?150:165)}
 if(secret){g.fillStyle='#ffb4a8';g.font='600 26px "IBM Plex Sans Thai",sans-serif';g.fillText('ทอยลับ ผู้เล่นไม่เห็น',800,225)}
 g.restore();
}
