/* ฉากของเกมนี้
   ใช้ภาพจากโค้ด:  รหัส:{name:'ชื่อปุ่ม', art:'forest'},
   ใช้ไฟล์รูป:      รหัส:{name:'ชื่อปุ่ม', image:'assets/ชื่อไฟล์.jpg'},
   ฉากแรกในรายการคือฉากเริ่มต้นและภาพปกเกม
   โหมดตาราง: floor = พื้นเริ่มต้น (grass stone wood sand paper space)
   มีแผนที่มองจากด้านบนของตัวเอง ใส่ map:'assets/maps/ชื่อไฟล์.png' (สัดส่วน 16:9) */
gameScenes({
 forest:  {name:'ป่าลึก',       art:'forest', floor:'grass'},
 tavern:  {name:'โรงเตี๊ยม',     art:'tavern', floor:'wood'},
 dungeon: {name:'คุกใต้ดิน',     art:'dungeon', floor:'stone'},
 castle:  {name:'ปราสาทยามค่ำ',  art:'castle', floor:'stone'},
 shore:   {name:'ชายทะเล',      art:'shore', floor:'sand'},
 volcano: {name:'ถ้ำลาวา',       art:'volcano', floor:'stone'},
});
