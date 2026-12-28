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
$('roll').onclick=()=>{
 if(!tray.length)return;
 if(!ac)enableSound();
 const rolls=tray.map(d=>({d,v:randomRoll(d)})),secret=$('secretRoll').checked;
 S.dice={n:Date.now(),rolls,secret};showDice(rolls,secret);commit();
 clearTimeout(resultTimer);$('diceResult').textContent='กำลังทอย…';
 resultTimer=setTimeout(()=>{$('diceResult').textContent='ผล: '+rolls.map(r=>'d'+r.d+' = '+r.v).join(', ')+(rolls.length>1?' (รวม '+rolls.reduce((s,r)=>s+r.v,0)+')':'')},ROLL_TIME*1000);
};
$('diceHide').onclick=()=>{clearDice();S.dice={n:Date.now(),rolls:[],secret:false};commit()};
renderTray();
