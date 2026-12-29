/* พลังชีวิต (HP) ของตัวละคร: แถบเลือดบนเวที และปุ่มของผู้คุม */
const HP_LIMIT=9999;
const toHp=(v,min,max)=>Math.max(min,Math.min(max,Math.round(+v)||0));

function drawHp(k,x,y,w=130){
 if(!k.maxHp)return;
 const part=k.hp/k.maxHp;
 R(x-w/2-2,y-2,w+4,22,'#000c');R(x-w/2,y,w,18,'#3a2326');
 R(x-w/2,y,w*part,18,part>.5?'#3fae5a':part>.25?'#d99a2b':'#d9483f');
 g.fillStyle='#fff';g.textAlign='center';g.font='600 16px "IBM Plex Sans Thai",sans-serif';
 g.fillText(k.hp+' / '+k.maxHp+(role==='dm'&&k.showHp===false?(w<100?' *':' (ลับ)'):''),x,y+15,w);
}
/* ตั้งเลือดใหม่: หมด = ล้มลง, ฟื้นจาก 0 = ลุกขึ้น */
function setHp(k,value){
 const before=k.hp;k.hp=toHp(value,0,k.maxHp);
 if(k.hp===0)k.down=true;else if(before===0)k.down=false;
}
