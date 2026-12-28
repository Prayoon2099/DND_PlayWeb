/* หน้าต่างสกิล / กระเป๋า ที่ซ้อนบนเวที (ผู้คุมและผู้เล่นใช้ร่วมกัน) */

/* ข้อมูลของหน้าต่างที่ผู้คุมเลือกแสดง (null = ไม่แสดง) */
function sheetData(){
 const k=S.sheet&&S.tokens.find(t=>t.id===S.sheet.id);
 if(!k)return null;
 const view=S.sheet.view;
 return {name:k.name,view,energy:k.energy,maxEnergy:k.maxEnergy,list:view==='skills'?k.skills:k.items};
}
/* สิ่งที่ผู้เล่นได้รับ: ไม่ส่งตอนปิดม่าน หรือตัวละครยังซ่อนอยู่ */
function publicSheet(){
 const k=S.sheet&&S.tokens.find(t=>t.id===S.sheet.id);
 return S.curtain||!k||k.hidden?null:sheetData();
}

let sheetShown='';
function renderSheet(data,note=''){
 const box=$('sheet'),key=JSON.stringify([data,note]);
 if(key===sheetShown)return; /* ไม่เปลี่ยน ไม่ต้องสร้างใหม่ (ผู้เล่นจะได้เลื่อนอ่านต่อได้) */
 sheetShown=key;box.hidden=!data;
 const body=$('sheetBody');body.textContent='';
 if(!data)return;
 const add=(parent,tag,text,cls)=>{const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;parent.appendChild(el);return el};
 const skills=data.view==='skills';
 add(body,'h3',(skills?'ความสามารถของ ':'กระเป๋าของ ')+data.name);
 if(note)add(body,'p',note,'warn');
 if(skills)add(body,'p','แต้มใช้สกิลคงเหลือ '+data.energy+' / '+data.maxEnergy,'pool');
 if(!data.list.length)add(body,'p',skills?'ยังไม่มีความสามารถ':'กระเป๋าว่าง');
 for(const it of data.list){
  const row=add(body,'div','','entry'),head=add(row,'div','','head');
  add(head,'strong',it.name);add(head,'span',skills?'ใช้ '+it.cost+' แต้ม':'× '+it.qty);
  if(it.desc)add(row,'p',it.desc);
 }
}
