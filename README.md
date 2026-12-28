# โรงละครนักผจญภัย

เวทีเล่า DnD: ผู้คุมสั่งฉาก ตัวละคร และเสียง ผู้เล่นดูจากจอของตัวเอง

## ไฟล์
- `index.html` โครงหน้าเว็บ
- `style.css` หน้าตา
- `app.js` ฉาก ตัวละคร เสียง และการเชื่อมต่อ (เพิ่มฉากที่ `SCENES` และ `BG`)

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
- เปิดเว็บ = หน้าผู้คุม กด "คัดลอกลิงก์ผู้เล่น" ส่งให้ผู้เล่น
- ผู้เล่นเปิดลิงก์ แล้วกด "เปิดเสียง"
- ต้องเปิดหน้าผู้คุมค้างไว้ตลอดการเล่น

## ข้อจำกัด
- เชื่อมจอผ่านบริการฟรีของ PeerJS บางเครือข่าย (เช่น Wi-Fi องค์กร) อาจเชื่อมไม่ติด
- ข้อมูลเวทีเก็บในเบราว์เซอร์ของผู้คุมเท่านั้น
