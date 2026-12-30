/* วาดเวทีทุกเฟรม: ฉาก > ตัวละคร > สภาพอากาศ > เอฟเฟกต์ > ข้อความ */
const anim=new Map(); let parts=[], shake=0, flash=0, last=performance.now();

function burst(type){
 if(type==='shake'){shake=1.4;if(ac)noise(1.6,{type:'lowpass',f:200,gain:1})}
 if(type==='bolt'){flash=1;shake=.4;parts.push({bolt:1,x:300+Math.random()*1000,life:.35});playSfx('thunder')}
 if(type==='fire'){shake=.6;playSfx('boom');for(let i=0;i<130;i++){const a=Math.random()*7,v=100+Math.random()*500;parts.push({x:800,y:520,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,r:6+Math.random()*16,c:['#ff6a1f','#ffb52e','#ffe889'][i%3],life:.5+Math.random()*.8})}}
 if(type==='magic'){playSfx('magic');for(let i=0;i<110;i++)parts.push({x:Math.random()*1600,y:500+Math.random()*400,vx:0,vy:-80-Math.random()*200,r:3+Math.random()*6,c:['#8ee8ff','#c9a8ff','#fff'][i%3],life:1+Math.random()*1.4})}
}

function frame(now){
 const t=now/1000,dt=Math.min(.05,(now-last)/1000);last=now;
 const dm=role==='dm';
 g.setTransform(1,0,0,1,0,0);R(0,0,1600,900,'#07060a');
 const G=ready(gameId)?GAMES[gameId]:null;
 if(G&&(dm||!S.curtain)){
  g.save();if(shake>0){g.translate((Math.random()-.5)*shake*30,(Math.random()-.5)*shake*30);shake-=dt}
  const grid=gridOn();
  const atlas=atlasOn();
  if(atlas)paintWorld(G,t,dm);else if(grid)paintMap(G,t);else paintScene(G.id,G.scenes[S.scene],t);
  const vis=atlas?[]:S.tokens.filter(k=>here(k)&&(dm||!k.hidden));
  for(const id of [...anim.keys()])if(!vis.some(k=>k.id===id))anim.delete(id); /* ย้ายฉากแล้วกลับมา: ไม่เดินจากจุดเก่า */
  for(const k of vis){const tx=grid?k.gx:k.x,ty=grid?k.gy:k.y;let a=anim.get(k.id);if(!a||a.grid!==grid){a={x:tx,y:ty,grid,actN:k.actN,t0:-9};anim.set(k.id,a)}
   const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),step=Math.min(d,420*dt);a.walk=d>2;if(d>0){a.x+=dx/d*step;a.y+=dy/d*step}
   if(k.actN!==a.actN){a.actN=k.actN;a.t0=t}}
  if(grid){
   const pose=k=>{const a=anim.get(k.id),e=t-a.t0;return [a,e<.9?k.act:null,e]};
   for(const k of vis)drawMarker(k,...pose(k),dm);
   for(const k of vis)drawMarkerLabel(k,anim.get(k.id));
   if(dm&&!atlas)drawMeasure();
  }else for(const k of [...vis].sort((p,q)=>anim.get(p.id).y-anim.get(q.id).y)){
   const c=G.characters[k.kind],a=anim.get(k.id),e=t-a.t0,live=e<.9?k.act:null,s=k.size*(.75+(a.y-600)/900);
   const dir=a.walk&&Math.abs(k.x-a.x)>3?Math.sign(k.x-a.x):k.face;
   g.save();g.globalAlpha=k.hidden?.4:1;g.translate(a.x,a.y);
   E(0,0,55*s,13*s,'rgba(0,0,0,.35)');
   if(selected===k.id&&dm){g.strokeStyle='#e8b04b';g.lineWidth=5;g.beginPath();g.ellipse(0,0,72*s,20*s,0,0,7);g.stroke()}
   if(live==='jump')g.translate(0,-Math.sin(e/.9*Math.PI)*110);
   if(live==='attack')g.translate(dir*Math.sin(Math.min(1,e*2)*Math.PI)*70,0);
   if(live==='hurt'){g.translate(Math.sin(e*55)*12*(1-e),0);glow(0,-90*s,110*s,`rgba(255,30,30,${.8*(1-e)})`)}
   if(k.down){g.rotate(-dir*Math.PI/2);g.translate(0,20)}
   g.scale(dir*s,s);paintCharacter(G.id,c,k.down?0:t+rnd(k.x),a.walk&&!k.down,live,k);g.restore();
   const top=a.y-(k.down?70:heightOf(c)+30)*s;
   g.font='600 24px "IBM Plex Sans Thai",sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#000b';g.globalAlpha=k.hidden?.5:1;g.strokeText(k.name,a.x,a.y+38);g.fillStyle='#fff';g.fillText(k.name,a.x,a.y+38);drawHp(k,a.x,a.y+46);g.globalAlpha=1;
   if(k.say&&!k.hidden)bubble(a.x,top,k.say);
  }
  if(!atlas&&S.weather==='rain')for(let i=0;i<260;i++){const x=(rnd(i)*1800-t*180)%1800,y=(rnd(i+7)*900+t*1100)%900;L((x+1800)%1800,y,(x+1800)%1800-7,y+28,'#bcd8ff88',2)}
  if(!atlas&&S.weather==='snow')for(let i=0;i<220;i++)C((rnd(i)*1600+Math.sin(t+i)*35+1600)%1600,(rnd(i+7)*900+t*(40+rnd(i)*60))%900,2+rnd(i+3)*3,'#fffc');
  if(!atlas&&S.weather==='fog')for(let i=0;i<14;i++)glow((rnd(i)*2000+t*(12+i*2))%2200-300,420+rnd(i+4)*420,330,'rgba(215,220,230,.38)');
  parts=parts.filter(p=>(p.life-=dt)>0);
  for(const p of parts){if(p.bolt){let x=p.x,y=0;for(let i=1;i<=9;i++){const nx=p.x+(rnd(i+Math.floor(t*25))-.5)*180,ny=i*80;L(x,y,nx,ny,'#f4f7ff',8);x=nx;y=ny}}else{p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,p.life*2);C(p.x,p.y,p.r,p.c);g.globalAlpha=1}}
  if(flash>0){R(0,0,1600,900,`rgba(235,240,255,${flash*.8})`);flash-=dt*3}
  if(S.caption&&!atlas){g.font='500 36px "Pridi","IBM Plex Sans Thai",serif';const l=wrap(S.caption,1350),h=l.length*52+30;R(0,900-h,1600,h,'rgba(10,8,14,.82)');g.fillStyle='#f3e6c4';g.textAlign='center';l.forEach((s,i)=>g.fillText(s,800,900-h+55+i*52))}
  g.restore();
  if(dm&&S.curtain){R(0,0,1600,70,'rgba(120,30,30,.85)');g.fillStyle='#fff';g.font='600 30px "IBM Plex Sans Thai",sans-serif';g.textAlign='center';g.fillText('ม่านปิดอยู่ ผู้เล่นยังมองไม่เห็นฉากนี้',800,46)}
 }else{g.textAlign='center';g.fillStyle='#8d86a6';g.font='500 46px "Pridi",serif';g.fillText(!role?'กำลังโหลด…':!gameId?'รอผู้คุมเลือกเกม…':'รอผู้คุมเปิดม่าน…',800,460)}
 if(G&&(dm||!S.curtain))drawDice(t);
 requestAnimationFrame(frame);
}
