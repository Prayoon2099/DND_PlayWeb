# โรงละครนักผจญภัย

เวทีเล่า DnD: ผู้คุมสั่งฉาก ตัวละคร และเสียง ผู้เล่นดูจากจอของตัวเอง

## โครงสร้างไฟล์

    index.html              โครงหน้าเว็บ (หน้าเลือกเกม + หน้าเวที)
    style.css               หน้าตา
    games/
      list.js               รายชื่อเกมในหน้าแรก
      GAME_Fantasy/         เกมที่ 1
        game.js             ชื่อและคำอธิบายเกม
        scenes.js           ฉาก
        characters.js       ตัวละคร
        assets/             ไฟล์รูป
      GAME_Space/           เกมที่ 2 (ตัวอย่างการใช้ไฟล์รูป)
    js/                     ระบบกลาง ใช้ร่วมกันทุกเกม
      config.js             ปุ่มท่าทาง เอฟเฟกต์ อากาศ เสียง
      controls.js           แผงควบคุมผู้คุม
      main.js               หน้าเลือกเกมและการสลับหน้า
      loader.js             โหลดเกมและรูป
      scenery.js            วาดฉาก/ตัวละครของเกม
      stage.js              วาดเวทีและเอฟเฟกต์
      art.js                ภาพที่วาดด้วยโค้ด
      draw.js               เครื่องมือวาด
      audio.js              เสียง
      network.js            เชื่อมจอผู้เล่น

## เพิ่มตัวละคร
1. วางรูปใน `games/<เกม>/assets/characters/` (png หรือ svg พื้นโปร่ง หันขวา เท้าชิดขอบล่าง)
2. เพิ่มหนึ่งบรรทัดใน `characters.js` ของเกมนั้น

        pirate:{name:'โจรสลัด', image:'assets/characters/pirate.png', height:220},

## เพิ่มฉาก
1. วางรูปสัดส่วน 16:9 (เช่น 1600x900) ใน `games/<เกม>/assets/scenes/`
2. เพิ่มหนึ่งบรรทัดใน `scenes.js`

        cave:{name:'ถ้ำ', image:'assets/scenes/cave.jpg'},

## เพิ่มเกมใหม่
1. คัดลอกโฟลเดอร์ `games/GAME_Space` แล้วเปลี่ยนชื่อ เช่น `GAME_Pirate`
2. แก้ `game.js`, `scenes.js`, `characters.js` และเปลี่ยนรูปใน `assets/`
3. เพิ่ม `'GAME_Pirate',` ใน `games/list.js`

ข้อควรระวัง: ชื่อไฟล์บน GitHub Pages ตัวพิมพ์เล็ก/ใหญ่ต้องตรงกัน และรหัส (เช่น `pirate`) ห้ามซ้ำในเกมเดียวกัน

## ลองในเครื่อง
เปิดโฟลเดอร์นี้ใน VS Code ติดตั้งส่วนเสริม Live Server แล้วคลิกขวา `index.html` > Open with Live Server

## ขึ้นเว็บด้วย GitHub Pages
1. สร้าง repository ใหม่บน github.com (แบบ Public)
2. ในเทอร์มินัลของ VS Code:

        git init
        git add .
        git commit -m "first version"
        git branch -M main
        git remote add origin https://github.com/ชื่อผู้ใช้/ชื่อrepo.git
        git push -u origin main

3. บน GitHub: Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save
4. รอสักครู่ แล้วเปิด `https://ชื่อผู้ใช้.github.io/ชื่อrepo/`

## วิธีเล่น
- เปิดเว็บ = หน้าผู้คุม เลือกเกม แล้วกด "คัดลอกลิงก์ผู้เล่น" ส่งให้ผู้เล่น
- ผู้เล่นเปิดลิงก์ แล้วกด "เปิดเสียง"
- ตัวละครที่เพิ่มใหม่จะซ่อนอยู่ กด "แสดง" เพื่อให้ผู้เล่นเห็น
- ต้องเปิดหน้าผู้คุมค้างไว้ตลอดการเล่น

## ข้อจำกัด
- เชื่อมจอผ่านบริการฟรีของ PeerJS บางเครือข่าย (เช่น Wi-Fi องค์กร) อาจเชื่อมไม่ติด
- ข้อมูลเวทีเก็บในเบราว์เซอร์ของผู้คุมเท่านั้น
