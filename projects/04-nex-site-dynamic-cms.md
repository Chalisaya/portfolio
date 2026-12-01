# Case Study 04: NexSite — Corporate CMS & Visual Drag-and-Drop Page Builder

[← Back to Portfolio README](../README.md)

**Role:** Full-Stack Developer (End-to-End Architecture, UI Builder & Deployment)  
**Tech Stack:** `Next.js (SSR)` · `React 18` · `TypeScript` · `Vite` · `Zustand` · `@dnd-kit` · `NestJS` · `TypeORM` · `PostgreSQL` · `Docker Compose` · `Nginx` & `Let's Encrypt SSL (Certbot)`

---

## 1. ภาพรวมและโจทย์ธุรกิจ (Executive Summary)

**NexSite** เริ่มต้นจากการสร้างหน้าเว็บไซต์ประชาสัมพันธ์บริษัทไอที แล้วพัฒนาต่อยอดเป็น **ระบบจัดการเนื้อหาเว็บไซต์ระดับองค์กร (Dynamic CMS & Visual Page Builder)** เพื่อให้ทีมการตลาดและฝ่ายทรัพยากรบุคคลสามารถลากวางบล็อกสร้างหน้าเว็บใหม่ ปรับแต่งสีและฟอนต์ของแบรนด์ จัดการคำแปลหลายภาษา (ไทย / อังกฤษ / ญี่ปุ่น / เกาหลี) และเปิดรับสมัครงานโดยเชื่อมข้อมูลตรงเข้าสู่ฐานข้อมูลระบบ HR เดิมของบริษัทได้ทันทีโดยไม่ต้องแก้ไขโค้ด

---

## 2. สถาปัตยกรรมระบบ 3-Tier & Dual-Database Integration

```mermaid
flowchart TB
    Visitor["Website Visitor"] --> NginxPub["Nginx + Certbot SSL<br/>(Public Domain)"]
    Admin["Content / HR Admin"] --> NginxBO["Nginx + Certbot SSL<br/>(Admin Domain)"]

    NginxPub --> Frontend["frontend (Next.js SSR)<br/>Dynamic [slug] + PageRenderer"]
    NginxBO --> Backoffice["backoffice (React + Vite)<br/>@dnd-kit Canvas + Zustand Store"]
    NginxPub -- "/api/*" --> Backend["backend (NestJS + TypeORM)<br/>Pages, Theme, i18n, Jobs, Auth"]
    Backoffice -- "REST API" --> Backend

    Backend --> SiteDB[("PostgreSQL (CMS Schema)<br/>Pages JSON, Theme, Translations,<br/>Analytics, Contact Logs")]
    Backend --> HRDB[("Existing Enterprise HR DB<br/>Live Job Openings &<br/>Submitted Resumes")]
```

---

## 3. จุดเด่นเชิงวิศวกรรม (Engineering Highlights)

### 3.1 Visual Page Builder พร้อมระบบ Undo / Redo 50 สถานะ
- ออกแบบ State ของเครื่องมือสร้างหน้าเว็บด้วย **Zustand (`pageBuilderStore.ts`)** ร่วมกับ **`@dnd-kit`** ให้ผู้ดูแลลากวางบล็อกสำเร็จรูปกว่า 15 ชนิด (Hero, Features, WhyUs, TechStack, Portfolio, Stats, Testimonials, Careers, ContactForm, Accordion, VideoEmbed, CTA ฯลฯ)
- รองรับ **Undo / Redo ย้อนหลัง 50 สถานะ** แบบแตกกิ่ง History อัตโนมัติเมื่อมีการแก้ไขใหม่หลังกดย้อนกลับ พร้อมปุ่มสลับขนาดหน้าจอจำลอง (`Desktop 1200px` / `Tablet 768px` / `Mobile 375px`) และหน้าต่าง Live Preview (`/builder-preview`)

### 3.2 การเชื่อมฐานข้อมูลสองระบบอย่างปลอดภัย (Dual-DB TypeORM)
- ตั้งค่า TypeORM แยกเป็น 2 Connections อิสระภายใน NestJS เพื่อแยกตารางของระบบ CMS ใหม่ออกจากฐานข้อมูลระบบ HR เดิมของบริษัท (โดยกำหนด `synchronize: false` บนฐานข้อมูลร่วมอย่างเคร่งครัด)
- พัฒนา `ExternalJobsService` และ `ResumeService` ดึงตำแหน่งงานที่เปิดรับจริงมาแสดงหน้าเว็บ และบันทึกใบสมัครงานพร้อมไฟล์แนบ Resume ส่งเข้าฐานข้อมูลฝ่ายบุคคลพร้อมส่งอีเมลแจ้งเตือนอัตโนมัติ

### 3.3 สคริปต์สแกนคีย์แปลภาษาอัตโนมัติ (Automated i18n Key Scanner)
- พัฒนาสคริปต์ `scan-bo-keys.cjs` กวาดหาคีย์ภาษาที่ใช้งานอยู่ในซอร์สโค้ดหน้าบ้านและหลังบ้านเพื่อสร้าง Manifest อัตโนมัติ ช่วยให้หน้าจัดการ `TranslationMapping` รองรับการแปลภาษาไทย อังกฤษ ญี่ปุ่น และเกาหลีได้อย่างครบถ้วนไม่ตกหล่น

---

## 4. ขั้นตอนการพัฒนาตั้งแต่ต้นจนจบ (End-to-End Lifecycle)

1. **ขั้นที่ 1 — สร้างต้นแบบ SPA & ถอดบทเรียนสู่สถาปัตยกรรม 3-Tier:**
   สร้างต้นแบบหน้าเว็บด้วย React + Vite + Tailwind CSS เพื่อทดสอบลำดับการเล่าเรื่องและ Animation จากนั้นจัดทำเอกสาร `Technical Architecture` และ `UI-UX Design Specification` แยกระบบเป็น Frontend, Backoffice และ Backend
2. **ขั้นที่ 2 — ออกแบบฐานข้อมูล PostgreSQL (10 Entities) & เชื่อมต่อระบบ HR:**
   ออกแบบโครงสร้างจัดเก็บหน้าเว็บแบบ JSON Block Tree พร้อมตารางเก็บสถิติการเข้าชม (`PageViewLog`), ประวัติการเข้าสู่ระบบ (`AuthLog`), ข้อความติดต่อ (`ContactSubmission`), การตั้งค่าธีม และตารางภาษา
3. **ขั้นที่ 3 — พัฒนาระบบหลังบ้าน Backoffice & เครื่องมือแก้ไขนโยบาย PDPA:**
   พัฒนาหน้า Dashboard, Analytics, Page Builder, Theme Settings, Translation Mapping และ `PrivacyPolicyEditor` สำหรับปรับปรุงเนื้อหานโยบายคุ้มครองข้อมูลส่วนบุคคลได้ตลอดเวลา
4. **ขั้นที่ 4 — พัฒนา Dynamic Block Renderer ฝั่งหน้าเว็บสาธารณะ:**
   สร้าง `PageRenderer.tsx` บน Next.js แปลง JSON จาก API เป็นคอมโพเนนต์จริงตามลำดับ ฉีดค่าสีแบรนด์ผ่าน `ThemeProvider.tsx` พร้อมฟอร์มสมัครงานอัปโหลดเรซูเม่และหน้าต่าง PDPA Consent
5. **ขั้นที่ 5 — การทดสอบคุณภาพ (QA Guide) & Production Deployment:**
   จัดทำคู่มือทดสอบครอบคลุม Functional, Responsive, Undo/Redo History และตรวจเช็ค FPS / Memory Leak บน DevTools ก่อนแพ็กระบบลง `docker-compose.prod.yml` ผูกพอร์ตภายในเครื่อง (`127.0.0.1`) คั่นหน้าด้วย Nginx แยกโดเมนหน้าบ้านและหลังบ้าน พร้อมติดตั้ง HTTPS SSL อัตโนมัติด้วย Certbot
