# brew-cornerroom3_3

เว็บโปรเจกต์ Next.js สำหรับร้านกาแฟ Brew Corner Room

## เปิดงานบนเครื่องใหม่ (ทำครั้งแรก)

ต้องมี **Git** และ **Node.js (LTS)** จากนั้นรันคำสั่ง:

```bash
git clone https://github.com/atarn-g/brew-cornerroom3_3.git
cd brew-cornerroom3_3
npm install
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## คำสั่งที่ใช้บ่อยเวลาย้ายเครื่อง

- **ก่อนเริ่มทำงาน (ดึงอัปเดตล่าสุด):**
  ```bash
  git pull
  ```
- **หลังแก้โค้ดเสร็จ (ส่งขึ้น GitHub):**
  ```bash
  git add .
  git commit -m "อธิบายสิ่งที่แก้"
  git push
  ```
- **ตั้งค่าชื่อ/อีเมลครั้งแรกบนเครื่องใหม่ (ถ้ายังไม่ได้ตั้งค่า):**
  ```bash
  git config user.name "atarn-g"
  git config user.email "atarn-g@users.noreply.github.com"
  ```

## Scripts

- `npm run dev` — รันโหมดพัฒนา (`http://localhost:3000`)
- `npm run build` — build โปรเจกต์สำหรับ production
- `npm run start` — รัน production server หลัง build
- `npm run lint` — ตรวจสอบโค้ดด้วย ESLint

## หมายเหตุ

- โฟลเดอร์ `.agents/` และไฟล์ `skills-lock.json` ถูกรวมไว้ใน repo เพื่อให้ได้สกิลชุดเดียวกันทุกเครื่อง
- โฟลเดอร์ `node_modules/` และ `.next/` ถูก ignore ไว้ตาม `.gitignore` (จะได้กลับมาเองเมื่อรัน `npm install` และ `npm run dev`)
- หากอนาคตมีการเพิ่มไฟล์ `.env*` จะไม่ถูกส่งขึ้น GitHub ต้องคัดลอกไปใส่เครื่องใหม่เอง
