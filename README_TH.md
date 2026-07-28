# SB JERSEY PWA

ชุดนี้เป็น PWA Shell สำหรับติดตั้ง SB JERSEY บนหน้าจอมือถือแบบแอป

## สิ่งที่ได้

- ชื่อแอป `SB JERSEY`
- ไอคอน Android และ iPhone
- Maskable icons ป้องกันโลโก้ถูกครอป
- Splash screen
- เปิดแบบ standalone ไม่มีแถบ URL
- ปุ่มติดตั้งบน Android/Chrome
- Service Worker สำหรับเก็บตัวแอป Shell
- หน้าขณะไม่มีอินเทอร์เน็ต

> ข้อมูล ERP จาก Google Apps Script ยังต้องใช้อินเทอร์เน็ต

## ขั้นตอนที่ 1 — แก้ Google Apps Script

ใน `Code.gs` ให้ตรวจว่า `doGet()` มี:

```javascript
.setTitle("SB JERSEY")
.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
```

ตัวอย่างอยู่ในไฟล์ `Code_doGet_patch.gs`

จากนั้น Deploy เวอร์ชันใหม่ และคัดลอก URL ที่ลงท้ายด้วย `/exec`

## ขั้นตอนที่ 2 — ใส่ URL ของระบบ

เปิด `index.html` แล้วแก้บรรทัด:

```javascript
const GAS_APP_URL = 'PUT_YOUR_GOOGLE_APPS_SCRIPT_EXEC_URL_HERE';
```

เป็น URL `/exec` ของคุณ เช่น:

```javascript
const GAS_APP_URL = 'https://script.google.com/macros/s/XXXXXXXX/exec';
```

## ขั้นตอนที่ 3 — นำโฟลเดอร์นี้ขึ้นโฮสต์ HTTPS

จำเป็นต้องวางไฟล์เหล่านี้บนโฮสต์ที่รองรับ HTTPS และไฟล์ Service Worker เช่น:

- Firebase Hosting
- Cloudflare Pages
- GitHub Pages
- Netlify

Google Apps Script HTML Service เพียงอย่างเดียวไม่สามารถเป็น PWA เต็มรูปแบบที่มี Service Worker ของตัวเองได้อย่างน่าเชื่อถือ เพราะหน้า HTML ถูก sandbox และ Content Service มีการ redirect ไปยัง URL ชั่วคราว

## ขั้นตอนที่ 4 — ติดตั้งบนมือถือ

### Android / Chrome
1. เปิด URL ของ PWA
2. กดปุ่ม `ติดตั้ง SB JERSEY` หรือเมนู Chrome
3. เลือก `ติดตั้งแอป`

### iPhone / Safari
1. เปิด URL ของ PWA ใน Safari
2. กด Share
3. เลือก `เพิ่มไปยังหน้าจอโฮม`
4. ชื่อและไอคอนจะแสดงเป็น SB JERSEY

## หมายเหตุสำคัญ

PWA Shell จะฝัง Google Apps Script Web App ผ่าน iframe ดังนั้น `ALLOWALL` ต้องยังคงอยู่ใน `doGet()`.
