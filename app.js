'use strict';
const $=id=>document.getElementById(id);
const SCENES={forest:'ป่าลึก',tavern:'โรงเตี๊ยม',dungeon:'คุกใต้ดิน',castle:'ปราสาทยามค่ำ',shore:'ชายทะเล',volcano:'ถ้ำลาวา'};
const KINDS={knight:'อัศวิน',wizard:'จอมเวท',rogue:'โจร',cleric:'นักบวช',villager:'ชาวบ้าน',goblin:'ก็อบลิน',skeleton:'โครงกระดูก',wolf:'หมาป่า',dragon:'มังกร'};
const ACTS={attack:'โจมตี',hurt:'บาดเจ็บ',jump:'กระโดด',cast:'ร่ายเวท',down:'ล้มลง',up:'ลุกขึ้น'};
const FX={fire:'ระเบิดไฟ',bolt:'ฟ้าผ่า',magic:'แสงเวท',shake:'แผ่นดินไหว'};
const WEATHER={none:'ปกติ',rain:'ฝน',snow:'หิมะ',fog:'หมอก'};
const AMB={none:'เงียบ',forest:'ป่า',rain:'ฝนตก',fire:'กองไฟ',dungeon:'คุกมืด',tavern:'ดนตรีโรงเตี๊ยม',battle:'กลองศึก',sea:'คลื่นทะเล'};
const SFX={sword:'ดาบ',hit:'กระแทก',door:'ประตู',roar:'คำราม',magic:'เวท',thunder:'ฟ้าร้อง',coin:'เหรียญ',bell:'ระฆัง',boom:'ระเบิด'};

const blank=()=>({scene:'forest',weather:'none',amb:'none',curtain:false,caption:'',tokens:[],fx:{n:0,type:''},snd:{n:0,type:''},notes:''});
let S=blank(), role=null, canDM=false, selected=null, seen=null;
const anim=new Map(); let parts=[], shake=0, flash=0;

/* ---------- audio (synthesised, no files) ---------- */
let ac=null,master=null,noiseBuf=null,ambStop=null,ambName='none',vol=.7;
function enableSound(){
 if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();master=ac.createGain();master.gain.value=vol;master.connect(ac.destination);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 ac.resume();ambName=null;setAmb(S.amb);
 $('soundBtn').textContent=$('pSound').textContent='เสียงเปิดแล้ว';
}
function tone(f,dur,{type='sine',gain=.2,to,at=0,out}={}){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(out||master);o.start(t);o.stop(t+dur+.05)}
function noise(dur,{f=1000,to,q=1,type='bandpass',gain=.3,at=0,out}={}){const t=ac.currentTime+at,s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(out||master);s.start(t);s.stop(t+dur+.05)}
function playSfx(k){if(!ac)return;
 if(k==='sword'){noise(.25,{f:5000,to:900,q:3,gain:.5});tone(1800,.35,{type:'triangle',gain:.12,to:1500,at:.08})}
 if(k==='hit'){tone(140,.25,{gain:.6,to:40});noise(.12,{f:700,gain:.4})}
 if(k==='door'){tone(90,1.1,{type:'sawtooth',gain:.12,to:150});tone(60,.3,{gain:.6,to:35,at:1.1})}
 if(k==='roar'){tone(150,1.4,{type:'sawtooth',gain:.25,to:60});noise(1.4,{f:400,to:150,gain:.6})}
 if(k==='magic'){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.7,{gain:.13,at:i*.09}))}
 if(k==='thunder'){noise(.15,{type:'highpass',f:2000,gain:.5});noise(2.6,{type:'lowpass',f:500,to:60,gain:1,at:.08})}
 if(k==='coin'){tone(1568,.12,{type:'square',gain:.08});tone(2093,.45,{type:'square',gain:.08,at:.09})}
 if(k==='bell'){[1,2.76,5.4].forEach((m,i)=>tone(330*m,2.5-i*.6,{gain:.2/(i+1)}))}
 if(k==='boom'){noise(1.2,{type:'lowpass',f:1200,to:50,gain:1});tone(80,.9,{gain:.7,to:25})}
}
function setAmb(k){
 if(!ac||k===ambName)return; ambName=k; if(ambStop){ambStop();ambStop=null} if(!k||k==='none')return;
 const out=ac.createGain();out.connect(master);const srcs=[],timers=[];
 const bed=(type,f,g,q=.7)=>{const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),gg=ac.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;gg.gain.value=g;s.connect(fl).connect(gg).connect(out);s.start();srcs.push(s);return gg};
 const every=(ms,fn)=>timers.push(setInterval(fn,ms));
 const lfo=(g,rate,depth)=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=rate;a.gain.value=depth;o.connect(a).connect(g.gain);o.start();srcs.push(o)};
 if(k==='rain'){bed('highpass',1500,.12);bed('lowpass',400,.15)}
 if(k==='sea'){lfo(bed('lowpass',600,.25),.12,.2)}
 if(k==='forest'){lfo(bed('lowpass',500,.08),.1,.05);every(1400,()=>{if(Math.random()<.6){const f=2200+Math.random()*1800;tone(f,.1,{gain:.05,to:f*1.3,out});tone(f*1.1,.12,{gain:.04,to:f*.8,at:.13,out})}})}
 if(k==='fire'){bed('lowpass',250,.3);every(120,()=>{if(Math.random()<.5)noise(.03,{f:1500+Math.random()*3000,gain:.15,out})})}
 if(k==='dungeon'){[55,82.6].forEach(f=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.12;o.connect(g).connect(out);o.start();srcs.push(o)});every(2300,()=>tone(900+Math.random()*500,.18,{gain:.09,to:400,out}))}
 if(k==='tavern'){bed('lowpass',300,.07);const m=[294,370,440,370,494,440,370,330];let i=0;every(320,()=>{tone(m[i%8],.3,{type:'triangle',gain:.1,out});if(i%4===0)tone(147,.6,{type:'triangle',gain:.1,out});i++})}
 if(k==='battle'){let i=0;every(230,()=>{const p=i++%8;if([0,3,4,6].includes(p)){tone(p?95:120,.22,{gain:.5,to:40,out});noise(.08,{f:300,gain:.2,out})}})}
 ambStop=()=>{timers.forEach(clearInterval);srcs.forEach(s=>s.stop());out.disconnect()};
}

/* ---------- drawing ---------- */
const cv=$('cv'),g=cv.getContext('2d');
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()};
const E=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()};
const L=(a,b,c,d,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
function sky(a,b){const gr=g.createLinearGradient(0,0,0,900);gr.addColorStop(0,a);gr.addColorStop(1,b);R(0,0,1600,900,gr)}
function glow(x,y,r,c){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');R(x-r,y-r,r*2,r*2,gr)}
function flame(x,y,s,t){glow(x,y-20*s,160*s,'rgba(255,150,40,.35)');[['#e2541e',1],['#f59a22',.7],['#ffe27a',.4]].forEach(([c,k],i)=>{const w=Math.sin(t*9+i*2+x)*7*s;P([[x-22*s*k,y],[x+w,y-75*s*k-Math.sin(t*13+i)*8*s],[x+22*s*k,y]],c);E(x,y,22*s*k,9*s*k,c)})}
const BG={
 forest(t){sky('#1c3b46','#6f9a72');C(1250,160,70,'#f3edc4');for(let l=0;l<3;l++){const col=['#315b4b','#214436','#132e26'][l];for(let i=0;i<14;i++){const x=i*125+rnd(i+l*20)*80-40,y=520+l*70,h=260+rnd(i*3+l)*170+l*30,s=Math.sin(t*.8+i+l)*5;R(x-9,y-50,18,70,col);for(let j=0;j<3;j++)P([[x-90+j*16,y-30-j*h/4.5],[x+s*(j+1)/2,y-h*.45-j*h/4.5],[x+90-j*16,y-30-j*h/4.5]],col)}R(0,520+l*70,1600,400,col)}R(0,690,1600,210,'#26392a');E(800,800,620,75,'#4d4a31');for(let i=0;i<25;i++){const x=(rnd(i)*1600+Math.sin(t*.5+i)*40),y=350+rnd(i+9)*380+Math.cos(t*.7+i)*25;g.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));C(x,y,3,'#e9ff8a');g.globalAlpha=1}},
 tavern(t){R(0,0,1600,900,'#4a2f21');for(let x=0;x<1600;x+=130)R(x,0,6,640,'#38231a');R(0,70,1600,34,'#2a1a12');R(0,640,1600,260,'#6b4428');for(let y=680;y<900;y+=55)R(0,y,1600,4,'#523320');R(640,330,320,310,'#6e655f');R(690,420,220,220,'#1b1210');flame(800,630,1.8,t);R(610,310,380,34,'#85796f');[180,1310].forEach(x=>{R(x,200,150,170,'#1c2b4a');R(x+70,200,10,170,'#2a1a12');R(x,280,150,10,'#2a1a12');C(x+40,240,14,'#e8e4c8')});R(60,520,420,30,'#35200f');R(90,550,360,120,'#452a15');for(let i=0;i<6;i++){R(110+i*58,480,30,40,'#b88a3c');R(138+i*58,488,9,20,'#b88a3c')}[440,1160].forEach(x=>{L(x,104,x,190,'#1a100b',5);flame(x,225,.55,t)})},
 dungeon(t){R(0,0,1600,900,'#24232e');for(let r=0;r<11;r++)for(let c=-1;c<13;c++)R(c*140+(r%2)*70+3,r*60+3,134,54,`hsl(248 10% ${17+rnd(r*31+c)*9}%)`);g.fillStyle='#0b0a10';g.beginPath();g.arc(800,360,150,Math.PI,0);g.lineTo(950,650);g.lineTo(650,650);g.fill();for(let x=675;x<940;x+=50)L(x,245,x,648,'#55525c',9);R(0,650,1600,250,'#33303a');for(let i=0;i<9;i++)L(i*200,650,(i*200-800)*1.7+800,900,'#24222b',4);[380,1220].forEach(x=>{R(x-10,330,20,80,'#4a3320');flame(x,335,1,t)});for(let i=0;i<4;i++){const x=200+i*390,y=((t*260+i*200)%820);E(x,y,3,9,'#7fb4d8')}},
 castle(t){sky('#10132e','#5a4470');for(let i=0;i<90;i++){g.globalAlpha=.3+.7*Math.abs(Math.sin(t+i));C(rnd(i)*1600,rnd(i+50)*420,2,'#fff')}g.globalAlpha=1;C(320,170,85,'#e9e6f5');P([[0,650],[350,380],[650,620],[1000,400],[1600,640],[1600,900],[0,900]],'#282447');const col='#14122a';R(930,330,360,300,col);[[880,230],[1060,170],[1250,240]].forEach(([x,y])=>{R(x,y,90,400,col);P([[x-15,y],[x+45,y-110],[x+105,y]],col);L(x+45,y-110,x+45,y-160,col,5);P([[x+45,y-160],[x+95,y-148+Math.sin(t*4+x)*8],[x+45,y-135]],'#b4434a');R(x+35,y+55,20,38,'#f4c25b')});for(let x=940;x<1280;x+=60)R(x,305,32,28,col);R(0,660,1600,240,'#1d2a2b');P([[700,900],[1060,630],[1150,630],[1000,900]],'#4a4350')},
 shore(t){sky('#5fa8cf','#f6d7a7');C(1180,250,80,'#fff1b8');for(let i=0;i<4;i++){const x=(i*470+t*14)%1900-150,y=110+rnd(i)*130;E(x,y,110,30,'#ffffffcc');E(x+50,y-18,60,30,'#ffffffcc')}P([[0,470],[140,360],[330,470]],'#54727a');for(let l=0;l<4;l++){g.fillStyle=['#2f7596','#39859f','#4797a8','#62adb4'][l];g.beginPath();g.moveTo(0,900);for(let x=0;x<=1600;x+=40)g.lineTo(x,470+l*48+Math.sin(x/120+t*(1+l*.25)+l)*(7+l*3));g.lineTo(1600,900);g.fill()}P([[0,690],[500,650],[1100,685],[1600,640],[1600,900],[0,900]],'#d9b77c');L(1420,720,1470,430,'#6d4a2c',24);for(let i=0;i<6;i++){const a=-2.9+i*.55+Math.sin(t+i)*.05;L(1470,430,1470+Math.cos(a)*150,430+Math.sin(a)*90+30,'#2f6b42',18)}},
 volcano(t){sky('#1a0b0d','#59201a');for(let i=0;i<14;i++){const x=i*125;P([[x,0],[x+65,110+rnd(i)*190],[x+130,0]],'#120809')}P([[0,620],[200,300],[430,620]],'#2a1112');P([[1100,620],[1380,260],[1600,620]],'#2a1112');R(0,600,1600,300,'#2d1a18');for(const y of [620,850]){g.fillStyle='#e4561d';g.beginPath();g.moveTo(0,y+50);for(let x=0;x<=1600;x+=40)g.lineTo(x,y+Math.sin(x/90+t*1.5)*9);g.lineTo(1600,y+50);g.fill();for(let i=0;i<14;i++)E((i*131+t*30)%1600,y+22,22,6,'#ffc53d')}glow(800,900,700,'rgba(255,110,30,.3)');for(let i=0;i<45;i++)C(rnd(i)*1600+Math.sin(t+i)*30,900-((t*(30+rnd(i+5)*60)+rnd(i+2)*900)%900),2.5,'#ffb04a')}
};
function actor(k,t,walk,a){ /* feet at 0,0, facing right */
 const sw=walk?Math.sin(t*11)*20:0, br=Math.sin(t*2.5)*2, atk=a==='attack', cast=a==='cast';
 if(k==='wolf'){[-45,-20,30,52].forEach((x,i)=>L(x,-50,x+(i%2?sw:-sw)*.7,0,'#56585f',13));E(0,-62+br,70,32,'#73767e');P([[-60,-70],[-115,-105+Math.sin(t*5)*10],[-62,-52]],'#73767e');C(66,-90,28,'#80838b');P([[50,-110],[56,-142],[70,-115]],'#56585f');P([[80,-100],[125,-82],[80,-68]],'#80838b');C(76,-96,4,'#ffd23d');return}
 if(k==='dragon'){const w=Math.sin(t*3)*30;P([[-20,-140],[-190,-300+w],[-150,-180],[-105,-200],[-90,-130]],'#7c2a2a');L(-60,-60,-160,-20+br,'#a93c34',34);L(-35,-60,-45+sw,0,'#8c302c',30);L(35,-60,45-sw,0,'#8c302c',30);E(0,-105+br,95,70,'#b8443a');E(20,-90,55,45,'#e0a65a');L(55,-130,105,-220+br,'#b8443a',44);E(128,-232+br,50,30,'#b8443a');P([[105,-250],[75,-300],[125,-258]],'#e8d7b0');C(140,-240+br,6,'#ffe14a');if(atk)for(let i=0;i<14;i++)C(180+i*17,-220+Math.sin(t*20+i)*i*3,8+i*2,i%2?'#ff8a20':'#ffd23d');return}
 const c={knight:['#8b97ab','#d8dde8'],wizard:['#4a3f8f','#6c5cc4'],rogue:['#35433a','#566b5c'],cleric:['#d8d0b8','#c9a23f'],villager:['#93603a','#b9824f'],goblin:['#6a4b30','#7fae45'],skeleton:['#d9d4c3','#e8e4d5']}[k]||['#777','#999'];
 const skin=k==='goblin'?'#7fae45':k==='skeleton'?'#e8e4d5':'#e8b98f', small=k==='goblin'?.78:1;g.scale(small,small);
 L(-14,-55,-18-sw,-4,k==='skeleton'?c[0]:'#3b3038',k==='skeleton'?8:17);L(14,-55,18+sw,-4,k==='skeleton'?c[0]:'#3b3038',k==='skeleton'?8:17);
 if(k==='wizard'||k==='cleric')P([[-28,-120],[28,-120],[46,-25],[-46,-25]],c[0]);
 else if(k==='skeleton'){L(0,-55,0,-118,c[0],9);[0,1,2].forEach(i=>L(-22,-110+i*15,22,-110+i*15,c[0],7))}
 else{R(-27,-118+br,54,68,c[0]);R(-27,-70+br,54,9,'#3a2a1c')}
 const hx=atk?66:cast?40:34,hy=atk?-112:cast?-165:-68;
 L(-22,-106,-38,-66+br,skin,11);L(22,-106,hx,hy,skin,11);
 C(0,-145+br,27,skin);
 if(k==='goblin'){P([[-22,-155],[-62,-168],[-22,-135]],skin);P([[22,-155],[62,-168],[22,-135]],skin)}
 C(9,-148+br,k==='skeleton'?7:4,k==='goblin'?'#c22':'#1c141c');if(k==='skeleton'){C(-10,-148+br,7,'#1c141c');R(-10,-131+br,22,3,'#1c141c')}
 if(k==='knight'){g.fillStyle=c[1];g.beginPath();g.arc(0,-150+br,31,Math.PI,0);g.fill();R(-31,-152+br,10,26,c[1]);L(0,-181,-18,-200,'#c8403c',10);E(-38,-78,20,30,'#a83c3c')}
 if(k==='wizard'){P([[-46,-162+br],[-4,-235+br],[46,-162+br]],c[1]);P([[-20,-132],[22,-132],[3,-88]],'#e9e6ee')}
 if(k==='rogue'){g.fillStyle=c[1];g.beginPath();g.arc(-3,-148+br,32,2.3,5.9);g.fill()}
 if(k==='cleric'){R(-5,-112,10,42,c[1]);R(-17,-100,34,9,c[1]);E(0,-188+br,24,7,'#f2d46b')}
 if(k==='wizard'||k==='cleric'){L(hx,hy-55,hx-6,hy+55,'#7a5330',8);C(hx,hy-62,12,k==='wizard'?'#6fe3ff':'#ffe58a');if(cast)glow(hx,hy-62,110,'rgba(150,230,255,.8)')}
 else if(k!=='villager'){const dx=atk?70:14,dy=atk?8:-62;L(hx,hy,hx+dx,hy+dy,'#dfe6ee',k==='rogue'?5:8);L(hx-7,hy+5,hx+9,hy-3,'#8a6a2a',7)}
}
function wrap(text,max){const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(text)].map(s=>s.segment):[...text];const out=[''];for(const w of seg){if(out[out.length-1]&&g.measureText(out[out.length-1]+w).width>max)out.push('');out[out.length-1]+=w}return out}
function bubble(x,y,text){g.font='28px "IBM Plex Sans Thai",sans-serif';const l=wrap(text,340),w=Math.max(...l.map(s=>g.measureText(s).width))+36,h=l.length*38+20;x=Math.max(w/2+8,Math.min(1592-w/2,x));y=Math.max(h+8,y);R(x-w/2,y-h,w,h,'#fbf7ea');P([[x-10,y],[x+10,y],[x,y+16]],'#fbf7ea');g.fillStyle='#221c14';g.textAlign='center';l.forEach((s,i)=>g.fillText(s,x,y-h+38+i*38))}

function burst(type){
 if(type==='shake'){shake=1.4;if(ac)noise(1.6,{type:'lowpass',f:200,gain:1})}
 if(type==='bolt'){flash=1;shake=.4;parts.push({bolt:1,x:300+Math.random()*1000,life:.35});playSfx('thunder')}
 if(type==='fire'){shake=.6;playSfx('boom');for(let i=0;i<130;i++){const a=Math.random()*7,v=100+Math.random()*500;parts.push({x:800,y:520,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,r:6+Math.random()*16,c:['#ff6a1f','#ffb52e','#ffe889'][i%3],life:.5+Math.random()*.8})}}
 if(type==='magic'){playSfx('magic');for(let i=0;i<110;i++)parts.push({x:Math.random()*1600,y:500+Math.random()*400,vx:0,vy:-80-Math.random()*200,r:3+Math.random()*6,c:['#8ee8ff','#c9a8ff','#fff'][i%3],life:1+Math.random()*1.4})}
}
let last=performance.now();
function frame(now){
 const t=now/1000,dt=Math.min(.05,(now-last)/1000);last=now;
 const dm=role==='dm';
 g.setTransform(1,0,0,1,0,0);R(0,0,1600,900,'#07060a');
 if(role&&(dm||!S.curtain)){
  g.save();if(shake>0){g.translate((Math.random()-.5)*shake*30,(Math.random()-.5)*shake*30);shake-=dt}
  (BG[S.scene]||BG.forest)(t);
  const vis=S.tokens.filter(k=>dm||!k.hidden);
  for(const id of [...anim.keys()])if(!S.tokens.some(k=>k.id===id))anim.delete(id);
  for(const k of vis){let a=anim.get(k.id);if(!a){a={x:k.x,y:k.y,actN:k.actN,t0:-9};anim.set(k.id,a)}
   const dx=k.x-a.x,dy=k.y-a.y,d=Math.hypot(dx,dy),step=Math.min(d,420*dt);a.walk=d>2;if(d>0){a.x+=dx/d*step;a.y+=dy/d*step}
   if(k.actN!==a.actN){a.actN=k.actN;a.t0=t}}
  for(const k of [...vis].sort((p,q)=>anim.get(p.id).y-anim.get(q.id).y)){
   const a=anim.get(k.id),e=t-a.t0,live=e<.9?k.act:null,s=k.size*(.75+(a.y-600)/900);
   const dir=a.walk&&Math.abs(k.x-a.x)>3?Math.sign(k.x-a.x):k.face;
   g.save();g.globalAlpha=k.hidden?.4:1;g.translate(a.x,a.y);
   E(0,0,55*s,13*s,'rgba(0,0,0,.35)');
   if(selected===k.id&&dm){g.strokeStyle='#e8b04b';g.lineWidth=5;g.beginPath();g.ellipse(0,0,72*s,20*s,0,0,7);g.stroke()}
   if(live==='jump')g.translate(0,-Math.sin(e/.9*Math.PI)*110);
   if(live==='attack')g.translate(dir*Math.sin(Math.min(1,e*2)*Math.PI)*70,0);
   if(live==='hurt'){g.translate(Math.sin(e*55)*12*(1-e),0);glow(0,-90*s,110*s,`rgba(255,30,30,${.8*(1-e)})`)}
   if(k.down){g.rotate(-dir*Math.PI/2);g.translate(0,20)}
   g.scale(dir*s,s);actor(k.kind,k.down?0:t+rnd(k.x),a.walk&&!k.down,live);g.restore();
   const top=a.y-(k.down?70:k.kind==='dragon'?320:k.kind==='wolf'?160:250)*s;
   g.font='600 24px "IBM Plex Sans Thai",sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#000b';g.globalAlpha=k.hidden?.5:1;g.strokeText(k.name,a.x,a.y+38);g.fillStyle='#fff';g.fillText(k.name,a.x,a.y+38);g.globalAlpha=1;
   if(k.say&&!k.hidden)bubble(a.x,top,k.say);
  }
  if(S.weather==='rain')for(let i=0;i<260;i++){const x=(rnd(i)*1800-t*180)%1800,y=(rnd(i+7)*900+t*1100)%900;L((x+1800)%1800,y,(x+1800)%1800-7,y+28,'#bcd8ff88',2)}
  if(S.weather==='snow')for(let i=0;i<220;i++)C((rnd(i)*1600+Math.sin(t+i)*35+1600)%1600,(rnd(i+7)*900+t*(40+rnd(i)*60))%900,2+rnd(i+3)*3,'#fffc');
  if(S.weather==='fog')for(let i=0;i<14;i++)glow((rnd(i)*2000+t*(12+i*2))%2200-300,420+rnd(i+4)*420,330,'rgba(215,220,230,.38)');
  parts=parts.filter(p=>(p.life-=dt)>0);
  for(const p of parts){if(p.bolt){let x=p.x,y=0;for(let i=1;i<=9;i++){const nx=p.x+(rnd(i+Math.floor(t*25))-.5)*180,ny=i*80;L(x,y,nx,ny,'#f4f7ff',8);x=nx;y=ny}}else{p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,p.life*2);C(p.x,p.y,p.r,p.c);g.globalAlpha=1}}
  if(flash>0){R(0,0,1600,900,`rgba(235,240,255,${flash*.8})`);flash-=dt*3}
  if(S.caption){g.font='500 36px "Pridi","IBM Plex Sans Thai",serif';const l=wrap(S.caption,1350),h=l.length*52+30;R(0,900-h,1600,h,'rgba(10,8,14,.82)');g.fillStyle='#f3e6c4';g.textAlign='center';l.forEach((s,i)=>g.fillText(s,800,900-h+55+i*52))}
  g.restore();
  if(dm&&S.curtain){R(0,0,1600,70,'rgba(120,30,30,.85)');g.fillStyle='#fff';g.font='600 30px "IBM Plex Sans Thai",sans-serif';g.textAlign='center';g.fillText('ม่านปิดอยู่ ผู้เล่นยังมองไม่เห็นฉากนี้',800,46)}
 }else{g.textAlign='center';g.fillStyle='#8d86a6';g.font='500 46px "Pridi",serif';g.fillText(role?'รอผู้คุมเปิดม่าน…':'กำลังโหลด…',800,460)}
 requestAnimationFrame(frame);
}

/* ---------- sync (PeerJS: ผู้คุมเป็นเจ้าของห้อง ผู้เล่นเชื่อมเข้ามา) ---------- */
const PREFIX='dndstage-';
let conns=[];
const status=s=>$('status').textContent=s;
/* ข้อมูลที่ส่งให้ผู้เล่น: ไม่มีตัวที่ซ่อนอยู่และไม่มีบันทึกลับ */
const publicState=()=>{const base={curtain:S.curtain,amb:S.curtain?'none':S.amb,fx:S.fx,snd:S.snd};
 return S.curtain?{...base,tokens:[],caption:''}:{...base,scene:S.scene,weather:S.weather,caption:S.caption,tokens:S.tokens.filter(k=>!k.hidden)}};
function flush(){
 try{localStorage.setItem('dnd-stage',JSON.stringify(S))}catch(e){}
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
function commit(){renderDesk();setAmb(S.amb);flush()}
function receive(d){ /* player side */
 const next={...blank(),...d};
 if(seen){if(next.fx.n!==seen.fx&&!next.curtain)burst(next.fx.type);if(next.snd.n!==seen.snd&&!next.curtain)playSfx(next.snd.type)}
 seen={fx:next.fx.n,snd:next.snd.n};S=next;setAmb(S.amb);
}

/* ---------- DM desk ---------- */
const btn=(parent,label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.appendChild(b);return b};
const picks=[];
function choices(id,map,key){for(const [v,n] of Object.entries(map)){const b=btn($(id),n,()=>{S[key]=v;commit()});picks.push([b,key,v])}}
const tok=()=>S.tokens.find(k=>k.id===selected);
const change=fn=>{const k=tok();if(k){fn(k);commit()}};
choices('scenes',SCENES,'scene');choices('weather',WEATHER,'weather');choices('amb',AMB,'amb');
for(const [v,n] of Object.entries(FX))btn($('fx'),n,()=>{S.fx={n:Date.now(),type:v};burst(v);commit()});
for(const [v,n] of Object.entries(SFX))btn($('sfx'),n,()=>{if(!ac)enableSound();S.snd={n:Date.now(),type:v};playSfx(v);commit()});
for(const [v,n] of Object.entries(ACTS))btn($('acts'),n,()=>change(k=>{if(v==='down')k.down=true;else if(v==='up')k.down=false;else{k.act=v;k.actN=Date.now()}}));
for(const [v,n] of Object.entries(KINDS))$('newKind').add(new Option(n,v));
function add(hidden){if(S.tokens.length>=30){status('ตัวละครเต็ม (30 ตัว)');return}
 const kind=$('newKind').value,n=S.tokens.length,id='t'+Date.now().toString(36);
 S.tokens.push({id,kind,name:$('newName').value.trim()||KINDS[kind],x:300+(n*190)%1100,y:700+(n%3)*50,face:1,size:1,hidden,down:false,act:'',actN:0,say:''});
 selected=id;$('newName').value='';commit()}
$('addShow').onclick=()=>add(false);$('addHide').onclick=()=>add(true);
$('flip').onclick=()=>change(k=>k.face*=-1);
$('bigger').onclick=()=>change(k=>k.size=Math.min(2,k.size*1.15));
$('smaller').onclick=()=>change(k=>k.size=Math.max(.5,k.size/1.15));
$('del').onclick=()=>{S.tokens=S.tokens.filter(k=>k.id!==selected);selected=null;commit()};
$('sayBtn').onclick=()=>change(k=>{k.say=$('say').value.trim()});
$('curtain').onclick=()=>{S.curtain=!S.curtain;commit()};
$('capShow').onclick=()=>{S.caption=$('caption').value.trim();commit()};
$('capHide').onclick=()=>{S.caption='';commit()};
$('notes').onchange=()=>{S.notes=$('notes').value.slice(0,4000);commit()};
const TABS={scene:'ฉาก',actors:'ตัวละคร',fx:'เอฟเฟกต์',sound:'เสียง'};
for(const [v,n] of Object.entries(TABS)){const b=btn($('tabs'),n,()=>{document.querySelectorAll('[data-tab]').forEach(s=>s.hidden=s.dataset.tab!==v);[...$('tabs').children].forEach(x=>x.classList.toggle('on',x===b))});if(v==='scene')b.classList.add('on')}
function renderDesk(){
 picks.forEach(([b,key,v])=>b.classList.toggle('on',S[key]===v));
 $('curtain').textContent=S.curtain?'เปิดม่านให้ผู้เล่นดู':'ปิดม่าน';$('curtain').classList.toggle('on',S.curtain);
 const list=$('list');list.textContent='';
 if(!S.tokens.length)list.textContent='ยังไม่มีตัวละคร เพิ่มได้จากด้านบน';
 for(const k of S.tokens){const row=document.createElement('div');row.className='tok';
  const b=btn(row,k.name+' · '+(KINDS[k.kind]||''),()=>{selected=k.id;renderDesk()});b.classList.toggle('on',k.id===selected);
  btn(row,k.hidden?'เผยตัว':'ซ่อน',()=>{k.hidden=!k.hidden;commit()});list.appendChild(row)}
 const k=tok();$('sel').hidden=!k;if(k)$('selName').textContent='สั่ง: '+k.name;
}
/* pointer control */
let drag=null;
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*1600,y:(e.clientY-r.top)/r.height*900}};
const clamp=p=>({x:Math.max(40,Math.min(1560,p.x)),y:Math.max(560,Math.min(850,p.y))});
cv.onpointerdown=e=>{if(role!=='dm')return;const p=pos(e);
 const hit=[...S.tokens].sort((a,b)=>b.y-a.y).find(k=>Math.abs(p.x-k.x)<70*k.size&&p.y<k.y+30&&p.y>k.y-180*k.size);
 if(hit){selected=hit.id;drag={id:hit.id,sx:p.x,sy:p.y,dx:p.x-hit.x,dy:p.y-hit.y,moved:false};cv.setPointerCapture(e.pointerId);renderDesk()}
 else if(tok())change(k=>Object.assign(k,clamp(p),{face:p.x<k.x?-1:1}))};
cv.onpointermove=e=>{if(!drag)return;const p=pos(e);if(!drag.moved&&Math.hypot(p.x-drag.sx,p.y-drag.sy)<14)return;drag.moved=true;const k=tok();if(k){Object.assign(k,clamp({x:p.x-drag.dx,y:p.y-drag.dy}));const a=anim.get(k.id);if(a){a.x=k.x;a.y=k.y}}};
cv.onpointerup=cv.onpointercancel=()=>{if(drag&&drag.moved)commit();drag=null};

/* ---------- roles ---------- */
let unsub=null,idle;
function wake(){$('float').classList.remove('idle');clearTimeout(idle);idle=setTimeout(()=>$('float').classList.add('idle'),3500)}
addEventListener('pointermove',wake);addEventListener('pointerdown',wake);
$('soundBtn').onclick=$('pSound').onclick=enableSound;
$('vol').oninput=()=>{vol=+$('vol').value;if(master)master.gain.value=vol};
$('pFull').onclick=()=>{const d=document.documentElement;(document.fullscreenElement?document.exitFullscreen():d.requestFullscreen?d.requestFullscreen():Promise.reject()).catch(()=>{})};
const roomFromHash=()=>(location.hash.match(/^#join-([a-z0-9]+)$/)||[])[1];
function start(){
 if(typeof Peer==='undefined'){status('โหลดระบบเชื่อมต่อไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วรีเฟรช')}
 const join=roomFromHash();
 if(join){
  role='player';document.body.classList.add('player');wake();
  if(typeof Peer!=='undefined')joinRoom(join);
  return;
 }
 let code=null;
 try{code=localStorage.getItem('dnd-room')}catch(e){}
 if(!code){code=Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>'abcdefghjkmnpqrstuvwxyz23456789'[n%31]).join('');try{localStorage.setItem('dnd-room',code)}catch(e){}}
 try{const s=JSON.parse(localStorage.getItem('dnd-stage'));if(s)S={...blank(),...s}}catch(e){}
 const link=location.href.split('#')[0]+'#join-'+code;
 $('copyBtn').onclick=()=>navigator.clipboard.writeText(link).then(()=>status('คัดลอกลิงก์แล้ว'),()=>prompt('ลิงก์ผู้เล่น',link));
 $('playerBtn').onclick=()=>window.open(link,'_blank');
 role='dm';$('desk').hidden=false;$('caption').value=S.caption;$('notes').value=S.notes;renderDesk();
 if(typeof Peer!=='undefined')hostRoom(code);
}
addEventListener('hashchange',()=>location.reload());
requestAnimationFrame(frame);start();
