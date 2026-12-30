/* ฉากของเกมนี้
   video = วิดีโอวนซ้ำ (เปลี่ยนเป็นวิดีโอของจริงได้โดยใช้ชื่อไฟล์เดิม หรือแก้ชื่อตรงนี้)
   image = ภาพนิ่งสำรองและภาพปก, map = แผนที่โหมดตาราง, floor = พื้นตารางเมื่อไม่มีแผนที่
   say = บทบรรยาย (ไม่เกิน 200 ตัวอักษร) ปุ่ม "ใส่บทบรรยายของฉากนี้" ในแท็บฉาก */
gameScenes({
 city:{name:'เมืองใต้แสงหรี่', video:'assets/scenes/city.mp4', image:'assets/scenes/city.jpg', floor:'stone',
   say:'นครหลวงแห่งเวลมาร์ โคมอรุณบนยอดหอคอยที่กันม่านหมอกไว้กำลังหรี่ลง เหลืออีกสิบวันก่อนคืนเหมายัน'},
 tavern:{name:'โรงเตี๊ยม', video:'assets/scenes/tavern.mp4', image:'assets/scenes/tavern.jpg', floor:'wood',
   say:'ในโรงเตี๊ยมอบอุ่น นักล่ารางวัลหลายกลุ่มกระซิบกันเรื่องใบประกาศ หญิงสาวคนหนึ่งเดินมาที่โต๊ะของพวกเจ้า "ให้ข้าเป็นคนนำทางไหม"'},
 alley:{name:'ตรอกหมอก', video:'assets/scenes/alley.mp4', image:'assets/scenes/alley.jpg', map:'assets/maps/alley.svg',
   say:'หมอกทะลักเข้ามาในตรอก แสงไฟริบหรี่ลงทีละดวง แล้วเงาไร้หน้าก็ก้าวออกมาจากความขาวโพลน'},
 archive:{name:'หอจดหมายเหตุ', video:'assets/scenes/archive.mp4', image:'assets/scenes/archive.jpg', floor:'wood',
   say:'ชั้นหนังสือสูงจรดเพดาน ฝุ่นลอยในลำแสง บันทึกของเมืองหลายร้อยปีรอให้คนเปิดอ่าน'},
 bridge:{name:'สะพานคนลืม', video:'assets/scenes/bridge.mp4', image:'assets/scenes/bridge.jpg', map:'assets/maps/bridge.svg',
   say:'สะพานหินทอดหายเข้าไปในหมอก ผู้ใดจะข้าม ต้องทิ้งความทรงจำไว้หนึ่งอย่าง'},
 bellvillage:{name:'หมู่บ้านระฆังฝน', video:'assets/scenes/bellvillage.mp4', image:'assets/scenes/bellvillage.jpg', floor:'sand',
   say:'ฝนตกลงบนหมู่บ้าน แต่ผืนดินรอบ ๆ กลับแตกระแหงและตายสนิท ระฆังใบใหญ่แกว่งอยู่กลางลาน'},
 ambush:{name:'ทางป่ายามเย็น', video:'assets/scenes/ambush.mp4', image:'assets/scenes/ambush.jpg', map:'assets/maps/ambush.svg',
   say:'แดดเย็นลับยอดไม้ เส้นทางเงียบผิดปกติ มีบางอย่างเคลื่อนอยู่หลังพุ่มไม้'},
 temple:{name:'วิหารเทพีอรุณ', video:'assets/scenes/temple.mp4', image:'assets/scenes/temple.jpg', map:'assets/maps/temple.svg',
   say:'แสงจากเพดานส่องลงบนรูปสลักเทพีอรุณ กลางอกของนางเป็นช่องว่าง'},
 tower:{name:'ยอดหอคอยโคมอรุณ', video:'assets/scenes/tower.mp4', image:'assets/scenes/tower.jpg', map:'assets/maps/tower.svg',
   say:'ลมหนาวพัดบนยอดหอคอย โคมอรุณสั่นไหวใกล้ดับ เบื้องล่างม่านหมอกล้อมเมืองไว้ทุกทิศ'},
 sea:{name:'ริมทะเล', video:'assets/scenes/sea.mp4', image:'assets/scenes/sea.jpg', floor:'sand',
   say:'พระอาทิตย์แตะผิวน้ำ เสียงคลื่นซัดเข้าหาดช้า ๆ ลมมีกลิ่นเกลือ'},
 shop:{name:'ร้านค้า', video:'../common/assets/scenes/shop.mp4', image:'../common/assets/scenes/shop.jpg', map:'../common/assets/maps/shop.jpg',
   say:'กลิ่นสมุนไพรลอยอบอวลในร้าน ขวดยาหลากสีเรียงเต็มชั้น หลังเคาน์เตอร์มีตาชั่งเล็ก ๆ กับกองเหรียญ แมวตัวหนึ่งเหลือบมองพวกเจ้า'},
 home:{name:'ในบ้าน', video:'../common/assets/scenes/home.mp4', image:'../common/assets/scenes/home.jpg', map:'../common/assets/maps/home.jpg',
   say:'ไฟในเตาผิงลุกอุ่น หม้อแกงส่งควันกรุ่น ขนมปังวางอยู่บนโต๊ะ แสงเทียนสั่นไหว นอกหน้าต่างคือราตรีที่เงียบงัน'},
});
