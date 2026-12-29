/* ฉากของเกมนี้ (ใช้ไฟล์รูป) รูปแบบ: รหัส:{name:'ชื่อปุ่ม', image:'assets/scenes/ชื่อไฟล์'},
   ฉากแรกในรายการคือฉากเริ่มต้นและภาพปกเกม
   โหมดตาราง: floor = พื้นเริ่มต้น (grass stone wood sand paper space)
   มีแผนที่มองจากด้านบนของตัวเอง ใส่ map:'assets/maps/ชื่อไฟล์.png' (สัดส่วน 16:9) */
gameScenes({
 planet:  {name:'ดาวต่างถิ่น',  image:'assets/scenes/planet.svg', floor:'sand'},
 bridge:  {name:'ห้องบังคับการ', image:'assets/scenes/bridge.svg', floor:'space'},
 corridor:{name:'ทางเดินในยาน', image:'assets/scenes/corridor.svg', floor:'space'},
});
