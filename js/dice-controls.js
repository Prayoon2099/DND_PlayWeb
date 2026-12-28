/* แท็บลูกเต๋าของผู้คุม: เลือกลูกเต๋าใส่ถาด (สูงสุด 5 ลูก) แล้วกดทอย */
let tray=[20], resultTimer;
function renderTray(){
 const box=$('tray');box.textContent='';
 if(!tray.length)box.textContent='ยังไม่ได้เลือกลูกเต๋า';
 tray.forEach((d,i)=>btn(box,'d'+d+' ✕',()=>{tray.splice(i,1);renderTray()}).title='เอาออก');
 $('roll').disabled=!tray.length;
 [...$('diceTypes').children].forEach(b=>b.disabled=tray.length>=MAX_DICE);
}
for(const d of DICE_TYPES)btn($('diceTypes'),'+ d'+d,()=>{if(tray.length<MAX_DICE){tray.push(d);renderTray()}});
$('trayClear').onclick=()=>{tray=[];renderTray()};
/* ทอยให้ใคร ใช้ค่าสถานะไหน และบวกลบเพิ่มเท่าไร */
let lastSelected=null;
for(const [v,n] of Object.entries(STATS))$('rollStat').add(new Option(n+' · '+STAT_NAMES[v],v));
const rollWho=()=>S.tokens.find(k=>k.id===$('rollWho').value);
function rollBonus(){
 const k=rollWho(),stat=$('rollStat').value,extra=Math.max(-99,Math.min(99,Math.round(+$('rollExtra').value)||0));
 const fromStat=k&&stat?modifier(k.stats[stat]):0;
 return {k,stat,total:fromStat+extra};
}
function renderBonus(){
 const {total}=rollBonus();
 $('rollStat').disabled=!rollWho();
 $('bonusInfo').textContent=total?'ผลทอยจะ '+(total>0?'บวก ':'ลบ ')+Math.abs(total):'ไม่มีตัวบวกลบ';
}
/* เรียกจาก renderDesk(): รายชื่อตรงกับบนเวที และตามตัวที่เพิ่งเลือก */
function renderRollWho(){
 const sel=$('rollWho'),before=sel.value;sel.textContent='';
 sel.add(new Option('ไม่ระบุตัวละคร',''));
 for(const k of S.tokens)sel.add(new Option(k.name,k.id));
 const want=selected&&selected!==lastSelected?selected:before;lastSelected=selected;
 sel.value=S.tokens.some(k=>k.id===want)?want:'';
 renderBonus();
}
$('rollWho').onchange=$('rollStat').onchange=$('rollExtra').oninput=renderBonus;

$('roll').onclick=()=>{
 if(!tray.length)return;
 if(!ac)enableSound();
 const rolls=tray.map(d=>({d,v:randomRoll(d)})),secret=$('secretRoll').checked;
 const {k,stat,total:bonus}=rollBonus();
 /* ชื่อตัวละครที่ยังซ่อนอยู่จะไม่ขึ้นบนจอ */
 const label=[k&&!k.hidden?k.name:'',k&&stat?STATS[stat]:''].filter(Boolean).join(' · ');
 S.dice={n:Date.now(),rolls,secret,bonus,label};showDice(S.dice);commit();
 const who=[k?k.name:'',k&&stat?STATS[stat]:''].filter(Boolean).join(' · ');
 clearTimeout(resultTimer);$('diceResult').textContent='กำลังทอย…';
 resultTimer=setTimeout(()=>{$('diceResult').textContent=(who?who+' — ':'')+'ผล: '+rolls.map(r=>'d'+r.d+' = '+r.v).join(', ')+(bonus?' | ตัวบวกลบ '+signed(bonus):'')+(rolls.length>1||bonus?' | รวม '+diceTotal(rolls,bonus):'')},ROLL_TIME*1000);
};
$('diceHide').onclick=()=>{clearDice();S.dice={n:Date.now(),rolls:[],secret:false};commit()};
renderTray();
