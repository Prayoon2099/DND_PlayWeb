/* ตัวละครของเกมนี้
   ใช้ภาพจากโค้ด:  รหัส:{name:'ชื่อ', art:'knight', height:220},
   ใช้ไฟล์รูป:      รหัส:{name:'ชื่อ', image:'assets/ชื่อไฟล์.png', height:220},
   height = ความสูงบนเวที (จอสูง 900), hp = เลือดเริ่มต้น (ผู้คุมแก้ในเกมได้) */
gameCharacters({
 knight:  {name:'อัศวิน',     art:'knight',   height:220, hp:30},
 wizard:  {name:'จอมเวท',     art:'wizard',   height:230, hp:18},
 rogue:   {name:'โจร',        art:'rogue',    height:210, hp:22},
 cleric:  {name:'นักบวช',     art:'cleric',   height:220, hp:24},
 villager:{name:'ชาวบ้าน',    art:'villager', height:200, hp:8},
 goblin:  {name:'ก็อบลิน',    art:'goblin',   height:170, hp:10},
 skeleton:{name:'โครงกระดูก', art:'skeleton', height:200, hp:13},
 wolf:    {name:'หมาป่า',     art:'wolf',     height:140, hp:12},
 dragon:  {name:'มังกร',      art:'dragon',   height:300, hp:150},
});
