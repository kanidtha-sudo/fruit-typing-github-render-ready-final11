# Fruit Typing Game — Final GitHub / Render Ready

เกมพิมพ์คำศัพท์ภาษาไทยแบบออนไลน์ พร้อมระบบลงทะเบียน นักเรียน/ครู คะแนนเรียลไทม์ และเกมสวนคำผลไม้

## รุ่นสุดท้ายนี้แก้อะไรแล้ว

- เปิดหน้าเกมจาก URL หลัก `/` ได้โดยตรง ไม่ต้องเติม `/index.html`
- มี `/health` สำหรับตรวจว่า Render Server ทำงานอยู่
- หน้าเริ่มต้นมีหน้าจอ **กำลังเตรียมเกม** และจะเปิดให้ลงทะเบียนเมื่อโค้ดเกมหลักพร้อมแล้ว
- ปุ่มลงทะเบียนถูกล็อกระหว่างเริ่มระบบ จึงไม่เกิดอาการกดแล้วไม่ทำงานเพราะ JavaScript ยังโหลดไม่เสร็จ
- แยกไฟล์เสียง MP3 ออกจาก `index.html` และใช้ `preload="none"` เพื่อลดเวลาโหลดหน้าเริ่มต้นอย่างมาก
- นักเรียนไม่ต้องรอ Socket.IO หรือเสียงเพื่อเริ่มเล่นเกม
- ระบบครูและคะแนน Socket.IO ยังคงทำงานเหมือนเดิม
- เกมด่าน 1 ใช้เวลา 60 วินาที และเกณฑ์ผ่าน 300 คะแนน
- ด่าน 2 ปลดล็อกเมื่อผ่านด่าน 1

## โครงสร้างไฟล์

```text
public/
  index.html
  assets/
    bgMusic.mp3
    wrongAudio.mp3
    rightAudio.mp3
    warningAudio.mp3
    downAudio.mp3
    worm-apple.png
server.js
package.json
start-server.bat
README.md
.gitignore
```

## Render

- Root Directory: เว้นว่าง
- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/health` (แนะนำ)
- ไม่ต้องกำหนด PORT เอง เพราะ `server.js` ใช้ `process.env.PORT`

## ทดสอบ

- `/` = หน้าเกม
- `/index.html` = หน้าเกมโดยตรง
- `/health` = ตรวจ Server เช่น `{"ok":true,"records":0}`
