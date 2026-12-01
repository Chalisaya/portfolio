# Case Study 02: NexSpace — 2D Realtime Virtual Office & PDPA Local AI

[← Back to Portfolio README](../README.md)

**Role:** Full-Stack Developer (Realtime Systems, AI Asset Pipeline & DevOps)  
**Tech Stack:** `TypeScript` · `Phaser 3` · `Vite` · `Colyseus (WebSocket)` · `WebRTC P2P` · `LiveKit SFU` · `coturn TURN` · `Node.js REST API` · `Prisma ORM` · `Whisper (typhoon-asr)` · `Ollama (llama3.2-typhoon2)` · `Docker` & `Nginx`

---

## 1. ภาพรวมและโจทย์ธุรกิจ (Executive Summary)

**NexSpace** คือเว็บแอปพลิเคชัน **ออฟฟิศเสมือนจริง 2D Pixel Art (แนว Gather Town)** ที่ช่วยให้ทีมงานเดินตัวละครเข้าไปใกล้กันเพื่อพูดคุยด้วยเสียง เปิดกล้อง และแชร์หน้าจอได้อัตโนมัติตามระยะห่าง (Proximity Chat) พร้อมห้องประชุม ไวท์บอร์ด ปฏิทินจองห้อง ตู้เอกสาร และระบบอัดเสียง + สรุปรายงานการประชุมด้วย AI ภาษาไทยที่ออกแบบให้สอดคล้องกับ **พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA มาตรา 26)** อย่างเคร่งครัด

---

## 2. สถาปัตยกรรมระบบ (Realtime Separation Architecture)

หัวใจสำคัญของระบบคือ **การแยก Game State ออกจาก Media Stream เด็ดขาด** เพื่อให้รองรับผู้ใช้งานจำนวนมากได้ลื่นไหลและป้องกันการปลอมพิกัด:

```mermaid
flowchart TB
    subgraph Browser["Browser Client (Same-Origin behind Nginx)"]
        UI["UI Shell & Panels<br/>(HUD, Calendar, Cabinet, Avatar Editor)"]
        Phaser["Phaser 3 Canvas<br/>(Tilemap, Pathfinding, Client Prediction)"]
        Media["Media Adapter + Per-Mic Recorder<br/>(Auto-switch P2P Mesh ↔ LiveKit SFU)"]
    end

    Phaser -- "WebSocket (~15Hz Binary Patch)" --> Colyseus["nexspace-game (Colyseus)<br/>Authoritative Position & Proximity Calc"]
    Media -- "WebRTC + TURN Relay" --> LiveKit["LiveKit SFU + coturn TURN"]
    UI -- "HTTPS REST" --> API["nexspace-api (Prisma)<br/>Auth/2FA, Maps, Bookings, Consent"]
    API -- "Internal LAN Only" --> LocalAI["Local AI Host<br/>typhoon-asr + Ollama llama3.2-typhoon2"]
```

---

## 3. จุดเด่นเชิงวิศวกรรมและการแก้โจทย์จริง (Engineering Highlights)

### 3.1 การอัดเสียงและสรุปการประชุมด้วย AI ที่ไม่ละเมิด PDPA มาตรา 26
- **ปัญหาของระบบอัดเสียงทั่วไป:** หากอัดเสียงรวมทั้งห้องเป็นไฟล์เดียว คนที่ไม่ยินยอมต้องออกจากห้องประชุม และการใช้ AI แยกแยะเสียงผู้พูด (Speaker Diarization) จะเข้าข่ายการประมวลผล **ข้อมูลชีวมิติ (Voice Biometrics)** ตาม PDPA มาตรา 26
- **ทางออกเชิงสถาปัตยกรรม:**
  1. **เบราว์เซอร์ของแต่ละคนอัดเฉพาะไมโครโฟนของตัวเองเมื่อกดยินยอมเท่านั้น** คนที่ปฏิเสธยังร่วมประชุมต่อได้โดยไม่มีเสียงของตนถูกบันทึก
  2. หากถอนความยินยอม ระบบจะ **ลบไฟล์เสียงของผู้นั้นออกจากดิสก์ทันที**
  3. กำหนดอายุการเก็บไฟล์เสียงสั้นกว่าข้อความสรุป (เช่น เสียงลบอัตโนมัติใน 7 วัน เก็บเฉพาะโน้ตสรุป 180 วัน)
  4. ถอดความและสรุปรายบุคคลก่อนรวมเป็นสรุปทั้งห้องด้วยโมเดลภาษาไทย (`typhoon-asr-realtime` + `scb10x/llama3.2-typhoon2-1b-instruct`) บนเซิร์ฟเวอร์ภายในองค์กร ไม่ส่งข้อมูลเสียงออกนอกประเทศ

### 3.2 สคริปต์ Preflight ดักจับปัญหา Production ล่วงหน้า
บนสถาปัตยกรรมที่ Nginx ทำหน้าที่เสิร์ฟ SPA คู่กับ Reverse Proxy ไปยัง API หากเพิ่ม Route ใหม่ใน API แต่ลืมเพิ่ม `location` block ใน `nginx.conf` ตัว Nginx จะเผลอส่งไฟล์ `index.html` พร้อมรหัส `200 OK` กลับไป ทำให้หน้าเว็บพังตอนแปลง JSON โดยไม่มี Error แจ้งเตือน จึงพัฒนา `scripts/preflight.sh` ตรวจสอบอัตโนมัติก่อน Deploy ทุกครั้ง:
- เทียบรายการ Route ทั้งหมดของ API กับ `nginx.conf`
- ตรวจความครบถ้วนของคำแปลภาษาไทย-อังกฤษ 100% (`i18n-coverage.mjs`)
- ตรวจความถูกต้องของ Prisma Schema และรันชุดทดสอบ E2E กว่า **225 ข้อ**

### 3.3 Smart OCI Commit-Stamped Deployment
สคริปต์ `scripts/deploy.sh` จะฝังเลข Git Commit ไว้ใน OCI Label ของแต่ละ Docker Image เมื่อสั่ง Deploy ระบบจะเปรียบเทียบว่าไฟล์ภายใต้โฟลเดอร์ของบริการใดเปลี่ยนไปบ้างและ **สั่ง Build ใหม่เฉพาะ Container ที่เปลี่ยนจริง** ช่วยลดเวลาและหน่วยความจำขณะอัปเดตระบบอย่างมาก

---

## 4. ขั้นตอนการพัฒนาตั้งแต่ต้นจนจบ (End-to-End Lifecycle)

1. **ขั้นที่ 1 — เขียน Architecture Blueprint ครบ 11 ฉบับ (`docs/00`–`08`):**
   วางโครงสร้าง State Schema ของ Colyseus, กฎการคำนวณระยะใกล้ไกลฝั่ง Server (Authoritative กันเดินทะลุกำแพงและกันแอบฟัง), สเปกขนาดออฟฟิศ และลำดับเฟสการพัฒนา
2. **ขั้นที่ 2 — สร้าง AI Pixel Art Pipeline & In-Browser Map Editor:**
   ใช้ Gemini สร้างภาพต้นแบบคุมโทนสี 32×32px ร่วมกับ PixelLab สร้างตัวละครเดิน 4 ทิศและเฟอร์นิเจอร์ ทำผนัง Autotile 47-blob (`wallAutotile.ts`) ออกแบบแผนที่แบบ Data-Driven บน Tiled JSON และสร้างหน้า **Map Editor (`/editor.html`)** ให้ผู้ดูแลวาดแผนที่หลายชั้นได้เองบนเบราว์เซอร์
3. **ขั้นที่ 3 — พัฒนาระบบเดิน Multiplayer & Proximity Audio/Video:**
   พัฒนาการเดิน WASD + คลิกเมาส์เดินอ้อมสิ่งกีดขวาง (Pathfinding), ซูมเลขจำนวนเต็มคมชัด, จองโต๊ะประจำตัว, ไวท์บอร์ด Excalidraw, จอนำเสนอในฉาก, เสียงดัง-เบาตามระยะ 5 ช่อง พร้อมระบบสลับ P2P Mesh ↔ LiveKit SFU และตั้ง `coturn` TURN Server ทะลุ Firewall เครือข่ายองค์กร
4. **ขั้นที่ 4 — เสริมระบบความปลอดภัยและฟีเจอร์ระดับองค์กร:**
   พัฒนา Google OAuth, รหัสผ่านครั้งเดียวทางอีเมล, **2FA (TOTP + รหัสกู้คืน)**, สิทธิ์ 4 ระดับ (Owner / Admin / Member / Guest), บัตรเชิญแขกตั้งวันหมดอายุได้, ระบบจองห้องประชุมซิงก์ปฏิทิน `.ics` & ส่งอีเมลคำเชิญผ่าน HTTPS API (แก้ปัญหาผู้ให้บริการบล็อกพอร์ต SMTP 587), ตู้เก็บไฟล์เชื่อม Google Drive & OneDrive, แดชบอร์ดสถิติการเข้าใช้งาน (`/admin.html`) และบล็อกไฟล์ `.svg`/`.html` ป้องกัน Stored XSS
5. **ขั้นที่ 5 — Automated E2E Suite (225+ Checks) & Production Rollout:**
   พัฒนาชุดทดสอบครอบคลุมทุกโมดูล (`areas`, `cabinet`, `calendar`, `chat`, `dm`, `guest-pass`, `ice`, `consent` ฯลฯ) และนำขึ้นใช้งานจริงผ่าน Docker Compose + Nginx
