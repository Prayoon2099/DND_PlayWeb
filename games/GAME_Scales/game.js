/* ข้อมูลเกม (แสดงในหน้าเลือกเกม) */
gameInfo({
 title:'ตราชั่งของเทพ',
 description:'ตามหาตราชั่งก่อนโรคหินขาวกลืนเมืองหลวง · 4 คน เลเวล 3–5',
 /* แผนที่โลก: places = จุดบนภาพ (x,y ในภาพ 1600x900) scenes = ฉากที่ทำให้หมุดเดินมาจุดนี้, roads = เส้นทาง */
 world:{image:'assets/maps/world.jpg',
  places:{
   eldera:{name:'เมืองเอลเดอรา',x:222,y:641,label:108,scenes:['eldera','hall']},
   saltroad:{name:'ถนนเกลือ',x:480,y:558,label:62,scenes:['saltroad','campfire']},
   village:{name:'หมู่บ้านธารใส',x:769,y:587,label:62,scenes:['village','mill']},
   forest:{name:'ป่ากระซิบ',x:924,y:397,label:70,scenes:['forest']},
   swamp:{name:'บึงกระดูกขาว',x:1161,y:613,label:72,scenes:['swamp']},
   mountain:{name:'เขาคานเทพ',x:1244,y:296,label:48,scenes:['mountain']},
   scales:{name:'วิหารตราชั่ง',x:1347,y:79,label:52,scenes:['scales']},
   graveyard:{name:'สุสานบนเนิน',x:459,y:253,label:56,scenes:['graveyard']},
   river:{name:'แม่น้ำสายเงิน',x:697,y:253,label:48,scenes:['river']},
  },
  roads:[
   {a:'eldera',b:'saltroad',pts:[[346,589],[480,558]]},
   {a:'saltroad',b:'village',pts:[[614,576],[676,591],[769,587]]},
   {a:'village',b:'forest',pts:[[831,504],[924,397]]},
   {a:'forest',b:'swamp',pts:[[1037,475],[1079,576],[1161,613]]},
   {a:'swamp',b:'mountain',pts:[[1265,548],[1295,436],[1244,296]]},
   {a:'mountain',b:'scales',pts:[[1275,224],[1347,79]]},
   {a:'saltroad',b:'graveyard',pts:[[490,427],[459,253]]},
   {a:'graveyard',b:'river',pts:[[594,261],[697,253]]},
  ],
 },
});
