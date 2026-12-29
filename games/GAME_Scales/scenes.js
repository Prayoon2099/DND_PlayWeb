/* ฉากของเกมนี้
   video = วิดีโอวนซ้ำ (เปลี่ยนเป็นวิดีโอของจริงได้โดยใช้ชื่อไฟล์เดิม หรือแก้ชื่อตรงนี้)
   image = ภาพนิ่งสำรองและภาพปก, map = แผนที่โหมดตาราง, floor = พื้นตารางเมื่อไม่มีแผนที่
   say = บทบรรยาย (ไม่เกิน 200 ตัวอักษร) ปุ่ม "ใส่บทบรรยายของฉากนี้" ในแท็บฉาก */
gameScenes({
 eldera:{name:'เมืองเอลเดอรา', video:'assets/scenes/eldera.mp4', image:'assets/scenes/eldera.jpg', floor:'stone',
   say:'เมืองหลวงเอลเดอรา เขตคนป่วยถูกปิดตาย โรคหินขาวทำให้ผิวคนแข็งทีละส่วน บนกำแพงมีใบประกาศของราชา'},
 hall:{name:'ท้องพระโรง', video:'assets/scenes/hall.mp4', image:'assets/scenes/hall.jpg', floor:'stone',
   say:'พวกเจ้าเข้าเฝ้าราชาออเดรียน พระองค์ตรัสถามถึงความปลอดภัยของคณะเดินทาง'},
 saltroad:{name:'ถนนเกลือ', video:'assets/scenes/saltroad.mp4', image:'assets/scenes/saltroad.jpg', map:'assets/maps/saltroad.svg',
   say:'ทางการค้าที่ถูกทิ้งร้างทอดยาวผ่านทุ่งเกลือ ต้นไม้ล้มขวางอยู่ข้างหน้า'},
 campfire:{name:'กองไฟกลางคืน', video:'assets/scenes/campfire.mp4', image:'assets/scenes/campfire.jpg', floor:'grass',
   say:'กองไฟแตกเปรี๊ยะ นาราเปิดสมุดบันทึกแล้วถามว่า "เล่าเรื่องบ้านของพวกท่านให้ฟังหน่อยได้ไหม"'},
 village:{name:'หมู่บ้านธารใส', video:'assets/scenes/village.mp4', image:'assets/scenes/village.jpg', floor:'grass',
   say:'หมู่บ้านที่รอดจากน้ำท่วมอย่างปาฏิหาริย์เมื่อสิบสองปีก่อน ลำธารใส ควันครัวลอยอ้อยอิ่ง'},
 mill:{name:'โรงสีเก่า', video:'assets/scenes/mill.mp4', image:'assets/scenes/mill.jpg', map:'assets/maps/mill.svg',
   say:'โรงสีเก่าเต็มไปด้วยใยเหนียว กังหันยังหมุนช้า ๆ มีบางอย่างมองลงมาจากความมืด'},
 forest:{name:'ป่ากระซิบ', video:'assets/scenes/forest.mp4', image:'assets/scenes/forest.jpg', map:'assets/maps/forest.svg',
   say:'ป่านี้ไม่มีเสียงนกสักตัว มีแต่เสียงของคนที่เจ้ารัก เรียกชื่อเจ้าจากในหมอก'},
 swamp:{name:'บึงกระดูกขาว', video:'assets/scenes/swamp.mp4', image:'assets/scenes/swamp.jpg', map:'assets/maps/swamp.svg',
   say:'น้ำนิ่งสนิท ซากเกวียนของคณะค้นหาก่อนหน้าจมอยู่เกลื่อนบึง มีบางอย่างขยับใต้ผิวน้ำ'},
 mountain:{name:'เขาคานเทพ', video:'assets/scenes/mountain.mp4', image:'assets/scenes/mountain.jpg', map:'assets/maps/mountain.svg',
   say:'ทางขึ้นชันและลื่น พายุโหมแรง ฟ้าแลบเผยให้เห็นยอดเขาอยู่ไกลลิบ'},
 scales:{name:'วิหารตราชั่ง', video:'assets/scenes/scales.mp4', image:'assets/scenes/scales.jpg', map:'assets/maps/scales.svg',
   say:'โถงหินเงียบสนิท ตราชั่งสูงเท่าบ้านสองชั้น จานข้างหนึ่งว่าง อีกข้างมีของเล็ก ๆ กองสูงเป็นภูเขา'},
 graveyard:{name:'สุสานบนเนิน', video:'assets/scenes/graveyard.mp4', image:'assets/scenes/graveyard.jpg', map:'assets/maps/graveyard.svg',
   say:'ป้ายหลุมเรียงรายใต้แสงจันทร์ ชื่อบนป้ายถูกขูดออกจนหมด ดินตรงหน้าเริ่มขยับ'},
 river:{name:'แม่น้ำสายเงิน', video:'assets/scenes/river.mp4', image:'assets/scenes/river.jpg', floor:'sand',
   say:'น้ำใสจนเห็นก้นแม่น้ำ เหรียญอธิษฐานเกลื่อนพื้น คนพายเรือยิ้ม "ค่าข้ามคือเรื่องเล่าหนึ่งเรื่อง"'},
});
