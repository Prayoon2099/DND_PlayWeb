/* ค่าที่ใช้เหมือนกันทุกเกม (ปุ่มควบคุมของผู้คุม) */
'use strict';
const $=id=>document.getElementById(id);
const ACTS={attack:'โจมตี',hurt:'บาดเจ็บ',jump:'กระโดด',cast:'ร่ายเวท',down:'ล้มลง',up:'ลุกขึ้น'};
const FX={fire:'ระเบิดไฟ',bolt:'ฟ้าผ่า',magic:'แสงเวท',shake:'แผ่นดินไหว'};
const WEATHER={none:'ปกติ',rain:'ฝน',snow:'หิมะ',fog:'หมอก'};
const AMB={none:'เงียบ',forest:'ป่า',rain:'ฝนตก',fire:'กองไฟ',dungeon:'คุกมืด',tavern:'ดนตรีโรงเตี๊ยม',battle:'กลองศึก',sea:'คลื่นทะเล'};
const SFX={sword:'ดาบ',hit:'กระแทก',door:'ประตู',roar:'คำราม',magic:'เวท',thunder:'ฟ้าร้อง',coin:'เหรียญ',bell:'ระฆัง',boom:'ระเบิด'};
const MAX_TOKENS=60; /* รวมทุกฉาก */

/* สถานะปัจจุบันของเวที */
let gameId=null, S=null, role=null, selected=null, seen=null;
const blank=()=>({scene:'',weather:'none',amb:'none',curtain:false,caption:'',tokens:[],fx:{n:0,type:''},snd:{n:0,type:''},notes:'',music:'',mvol:.8,clip:{n:0,file:''},dice:{n:0,rolls:[],secret:false,bonus:0,label:''},sheet:null,mode:'story',cell:100,floors:{},atlas:false,at:'',pin:null,trail:[],seenScene:'',allPlaces:false});
S=blank();
/* ตัวละครแต่ละตัวอยู่ฉากของตัวเอง จะเห็นก็ต่อเมื่อเปิดฉากนั้น */
const here=k=>k.scene===S.scene;
