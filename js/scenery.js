/* วาดฉากและตัวละครจากข้อมูลของเกม (รองรับทั้งไฟล์รูป และภาพจากโค้ด) */
/* ฉากวิดีโอ: เล่นวนแบบไม่มีเสียง  ระหว่างโหลดหรือเล่นไม่ได้จะใช้ image แทน */
const VIDEOS={};
function video(id,path){
 const url='games/'+encodeURIComponent(id)+'/'+path;
 let v=VIDEOS[url];
 if(!v){v=VIDEOS[url]=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.src=url}
 v.lastUsed=performance.now();
 if(v.paused&&!v.error)v.play().catch(()=>{});
 return v;
}
/* หยุดวิดีโอของฉากที่ไม่ได้แสดงแล้ว */
setInterval(()=>{for(const v of Object.values(VIDEOS))if(!v.paused&&performance.now()-v.lastUsed>1500)v.pause()},1000);

function paintCover(source,w0,h0){ /* ขยายให้เต็มจอ 1600x900 โดยไม่เสียสัดส่วน */
 const k=Math.max(1600/w0,900/h0),w=w0*k,h=h0*k;
 g.drawImage(source,(1600-w)/2,(900-h)/2,w,h);
}
function paintScene(id,sc,t){
 if(sc&&sc.video){
  const v=video(id,sc.video);
  if(v.readyState>=2){paintCover(v,v.videoWidth,v.videoHeight);return}
  if(!sc.image){R(0,0,1600,900,'#24232e');if(v.error)missingLabel(800,450,'เล่นวิดีโอไม่ได้ '+sc.video);return}
 }
 if(sc&&sc.image){
  const im=image(id,sc.image);
  if(loaded(im)){paintCover(im,im.naturalWidth,im.naturalHeight);return}
  R(0,0,1600,900,'#24232e');
  if(im.failed)missingLabel(800,450,'ไม่พบรูป '+sc.image);
  return;
 }
 const draw=sc&&ART_SCENES[sc.art];
 if(draw)draw(t);else{R(0,0,1600,900,'#24232e');missingLabel(800,450,'ไม่พบฉากนี้')}
}
function missingLabel(x,y,text){g.font='500 26px "IBM Plex Sans Thai",sans-serif';g.textAlign='center';g.fillStyle='#ffb4a8';g.fillText(text,x,y)}

const heightOf=c=>(c&&c.height)||220;

/* ตัวละครที่เลือกรูปร่างได้ (c.variants): รูปชื่อ <variants>_<สีผิว 0-3>_<รูปร่าง 0-2>.webp */
const SKIN_TONES=['#f2cdb2','#dca87e','#b07850','#6e4630'],BUILDS=['ผอม','สมส่วน','อ้วน'];
const lookOf=(c,k)=>({skin:(k&&k.skin)??c.skin??0,build:(k&&k.build)??c.build??1});
function spriteOf(id,c,k){
 const base=image(id,c.image);
 if(!c.variants||!k)return base;
 const l=lookOf(c,k),im=image(id,c.variants+'_'+l.skin+'_'+l.build+'.webp');
 return loaded(im)?im:base; /* ยังโหลดไม่เสร็จ: ใช้รูปเริ่มต้นไปก่อน */
}
/* จุด 0,0 คือเท้าของตัวละคร ตัวละครหันหน้าไปทางขวา */
function paintCharacter(id,c,t,walk,act,k){
 if(c&&c.image){
  const im=spriteOf(id,c,k),h=heightOf(c);
  if(loaded(im)){
   const w=h*im.naturalWidth/im.naturalHeight,bob=walk?Math.abs(Math.sin(t*11))*10:Math.sin(t*2.5)*2;
   if(act==='cast')glow(0,-h/2,h*.7,'rgba(150,230,255,.75)');
   g.drawImage(im,-w/2,-h-bob,w,h);return}
 }else if(c&&c.art){drawFigure(c.art,t,walk,act);return}
 R(-40,-160,80,160,'#666');g.fillStyle='#fff';g.font='600 80px sans-serif';g.textAlign='center';g.fillText('?',0,-55);
}
