/* ตัวละครของเกมนี้
   ใช้ภาพจากโค้ด:  รหัส:{name:'ชื่อ', art:'knight', height:220},
   ใช้ไฟล์รูป:      รหัส:{name:'ชื่อ', image:'assets/ชื่อไฟล์.png', height:220},
   height = ความสูงบนเวที (จอสูง 900), hp = เลือดเริ่มต้น (ผู้คุมแก้ในเกมได้)
   stats = ค่าสถานะเริ่มต้น (ไม่ใส่ = 10 ทั้งหมด)
   cells = ขนาดในโหมดตาราง (กี่ช่องต่อด้าน, ไม่ใส่ = 1)
   energy = แต้มใช้สกิล, skills = ความสามารถ (cost = น้ำหนัก), items = ของในกระเป๋า */
gameCharacters({
 knight:  {name:'อัศวิน',     art:'knight',   height:220, hp:30,
           stats:{str:16, dex:11, con:15, int:10, wis:11, cha:13},
           energy:6,
           skills:[{name:'ฟันสุดแรง', desc:'โจมตีหนักใส่เป้าหมายเดียว', cost:2}],
           items:[{name:'ดาบยาว', desc:'อาวุธประจำตัว'},{name:'ยาฟื้นพลัง', desc:'ฟื้นเลือดเล็กน้อย', qty:2}]},
 wizard:  {name:'จอมเวท',     art:'wizard',   height:230, hp:18,
           stats:{str:8, dex:13, con:12, int:17, wis:13, cha:10},
           energy:10,
           skills:[{name:'ลูกไฟ', desc:'ยิงลูกไฟระเบิดเป็นวง', cost:3},{name:'โล่เวท', desc:'ป้องกันการโจมตีครั้งถัดไป', cost:1}],
           items:[{name:'คัมภีร์เวท', desc:'บันทึกคาถาที่เรียนมา'}]},
 rogue:   {name:'โจร',        art:'rogue',    height:210, hp:22,
           stats:{str:10, dex:17, con:12, int:13, wis:11, cha:12}},
 cleric:  {name:'นักบวช',     art:'cleric',   height:220, hp:24,
           stats:{str:13, dex:10, con:14, int:10, wis:16, cha:13}},
 villager:{name:'ชาวบ้าน',    art:'villager', height:200, hp:8,
           stats:{str:10, dex:10, con:10, int:10, wis:10, cha:10}},
 goblin:  {name:'ก็อบลิน',    art:'goblin',   height:170, hp:10,
           stats:{str:8, dex:14, con:10, int:10, wis:8, cha:8}},
 skeleton:{name:'โครงกระดูก', art:'skeleton', height:200, hp:13,
           stats:{str:10, dex:14, con:15, int:6, wis:8, cha:5}},
 wolf:    {name:'หมาป่า',     art:'wolf',     height:140, hp:12,
           stats:{str:12, dex:15, con:12, int:3, wis:12, cha:6}},
 dragon:  {name:'มังกร',      art:'dragon',   height:300, hp:150, cells:2,
           stats:{str:23, dex:10, con:21, int:14, wis:11, cha:19}},
});
