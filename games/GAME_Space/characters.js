/* ตัวละครของเกมนี้ รูปแบบ: รหัส:{name:'ชื่อ', image:'assets/characters/ชื่อไฟล์', height:220, hp:20},
   hp = เลือดเริ่มต้น (ผู้คุมแก้ในเกมได้)
   stats = ค่าสถานะเริ่มต้น (ไม่ใส่ = 10 ทั้งหมด)
   energy = แต้มใช้สกิล, skills = ความสามารถ (cost = น้ำหนัก), items = ของในกระเป๋า
   รูปตัวละคร: พื้นโปร่ง หันหน้าไปทางขวา เท้าชิดขอบล่างของรูป */
gameCharacters({
 captain: {name:'กัปตัน',     image:'assets/characters/captain.svg',  height:220, hp:30,
           stats:{str:12, dex:12, con:13, int:13, wis:14, cha:16},
           energy:6,
           skills:[{name:'สั่งการ', desc:'ให้เพื่อนร่วมทีมลงมือก่อน', cost:2}],
           items:[{name:'ปืนแสง', desc:'อาวุธระยะไกล'},{name:'ชุดปฐมพยาบาล', desc:'ฟื้นเลือดเล็กน้อย', qty:2}]},
 engineer:{name:'ช่างยาน',    image:'assets/characters/engineer.svg', height:215, hp:24,
           stats:{str:11, dex:14, con:12, int:17, wis:12, cha:9}},
 robot:   {name:'หุ่นยนต์',    image:'assets/characters/robot.svg',    height:190, hp:35,
           stats:{str:16, dex:9, con:16, int:14, wis:10, cha:6}},
 alien:   {name:'ชาวต่างดาว', image:'assets/characters/alien.svg',    height:230, hp:28,
           stats:{str:10, dex:15, con:11, int:15, wis:16, cha:11}},
 drone:   {name:'โดรน',       image:'assets/characters/drone.svg',    height:200, hp:12,
           stats:{str:6, dex:18, con:10, int:10, wis:13, cha:5}},
});
