# Case Study 01: FlowPolis — Multi-Tenant Insurance Brokerage SaaS

[← Back to Portfolio README](../README.md)

**Role:** Full-Stack System & Database Developer (AI-Assisted Workflow)  
**Tech Stack:** `pnpm Workspaces` · `Turborepo` · `NestJS (TypeScript)` · `Next.js 15` · `Tailwind CSS v4` · `Drizzle ORM` · `PostgreSQL 16` · `Redis` · `MinIO (S3)` · `GitHub Actions CI` · `Docker` & `Nginx`

---

## 1. ภาพรวมและโจทย์ธุรกิจ (Executive Summary)

**FlowPolis** คือแพลตฟอร์ม SaaS สำหรับบริหารงานสำนักงานนายหน้าและตัวแทนประกันภัยครบวงจร โจทย์หลักคือสำนักงานนายหน้าแต่ละแห่งต้องการมีเว็บไซต์หน้าร้าน พอร์ทัลลูกค้า และระบบบริหารงานหลังบ้านเป็นของตนเอง โดยข้อมูลผู้เอาประกันภัย (ซึ่งเป็นข้อมูลส่วนบุคคลอ่อนไหวตามกฎหมาย PDPA) **ต้องแยกขาดจากสำนักงานอื่นอย่างสมบูรณ์ แต่ยังดูแลรักษาผ่านซอร์สโค้ดชุดเดียวได้**

---

## 2. สถาปัตยกรรมระบบ (System & Multi-Tenant Architecture)

แทนที่จะรวมข้อมูลผู้เช่าทั้งหมดไว้ในตารางเดียวกันแล้วคั่นด้วยคอลัมน์ `tenant_id` (ซึ่งเสี่ยงข้อมูลรั่วไหลหากเขียน Query ตกหล่น `WHERE`) ระบบจึงออกแบบเป็น **Database-per-Tenant + Central Control Plane**:

```mermaid
flowchart TB
    User["Browser / Client<br/>(admin / portal / <tenant>.domain)"] --> Proxy["Nginx Reverse Proxy"]
    Proxy --> WebBO["apps/web-backoffice<br/>(Next.js 15)"]
    Proxy --> WebPortal["apps/web-portal<br/>(Customer Portal)"]
    Proxy --> WebSite["apps/web-site<br/>(Tenant Public SSR)"]
    Proxy --> API["apps/api (NestJS — 28 Modules)<br/>TenantMiddleware + TenantAccessGuard"]

    API --> ControlDB[("flowpolis_control<br/>(13 Control Tables:<br/>tenants, domains, clusters, auth)")]
    API --> PoolMgr["Connection Pool Manager<br/>(Max 5 conns/tenant · 15m Idle Evict)"]
    PoolMgr --> T1[("tenant_alpha DB<br/>(51+ Business Tables)")]
    PoolMgr --> T2[("tenant_beta DB<br/>(51+ Business Tables)")]
    Template[("template_tenant_v1<br/>(Master Schema Blueprint)")] -. "CREATE DATABASE ... TEMPLATE" .-> T2
```

### มาตรฐานการออกแบบฐานข้อมูล (131-Table Blueprint)
- **มาตรฐานโครงสร้างทุกตาราง:** ขึ้นต้นด้วยคอลัมน์ Audit 4 ตัวเสมอ (`create_date`, `create_by`, `update_date`, `update_by`) ตามด้วย Primary Key ชื่อ `<table_name>_id` ชนิด `UUID`
- **ความแม่นยำทางการเงิน:** ฟิลด์เบี้ยประกัน ส่วนลด ภาษี ค่าคอมมิชชั่น และยอดรับชำระทั้งหมดบังคับใช้ชนิด `NUMERIC` เท่านั้น (ห้ามใช้ Floating-point)
- **ประสิทธิภาพรายงาน:** แดชบอร์ดผู้บริหารและตารางจัดอันดับตัวแทนอ่านจาก **PostgreSQL Materialized Views** เพื่อไม่ให้ Query สรุปยอดไปรบกวนตารางธุรกรรมหลัก

---

## 3. ตัวอย่างรูปแบบสถาปัตยกรรมสำคัญ (Architectural Patterns)

### Automated Tenant Provisioning via PostgreSQL Template DB
เมื่อเปิดสำนักงานผู้เช่าใหม่ ระบบไม่ต้องรันไฟล์ Migration หลายสิบไฟล์ซ้ำ แต่โคลนจาก `template_tenant_v1` เสร็จภายในไม่กี่วินาที พร้อมโอน Ownership ของทุก Object ให้ Role เฉพาะของผู้เช่ารายนั้น:

```typescript
// Conceptual pattern from packages/db/src/provision.ts
await adminClient.query(`CREATE ROLE "${dbUser}" LOGIN PASSWORD $1`, [generatedSecret]);
await adminClient.query(`GRANT tenant_app TO "${dbUser}"`);
await adminClient.query(
  `CREATE DATABASE "${dbName}" OWNER "${dbUser}" TEMPLATE "template_tenant_v1"`
);

// Transfer ownership of cloned tables, sequences & materialized views to tenant role
await tenantClient.query(`
  DO $$ DECLARE r record; BEGIN
    FOR r IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' LOOP
      EXECUTE format('ALTER TABLE public.%I OWNER TO %I', r.tablename, '${dbUser}');
    END LOOP;
    FOR r IN SELECT matviewname FROM pg_matviews WHERE schemaname = 'public' LOOP
      EXECUTE format('ALTER MATERIALIZED VIEW public.%I OWNER TO %I', r.matviewname, '${dbUser}');
    END LOOP;
  END $$;
`);
```

---

## 4. ขั้นตอนการพัฒนาตั้งแต่ต้นจนจบ (End-to-End Lifecycle)

1. **ขั้นที่ 1 — วิเคราะห์เอกสารธุรกิจประกันภัยจริง & ร่างสเปก 131 ตาราง:**
   ศึกษาใบเตือนต่ออายุและตารางกรมธรรม์จริงของบริษัทประกันภัยต่างๆ เพื่อจัดทำเอกสาร SRS และวางโครงสร้างฐานข้อมูลครอบคลุมทั้งประกันรถยนต์ พ.ร.บ. อัคคีภัย สุขภาพ อุบัติเหตุ เบ็ดเตล็ด และประกันชีวิต
2. **ขั้นที่ 2 — สร้างระบบ Multi-Tenant Core & Connection Pool Manager:**
   พัฒนา `TenantMiddleware` ถอดรหัสผู้เช่าจาก Host Header (พร้อม Cache ใน Control Plane) ส่งต่อไปยัง Connection Pool Manager ที่จำกัดสูงสุด 5 connections ต่อผู้เช่า และล้าง Pool ที่ไม่มีการใช้งานเกิน 15 นาทีอัตโนมัติ
3. **ขั้นที่ 3 — พัฒนาโมดูลธุรกิจประกันภัยครบวงจร 28 โมดูล (`apps/api`):**
   - **RBAC & Data Scope:** กั้นสิทธิ์การเข้าถึงข้อมูล 4 ระดับ (`all` / `branch` / `team` / `own`) และล็อกบัญชีอัตโนมัติเมื่อใส่รหัสผิดครบ 5 ครั้ง
   - **Customer 360° & PDPA:** ค้นหาชื่อภาษาไทยความเร็วสูงด้วย PostgreSQL GIN Full-Text Search พร้อมบันทึก `data_access_logs` ทุกครั้งที่มีการเปิดดูข้อมูลลูกค้า
   - **Quotation → Policy → Endorsement:** สร้างใบเสนอราคาเปรียบเทียบหลายบริษัทประกัน กดยอมรับเพื่อเปิดกรมธรรม์อัตโนมัติ รองรับการผูก พ.ร.บ. เล่มเดียว (`cmi_policy_id`), บังคับทิศทางสถานะห้ามย้อนกลับ และทำสลักหลังปรับเบี้ยระหว่างปีโดยเก็บค่า Before/After ครบถ้วน
   - **Receipts, Commissions & Reconciliation:** รับชำระตัดหลายงวด (คำนวณยอดรับจริงจากใบเสร็จที่ไม่ถูกยกเลิกเสมอ), คำนวณค่าคอมมิชชั่น + ดึงเงินคืน (Clawback) เมื่อยกเลิกกรมธรรม์, อัปโหลดไฟล์ Statement บริษัทประกัน (CSV/JSON) กระทบยอดอัตโนมัติ และปิดยอดเงินสดรายวัน (`daily_closings`)
   - **Renewals, Claims & OCR Gate:** สร้างคิวแจ้งเตือนต่ออายุล่วงหน้า 90 วัน (`D-90`), ระบบรับแจ้งเคลมพร้อมเช็กลิสต์เอกสาร และระบบอ่านเอกสาร OCR ที่มีกฎเหล็กบังคับให้พนักงานตรวจสอบยืนยันก่อนนำไปทับข้อมูลจริง
4. **ขั้นที่ 4 — พัฒนา Frontend ทั้ง 3 ระบบ & หน้าพิมพ์กระดาษ A4:**
   พัฒนา `web-backoffice` (รวมคอมโพเนนต์จัดหน้าพิมพ์ใบเสนอราคาและตารางกรมธรรม์ขนาด A4), `web-site` (เว็บสาธารณะประจำสำนักงานผู้เช่า) และ `web-portal` โดยบังคับเรียกใช้ไอคอนผ่าน Registry กลาง (`lucide-react`) เท่านั้น
5. **ขั้นที่ 5 — ชุดทดสอบ E2E อัตโนมัติ 87 จุดตรวจสอบ & GitHub Actions CI:**
   เขียนสคริปต์ `e2e-flow.mjs` จำลองวงจรงานจริงตั้งแต่ต้นจนจบรวม 87 Assertions รันตรวจสอบอัตโนมัติบน PostgreSQL 16 ทุกครั้งที่มีการ Push หรือเปิด Pull Request
6. **ขั้นที่ 6 — Production Deployment & Automated Backup:**
   แพ็กระบบขึ้น Docker Compose ซ้อนหลัง Nginx 2 ชั้น แยกเส้นทางตามซับโดเมน ปิดกั้นพอร์ตฐานข้อมูลจากภายนอก พร้อมสคริปต์กู้คืนข้อมูลที่ป้องกันการเขียนทับฐานเดิม และตั้งเวลาสำรองข้อมูลอัตโนมัติรายวัน
