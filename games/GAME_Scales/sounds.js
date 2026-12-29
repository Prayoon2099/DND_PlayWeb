/* เสียงของเกมนี้  สร้างอัตโนมัติด้วย sound-list.html หรือแก้เองก็ได้
   folder = โฟลเดอร์ใน assets/sounds/ (ใช้เป็นชื่อหมวด), loop = วนซ้ำไหม
   files  = ชื่อไฟล์ หรือ {file:'a.mp3', name:'ชื่อปุ่ม'} */
gameSounds([
 {folder:'เพลงสงบ',    loop:true,  files:['ตัวอย่างสงบ.mp3']},
 {folder:'เพลงระทึก',  loop:true,  files:['ตัวอย่างระทึก.mp3']},
 {folder:'เพลงน่ากลัว', loop:true,  files:['ตัวอย่างน่ากลัว.mp3']},
 {folder:'เอฟเฟกต์',   loop:false, files:['ตัวอย่างกระดิ่ง.mp3']},
]);
