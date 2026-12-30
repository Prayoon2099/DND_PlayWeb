/* ข้อมูลเกม (แสดงในหน้าเลือกเกม) */
gameInfo({
 title:'ใบประกาศของราชา: หัวใจแห่งอรุณ',
 description:'ตามหาหัวใจแห่งอรุณก่อนคืนเหมายัน · 3–5 คน เลเวล 3–5',
 /* แผนที่โลก: places = จุดบนภาพ (x,y ในภาพ 1600x900) scenes = ฉากที่ทำให้หมุดเดินมาจุดนี้, roads = เส้นทาง */
 world:{image:'assets/maps/world.jpg',
  places:{
   capital:{name:'เมืองหลวงเวลมาร์',x:284,y:556,label:92,scenes:['city','tavern','alley','archive','tower']},
   bridge:{name:'สะพานคนลืม',x:617,y:489,label:52,scenes:['bridge']},
   bellvillage:{name:'หมู่บ้านระฆังฝน',x:862,y:335,label:72,scenes:['bellvillage']},
   ambush:{name:'ทางป่ายามเย็น',x:1099,y:472,label:48,scenes:['ambush']},
   temple:{name:'วิหารเทพีอรุณ',x:1368,y:215,label:48,scenes:['temple']},
   sea:{name:'ริมทะเล',x:1290,y:720,label:48,scenes:['sea']},
  },
  roads:[
   {a:'capital',b:'bridge',pts:[[439,511],[547,486],[617,489]]},
   {a:'bridge',b:'bellvillage',pts:[[686,484],[759,385],[862,335]]},
   {a:'bellvillage',b:'ambush',pts:[[975,384],[1099,472]]},
   {a:'ambush',b:'temple',pts:[[1213,402],[1265,299],[1357,258],[1368,215]]},
   {a:'ambush',b:'sea',pts:[[1182,577],[1265,686],[1290,720]]},
  ],
 },
});
