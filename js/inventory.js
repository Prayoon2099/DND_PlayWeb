/* แท็บ "สกิล·ของ" ของผู้คุม: แต้มใช้สกิล ความสามารถ และกระเป๋า */
const KIT_LIMIT=999;
const toCount=(v,min=0)=>Math.max(min,Math.min(KIT_LIMIT,Math.round(+v)||0));

/* ของเริ่มต้นของตัวละคร มาจาก characters.js (energy, skills, items) */
function kitFor(c){
 const energy=toCount(c&&c.energy!==undefined?c.energy:10);
 return {energy,maxEnergy:energy,
  skills:((c&&c.skills)||[]).map(s=>({name:s.name,desc:s.desc||'',cost:toCount(s.cost===undefined?1:s.cost)})),
  items:((c&&c.items)||[]).map(i=>({name:i.name,desc:i.desc||'',qty:toCount(i.qty===undefined?1:i.qty,1)}))};
}

/* รายการที่กำลังแก้ไข (null = กำลังเพิ่มใหม่) */
const editing={skills:null,items:null};
let kitOwner=null;
const FORMS={skills:{name:'skillName',desc:'skillDesc',num:'skillCost',key:'cost',min:0,save:'skillSave',what:'ความสามารถ'},
             items:{name:'itemName',desc:'itemDesc',num:'itemQty',key:'qty',min:1,save:'itemSave',what:'ไอเทม'}};

function resetForm(type){
 const f=FORMS[type];editing[type]=null;
 $(f.name).value='';$(f.desc).value='';$(f.num).value=1;
 $(f.save).textContent='เพิ่ม'+f.what;
}
function saveEntry(type){
 const f=FORMS[type],name=$(f.name).value.trim();
 if(!name){status('ใส่ชื่อ'+f.what+'ก่อน');$(f.name).focus();return}
 change(k=>{
  const entry={name,desc:$(f.desc).value.trim(),[f.key]:toCount($(f.num).value,f.min)};
  const i=k[type].indexOf(editing[type]);
  if(i<0)k[type].push(entry);else k[type][i]=entry;
  resetForm(type);
 });
}
function useSkill(k,s){
 if(k.energy<s.cost){status('แต้มใช้สกิลไม่พอ');return}
 k.energy-=s.cost;k.act='cast';k.actN=Date.now();status(k.name+' ใช้ '+s.name);
}

function listEntries(type,box,k){
 box.textContent='';
 if(!k[type].length)box.textContent=type==='skills'?'ยังไม่มีความสามารถ':'กระเป๋าว่าง';
 k[type].forEach((it,i)=>{
  const row=document.createElement('div'),head=document.createElement('div'),title=document.createElement('strong'),tools=document.createElement('div');
  row.className='entry';head.className='head';tools.className='row';
  title.textContent=it.name+(type==='skills'?' (ใช้ '+it.cost+')':' × '+it.qty);head.appendChild(title);row.appendChild(head);
  if(it.desc){const p=document.createElement('p');p.textContent=it.desc;row.appendChild(p)}
  if(type==='skills')btn(tools,'ใช้',()=>change(t=>useSkill(t,it))).disabled=k.energy<it.cost;
  else{btn(tools,'−',()=>change(()=>it.qty=toCount(it.qty-1,1))).title='ลดจำนวน';btn(tools,'+',()=>change(()=>it.qty=toCount(it.qty+1,1))).title='เพิ่มจำนวน'}
  btn(tools,'แก้',()=>{const f=FORMS[type];editing[type]=it;$(f.name).value=it.name;$(f.desc).value=it.desc;$(f.num).value=it[f.key];$(f.save).textContent='บันทึกการแก้ไข';$(f.name).focus()});
  btn(tools,'ลบ',()=>change(t=>{t[type].splice(i,1);if(editing[type]===it)resetForm(type)}));
  row.appendChild(tools);box.appendChild(row);
 });
}

/* เรียกจาก renderDesk() */
function renderInventory(){
 const k=tok(),sel=$('kitWho');
 sel.textContent='';sel.add(new Option('เลือกตัวละคร…',''));
 for(const t of S.tokens)sel.add(new Option(t.name+(t.hidden?' (ซ่อน)':''),t.id));
 sel.value=k?k.id:'';
 if((k&&k.id)!==kitOwner){kitOwner=k&&k.id;resetForm('skills');resetForm('items')}
 $('kit').hidden=!k;
 if(k){
  $('energy').value=k.energy;$('maxEnergy').value=k.maxEnergy;
  listEntries('skills',$('skillList'),k);listEntries('items',$('itemList'),k);
  for(const view of ['skills','bag'])$(view==='skills'?'showSkills':'showBag').classList.toggle('on',!!S.sheet&&S.sheet.id===k.id&&S.sheet.view===view);
 }
 $('hideSheet').disabled=!S.sheet;
 const data=sheetData(),shown=data&&S.tokens.find(t=>t.id===S.sheet.id);
 renderSheet(data,!data?'':S.curtain?'ม่านปิดอยู่ ผู้เล่นยังไม่เห็น':shown.hidden?'ตัวละครยังซ่อนอยู่ ผู้เล่นยังไม่เห็น':'');
}

$('kitWho').onchange=()=>{selected=$('kitWho').value||null;renderDesk()};
$('energy').onchange=()=>change(k=>k.energy=Math.min(k.maxEnergy,toCount($('energy').value)));
$('maxEnergy').onchange=()=>change(k=>{const full=k.energy===k.maxEnergy;k.maxEnergy=toCount($('maxEnergy').value);k.energy=full?k.maxEnergy:Math.min(k.energy,k.maxEnergy)});
$('energyDown').onclick=()=>change(k=>k.energy=toCount(k.energy-1));
$('energyUp').onclick=()=>change(k=>k.energy=Math.min(k.maxEnergy,k.energy+1));
$('energyFull').onclick=()=>change(k=>k.energy=k.maxEnergy);
$('skillSave').onclick=()=>saveEntry('skills');
$('itemSave').onclick=()=>saveEntry('items');
/* กดซ้ำ = ปิดหน้าต่าง */
function toggleSheet(view){const k=tok();if(!k)return;const same=S.sheet&&S.sheet.id===k.id&&S.sheet.view===view;S.sheet=same?null:{id:k.id,view};commit()}
$('showSkills').onclick=()=>toggleSheet('skills');
$('showBag').onclick=()=>toggleSheet('bag');
$('sheetClose').onclick=$('hideSheet').onclick=()=>{S.sheet=null;commit()};
