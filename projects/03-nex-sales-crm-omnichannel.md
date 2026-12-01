# Case Study 03: NexSales — End-to-End CRM, Omnichannel Commerce & Smart Payment

[← Back to Portfolio README](../README.md)

**Role:** Full-Stack Developer (AI-Assisted Sandwich Workflow)  
**Tech Stack:** `Next.js 16` · `React 19` · `TypeScript` · `Tailwind CSS v4` · `Zustand` · `TanStack Query` · `@dnd-kit` · `Leaflet` · `jsQR` · `Tesseract.js OCR` · `NestJS (21 Modules)` · `TypeORM` · `PostgreSQL` · `LINE Messaging API`

---

## 1. ภาพรวมและโจทย์ธุรกิจ (Executive Summary)

**NexSales** คือระบบบริหารจัดการงานขาย ความสัมพันธ์ลูกค้า (CRM) และอีคอมเมิร์ซแบบครบวงจรภายในแพลตฟอร์ม Multi-Tenant ERP ถูกออกแบบมาเพื่อทลายกำแพงข้อมูลระหว่างฝ่ายขาย หน้าร้านออนไลน์ คลังสินค้า ฝ่ายผลิต และฝ่ายบัญชี โดยรองรับโมเดลธุรกิจได้ถึง 5 รูปแบบในระบบเดียว: **ขายส่ง (Wholesale/Trading)**, **รับจ้างผลิตตามสั่ง (MTO/OEM)**, **ขายปลีกหน้าร้านออนไลน์ (Storefront & Sale Pages)** และ **รวมออเดอร์จาก E-Commerce (Shopee / Lazada / TikTok / LINE OA)**

---

## 2. สถาปัตยกรรมและการเชื่อมโยงข้อมูล (System & Integration Architecture)

```mermaid
flowchart LR
    subgraph Channels["Inbound Channels"]
        Web["Corporate Website<br/>(Auto Lead)"]
        Store["Storefront &<br/>Campaign Sale Pages"]
        Mkt["Shopee / Lazada /<br/>TikTok / LINE OA"]
    end

    subgraph NexSales["NexSales Platform (Next.js 16 + NestJS 21 Modules)"]
        CRM["Leads, Kanban Pipeline<br/>& RFQ Inquiries"]
        Docs["Quotations (PDF), SO<br/>& OEM Blanket Orders"]
        Pay["EMVCo PromptPay QR &<br/>3-Layer OCR Slip Verify"]
        Ops["Approval Workflow, Returns,<br/>Commissions & COD Reconcile"]
    end

    subgraph ERP["Cross-ERP Auto-Triggers"]
        Stock["Warehouse Module<br/>(Picking Order)"]
        Prod["Production Module<br/>(MTO Demand)"]
        Fin["Finance Module<br/>(AR Invoice / Credit Note)"]
    end

    Channels --> CRM & Store & Ops
    CRM --> Docs
    Store --> Pay --> Docs
    Docs --> Ops
    Docs --> Stock & Prod & Fin
```

---

## 3. จุดเด่นเชิงวิศวกรรม (Key Technical Implementations)

### 3.1 การสร้าง Dynamic PromptPay QR ตามมาตรฐาน EMVCo + CRC-16
แทนที่จะพึ่งพาไลบรารีภายนอกที่ควบคุมรูปแบบได้ยาก ได้เขียนตัวสร้าง TLV Payload ตามมาตรฐาน EMVCo ของพร้อมเพย์ประเทศไทยเอง รองรับทั้งการแปลงหมายเลขโทรศัพท์และฝังยอดเงินทศนิยมตรงตามใบสั่งซื้อ พร้อมคำนวณ Checksum **CRC-16/CCITT-FALSE**:

```typescript
// Sanitized pattern from utils/promptpay.ts
export function generatePromptPayPayload(phoneOrId: string, amountSatang?: number): string {
  const digits = phoneOrId.replace(/\D/g, "");
  const normalized = digits.startsWith("0") ? "66" + digits.slice(1) : digits;
  const ppId = "0066" + normalized.slice(2);

  const payload = buildEMV([
    ["00", "01"],
    ["01", amountSatang !== undefined ? "12" : "11"],
    ["29", buildEMV([["00", "A000000677010111"], ["01", ppId]])],
    ["53", "764"], // THB
    ...(amountSatang !== undefined ? [["54", (amountSatang / 100).toFixed(2)]] : []),
    ["58", "TH"],
  ]);

  const withoutCrc = payload + "6304";
  return withoutCrc + crc16(withoutCrc);
}
```

### 3.2 ระบบตรวจสอบสลิปโอนเงินอัตโนมัติ 3 ชั้นฝั่งหน้าบ้าน (`jsQR` + `Tesseract.js`)
เพื่อลดภาระแอดมินและป้องกันการแนบภาพผิดประเภท (เช่น ลูกค้าเผลอแนบรูป *"QR สำหรับรับชำระเงิน"* แทนสลิปโอนเงินจริง) จึงออกแบบตัวกรอง 3 ขั้นตอนก่อนส่งเข้า API:
1. **ขั้นที่ 1 (QR Scan):** วาดรูปลง HTML5 Canvas แล้วใช้ `jsQR` ตรวจสอบว่ามี QR ยืนยันรายการธนาคารอยู่ในภาพหรือไม่
2. **ขั้นที่ 2 (Bilingual OCR Keyword Check):** ใช้ `tesseract.js` (`tha+eng`) อ่านข้อความในสลิป หากพบคำต้องห้ามของภาพรับเงิน (`"สแกนเพื่อจ่าย"`, `"Thai QR Payment"`) จะปฏิเสธทันที และตรวจนับคำบ่งชี้ของสลิปธนาคารแท้ (`"โอนสำเร็จ"`, `"รหัสอ้างอิง"`, `"ผู้รับเงิน"`)
3. **ขั้นที่ 3 (Amount Verification):** ดึงตัวเลขทศนิยมด้วย Regex มาเปรียบเทียบกับยอดสุทธิของคำสั่งซื้อว่าตรงกันจริงหรือไม่

### 3.3 ระบบตอบกลับบิลอัตโนมัติผ่าน LINE Messaging API
พัฒนา `LineService` รับ Webhook จาก LINE Official Account เมื่อลูกค้าเพิ่มเพื่อนหรือพิมพ์หมายเลขออเดอร์ (เช่น `SO202600001`) ในห้องแชท ระบบจะค้นหายอดเงินสุทธิจากฐานข้อมูลแล้วส่งรูปภาพ QR พร้อมเพย์พร้อมสรุปรายการกลับเข้าแชท LINE โดยอัตโนมัติ

---

## 4. ขั้นตอนการพัฒนาตั้งแต่ต้นจนจบ (End-to-End Lifecycle)

1. **ขั้นที่ 1 — วิเคราะห์กระบวนการธุรกิจ & ออกแบบผัง Workflow 8 กระบวนการ:**
   วางสเปกและโครงสร้างเมนู **7 กลุ่ม รวม 20 หน้าจอหลัก** กำหนดสิทธิ์ตามบทบาทผู้ใช้งานตั้งแต่พนักงานขายภาคสนาม ผู้จัดการฝ่ายขาย แอดมินอีคอมเมิร์ซ ไปจนถึงผู้บริหาร
2. **ขั้นที่ 2 — ออกแบบฐานข้อมูล PostgreSQL (`nex_sales` Schema รวม 22 ตาราง):**
   ครอบคลุมตาราง `leads`, `customers`, `inquiries`, `quotations` (+`items`), `sales_orders` (+`items`), `blanket_orders`, `channel_orders`, `approval_requests`, `return_orders`, `products`, `promotions`, `sale_pages`, `sales_targets`, `sales_teams` (+`members`), `agents`, `activities`, `document_sequences` ฯลฯ โดยปิด `synchronize: false` เพื่อความปลอดภัยของฐานข้อมูลร่วม
3. **ขั้นที่ 3 — พัฒนาโมดูล CRM, เอกสารขาย B2B/OEM & พิกัดแผนที่ลูกค้า:**
   พัฒนา Kanban Pipeline ลากวาง (`@dnd-kit`), ปักหมุดที่อยู่จัดส่งบนแผนที่จริงด้วย **Leaflet (`MapPicker.tsx`)**, ควบคุมวงเงินเครดิตลูกค้า, จัดหน้าพิมพ์ใบเสนอราคาส่งออก PDF, สัญญาระยะยาว Blanket Orders พร้อมแถบวัด % การส่งมอบ และระบบ Approval แจ้งเตือนแบบ Real-time บน Sidebar
4. **ขั้นที่ 4 — พัฒนาหน้าร้านออนไลน์, เซลเพจแคมเปญ & ระบบชำระเงินอัจฉริยะ:**
   พัฒนาหน้าจัดการแคตตาล็อก โปรโมชั่น เซลเพจสาธารณะ (`/sale/[slug]` นับยอดเข้าชมอัตโนมัติ) ตะกร้าสินค้า พร้อมระบบสร้าง QR พร้อมเพย์และตรวจสลิป OCR 3 ชั้น
5. **ขั้นที่ 5 — เชื่อมต่อ LINE OA & ระบบกระทบยอดเงินเก็บปลายทาง (Batch COD):**
   รวมออเดอร์จากหลายแพลตฟอร์มไว้ในหน้า `Channel Orders` พร้อมปุ่มกระทบยอดเงิน COD ทีละหลายรายการและแสดงตัวชี้วัดบนแดชบอร์ด `Analytics & KPI`
6. **ขั้นที่ 6 — มาตรฐาน Monorepo & การตรวจสอบคุณภาพ:**
   ผสานระบบเข้าสู่ Turborepo Monorepo (`Next.js 16` + Shared Auth/UI Packages) ภายใต้กติกา Sandwich Workflow พร้อมสคริปต์ทดสอบเส้นทาง API อัตโนมัติ
