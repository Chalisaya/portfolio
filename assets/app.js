const PORTFOLIO_DATA = {
  ui: {
    th: {
      navProjects: "โปรเจคเด่น",
      navWorkflow: "AI Workflow",
      navExperience: "ประสบการณ์ & ทักษะ",
      navContact: "ติดต่อ",
      eyebrow: "พร้อมเริ่มงาน มกราคม 2027 • Full-Stack & Java Developer",
      heroTitle1: "ชาลิสา ยศราวาส",
      heroTitle2: "Enterprise Java & AI-Assisted Full-Stack Developer",
      heroSubtitle:
        "นักพัฒนาซอฟต์แวร์ประสบการณ์กว่า 3 ปี เชี่ยวชาญการออกแบบฐานข้อมูลเชิงสัมพันธ์ (Oracle, SQL Server, PostgreSQL) และระบบระดับองค์กรด้วย Java ผสานกระบวนการพัฒนาสมัยใหม่ร่วมกับ AI (Claude Code & Antigravity) เพื่อส่งมอบแพลตฟอร์ม Full-Stack ครบวงจรตั้งแต่การวางสถาปัตยกรรมจนถึง Production",
      btnViewProjects: "ดูผลงานทั้ง 4 โปรเจค",
      btnDownloadResume: "เปิดดู Resume (PDF)",
      btnGithubDocs: "อ่านเอกสารบน GitHub",
      stat1Val: "3+ ปี",
      stat1Lbl: "ประสบการณ์พัฒนาระบบ Enterprise & SQL",
      stat2Val: "4 ระบบ",
      stat2Lbl: "แพลตฟอร์ม Full-Stack ที่พัฒนาครบวงจรร่วมกับ AI",
      stat3Val: "131+ ตาราง",
      stat3Lbl: "การออกแบบ Schema ฐานข้อมูล Multi-Tenant",
      stat4Val: "300+ ข้อ",
      stat4Lbl: "ชุดทดสอบ Automated E2E & Quality Gates",
      projTag: "FEATURED CASE STUDIES",
      projTitle: "4 โปรเจค Full-Stack ที่ออกแบบและพัฒนาร่วมกับ AI",
      projDesc:
        "คลิกที่แต่ละโปรเจคเพื่อดูรายละเอียดเชิงลึกตั้งแต่ขั้นตอนแรก (วิเคราะห์โจทย์และออกแบบฐานข้อมูล) จนถึงขั้นตอนสุดท้าย (Automated Testing & Production Deployment)",
      archLabel: "สถาปัตยกรรมหลัก",
      btnDeepDive: "เปิดดูขั้นตอนการพัฒนาเชิงลึก (Step-by-Step)",
      wfTag: "ENGINEERING METHODOLOGY",
      wfTitle: 'กระบวนการทำงานร่วมกับ AI แบบ "Sandwich Workflow"',
      wfDesc:
        "ไม่ได้สั่งให้ AI เจนโค้ดแบบไร้ทิศทาง แต่ใช้พื้นฐาน System & Database Design เป็นแกนหลัก ควบคุมด้วยไฟล์กติกากลาง (AGENTS.md) แยกความรับผิดชอบชัดเจน และตรวจสอบคุณภาพทุกจุดเสี่ยงด้วยตัวเอง",
      roleHuman: "นักพัฒนา (Architecture, DB Review & Security Gate)",
      roleClaude: "Claude Code (Backend API, Migrations & E2E Tests)",
      roleAg: "Antigravity (Planning, Frontend UI & Visual Browser Test)",
      expTag: "BACKGROUND & CAPABILITIES",
      expTitle: "ประสบการณ์ทำงานและทักษะทางเทคนิค",
      expColTitle: "ประสบการณ์ทำงาน & การศึกษา",
      skillColTitle: "ทักษะทางเทคนิค (Technical Stack)",
      contactTitle: "สนใจพูดคุยหรือนัดสัมภาษณ์งาน",
      contactDesc:
        "สามารถติดต่อได้โดยตรงทางอีเมล โทรศัพท์ หรือดาวน์โหลด Resume ฉบับเต็มด้านล่างค่ะ",
      modalTabOverview: "ภาพรวม & สถาปัตยกรรม",
      modalTabSteps: "ขั้นตอนพัฒนาตั้งแต่ต้นจนจบ",
      modalTabChallenges: "โจทย์ยากและการแก้ปัญหาจริง",
      modalDocLink: "เปิดอ่านเอกสาร Case Study (Markdown)"
    },
    en: {
      navProjects: "Projects",
      navWorkflow: "AI Workflow",
      navExperience: "Experience & Skills",
      navContact: "Contact",
      eyebrow: "Available January 2027 • Full-Stack & Java Developer",
      heroTitle1: "Chalisa Yodsarawat",
      heroTitle2: "Enterprise Java & AI-Assisted Full-Stack Developer",
      heroSubtitle:
        "Full-Stack and Java Developer with 3+ years of hands-on experience building enterprise web systems and complex relational databases (Oracle, SQL Server, PostgreSQL), combined with structured AI-assisted engineering workflows (Claude Code & Antigravity) to deliver production-ready platforms end-to-end.",
      btnViewProjects: "Explore 4 Featured Projects",
      btnDownloadResume: "View Resume (PDF)",
      btnGithubDocs: "View Case Studies",
      stat1Val: "3+ Years",
      stat1Lbl: "Enterprise Java & Complex SQL Engineering",
      stat2Val: "4 Platforms",
      stat2Lbl: "End-to-End AI-Assisted Full-Stack Systems",
      stat3Val: "131+ Tables",
      stat3Lbl: "Multi-Tenant Relational Schema Architecture",
      stat4Val: "300+ Checks",
      stat4Lbl: "Automated E2E Assertions & Preflight Gates",
      projTag: "FEATURED CASE STUDIES",
      projTitle: "4 End-to-End Full-Stack Projects Engineered with AI",
      projDesc:
        "Click any project card to inspect the complete engineering lifecycle—from initial SRS & database schema planning to automated E2E testing and Docker/Nginx production deployment.",
      archLabel: "Core Architecture",
      btnDeepDive: "Inspect End-to-End Case Study",
      wfTag: "ENGINEERING METHODOLOGY",
      wfTitle: 'Structured AI-Assisted "Sandwich Workflow"',
      wfDesc:
        "Rather than unstructured prompting, every project starts with human-led system & database design, enforced via Single-Source-of-Truth agent rules (AGENTS.md), strict file ownership boundaries, and automated verification gates.",
      roleHuman: "Developer (Architecture, DB Review & Security Gate)",
      roleClaude: "Claude Code (Backend API, Migrations & E2E Suites)",
      roleAg: "Antigravity (Planning, Frontend UI & Visual Browser Test)",
      expTag: "BACKGROUND & CAPABILITIES",
      expTitle: "Professional Experience & Technical Skills",
      expColTitle: "Work Experience & Education",
      skillColTitle: "Technical Skills Matrix",
      contactTitle: "Let's Connect",
      contactDesc:
        "Feel free to reach out via email or phone for software engineering opportunities and interviews.",
      modalTabOverview: "Overview & Architecture",
      modalTabSteps: "End-to-End Process (Step 1 → Final)",
      modalTabChallenges: "Key Technical Challenges Solved",
      modalDocLink: "Read Full Markdown Case Study"
    }
  },
  workflow: [
    {
      num: "Step 01",
      owner: { th: "Developer + AI", en: "Developer + AI" },
      title: { th: "วิเคราะห์โจทย์ & เอกสารหน้างาน", en: "Requirement & Domain Analysis" },
      desc: {
        th: "แกะเอกสาร SRS, ใบงานธุรกิจจริง และข้อกำหนดกฎหมาย PDPA เพื่อนิยามขอบเขตระบบให้ชัดเจนก่อนเขียนโค้ด",
        en: "Analyze SRS documents, real operational forms, financial rules, and PDPA privacy requirements before writing code."
      }
    },
    {
      num: "Step 02",
      owner: { th: "Developer นำ", en: "Developer Led" },
      title: { th: "วางสถาปัตยกรรม & ออกแบบ DB", en: "System & Database Schema Planning" },
      desc: {
        th: "เลือก Tech Stack ให้เหมาะกับงาน ออกแบบ ERD, มาตรฐาน Primary Key, Audit Columns และกลยุทธ์ Multi-Tenant",
        en: "Select optimal frameworks, design normalized schemas, audit columns, numeric money rules, and multi-tenant isolation."
      }
    },
    {
      num: "Step 03",
      owner: { th: "Developer กำหนดกฎ", en: "Developer Governance" },
      title: { th: "ตั้งกติกากลาง (AGENTS.md)", en: "Context Engineering & Guardrails" },
      desc: {
        th: "เขียนไฟล์ AGENTS.md และ context.md แบ่งโซนความเป็นเจ้าของไฟล์ชัดเจน ป้องกัน AI แก้โค้ดทับกัน",
        en: "Author AGENTS.md & context.md defining security guardrails and strict file ownership between AI tools."
      }
    },
    {
      num: "Step 04",
      owner: { th: "Claude Code นำ", en: "Claude Code Led" },
      title: { th: "พัฒนา Backend API & Migrations", en: "Backend, Auth & DB Migrations" },
      desc: {
        th: "พัฒนา NestJS API, ระบบสิทธิ์ JWT/2FA/RBAC, สคริปต์ Migration และนิยาม Shared Types/DTO เป็นสัญญากลาง",
        en: "Implement modular APIs, JWT/2FA/RBAC guards, database migrations, and shared TypeScript contracts."
      }
    },
    {
      num: "Step 05",
      owner: { th: "Antigravity นำ", en: "Antigravity Led" },
      title: { th: "พัฒนา Frontend & Visual Test", en: "Frontend UI & Visual Verification" },
      desc: {
        th: "นำ Shared Types มาสร้างหน้าเว็บ เชื่อมต่อ API จริง และทดสอบหน้าจอจริงผ่าน Browser",
        en: "Build responsive UIs consuming shared types, integrate live APIs, and verify flows in a real browser."
      }
    },
    {
      num: "Step 06",
      owner: { th: "Automated + Human", en: "Automated + Human" },
      title: { th: "Quality Gate & Production Deploy", en: "E2E CI/CD & Docker Deployment" },
      desc: {
        th: "รันชุดทดสอบ E2E, สคริปต์ Preflight เช็ค Nginx/Schema และ Deploy ด้วย Docker Compose + Nginx + SSL",
        en: "Run automated E2E suites, preflight Nginx/schema checks, and deploy via Docker Compose, Nginx & SSL."
      }
    }
  ],
  projects: [
    {
      id: "flowpolis",
      docUrl: "./projects/01-flowpolis-insurance-saas.md",
      category: { th: "Multi-Tenant SaaS Platform", en: "Multi-Tenant SaaS Platform" },
      period: "Sep – Oct 2026",
      title: "FlowPolis — Insurance Brokerage SaaS",
      tagline: {
        th: "แพลตฟอร์ม SaaS บริหารงานนายหน้าและตัวแทนประกันภัยครบวงจร แยกฐานข้อมูลจริงรายสำนักงาน (Database-per-Tenant) บนโครงสร้าง 131 ตาราง",
        en: "End-to-end multi-tenant SaaS for insurance brokerages featuring strict Database-per-Tenant isolation across a 131-table schema design."
      },
      archNodes: ["Subdomain Host", "TenantMiddleware", "Pool Manager (Max 5)", "PostgreSQL per Tenant"],
      highlights: {
        th: [
          "แยก Control Plane (13 ตาราง) ออกจากฐานข้อมูลผู้เช่า (51+ ตาราง) พร้อมสคริปต์โคลน Template DB เปิดผู้เช่าใหม่ในไม่กี่วินาที",
          "ครอบคลุมใบเสนอราคาเปรียบเทียบหลายบริษัท, กรมธรรม์รถยนต์ผูก พ.ร.บ., สลักหลัง, รับชำระ, ค่าคอมมิชชั่น/Clawback, ต่ออายุ D-90 และเคลม",
          "ชุดทดสอบ E2E อัตโนมัติ 87 จุดตรวจสอบบน GitHub Actions CI + แดชบอร์ด KPI จาก Materialized View"
        ],
        en: [
          "Isolated Control Plane (13 tables) + Tenant DBs cloned instantly via PostgreSQL TEMPLATE DB with automated role ownership transfer",
          "28 NestJS modules covering multi-insurer quotations, motor + CMI policies, endorsements, commissions/clawbacks, D-90 renewals & claims",
          "87-assertion repeatable E2E test suite running on PostgreSQL 16 in GitHub Actions CI + Materialized View KPI dashboards"
        ]
      },
      tech: ["TypeScript", "NestJS", "Next.js 15", "Tailwind v4", "Drizzle ORM", "PostgreSQL 16", "Redis", "Turborepo", "Docker", "Nginx"],
      overview: {
        th: "FlowPolis ถูกออกแบบมาเพื่อแก้โจทย์ของสำนักงานนายหน้าประกันภัยที่ต้องการระบบบริหารงานหลังบ้าน เว็บไซต์หน้าร้าน และพอร์ทัลลูกค้าเป็นของตัวเอง โดยที่ข้อมูลผู้เอาประกันซึ่งอ่อนไหวตามกฎหมาย PDPA ต้องแยกขาดจากสำนักงานอื่นในระดับฐานข้อมูลจริง (Database-per-Tenant)",
        en: "FlowPolis enables independent insurance brokerages to operate their own branded public website, customer portal, and back-office suite on a unified codebase while enforcing physical Database-per-Tenant isolation for strict PDPA compliance."
      },
      steps: {
        th: [
          { t: "ขั้นที่ 1: วิเคราะห์เอกสารหน้างานประกันภัย & ออกแบบ DB 131 ตาราง", d: "ศึกษาใบเตือนต่ออายุและตารางกรมธรรม์จริง จัดทำ SRS และออกแบบฐานข้อมูล 131 ตาราง กำหนดมาตรฐาน Audit 4 คอลัมน์นำหน้า, UUID PK และใช้ NUMERIC สำหรับตัวเงินทั้งหมด" },
          { t: "ขั้นที่ 2: สร้างสถาปัตยกรรม Control Plane & Automated Provisioning", d: "สร้างฐาน flowpolis_control แยกจาก tenant_<code> เขียนสคริปต์ provision.ts สั่ง CREATE DATABASE ... TEMPLATE โอนสิทธิ์ Role และทำ Connection Pool Manager (จำกัด 5 connections/tenant, evict เมื่อว่าง 15 นาที)" },
          { t: "ขั้นที่ 3: พัฒนา Backend 28 โมดูล (5 เฟสธุรกิจ)", d: "พัฒนาตั้งแต่ RBAC 4 ระดับ (all/branch/team/own), ลูกค้า 360° (GIN Full-Text Search ภาษาไทย + PDPA access log), ใบเสนอราคาหลายแผน, กรมธรรม์ผูก พ.ร.บ., สลักหลัง, ใบเสร็จตัดงวด, ค่าคอมมิชชั่น/Clawback, กระทบยอด Statement CSV/JSON ไปจนถึงประกันอัคคีภัย/สุขภาพ/ชีวิต และระบบเคลม" },
          { t: "ขั้นที่ 4: พัฒนา Frontend 3 แอป & ระบบพิมพ์เอกสาร A4", d: "สร้าง web-backoffice (รวมคอมโพเนนต์จัดหน้ากระดาษพิมพ์ A4), web-site รายผู้เช่า และ web-portal โดยคุมมาตรฐานไอคอนผ่าน Registry กลาง" },
          { t: "ขั้นที่ 5: E2E Testing (87 Assertions) & GitHub Actions CI", d: "เขียนสคริปต์ e2e-flow.mjs จำลองการทำงานจริงครบวงจร 87 ข้อตรวจสอบ รันอัตโนมัติทุกครั้งที่ Push/PR" },
          { t: "ขั้นที่ 6: Multi-Subdomain Production Deployment", d: "รัน Docker Compose ซ้อนหลัง Reverse Proxy แยกซับโดเมน admin, portal, api และ <tenant> พร้อม Cronjob สำรองข้อมูลอัตโนมัติทุกคืน" }
        ],
        en: [
          { t: "Step 1: Domain Analysis & 131-Table Schema Design", d: "Analyzed real policy schedules and renewal notices to author SRS v2.0 and a 131-table schema with strict 4-column audit headers, UUID PKs, and NUMERIC monetary fields." },
          { t: "Step 2: Control Plane & Instant Template Provisioning", d: "Built flowpolis_control + CREATE DATABASE ... TEMPLATE provisioning with role ownership transfer, host-header TenantMiddleware, and LRU/idle Connection Pool eviction (max 5/tenant, 15m TTL)." },
          { t: "Step 3: 28-Module NestJS Business Engine", d: "Implemented 4-scope RBAC (all/branch/team/own), Thai GIN FTS Customer 360° with PDPA access logs, multi-insurer quotations, motor+CMI policies, non-reversible workflows, endorsements, commission clawbacks, CSV/JSON statement reconciliation, D-90 renewals, and claims." },
          { t: "Step 4: Three Next.js Frontends & Print-Ready A4 Layouts", d: "Built Backoffice (with A4 quotation/policy print sheets), Tenant Public Website SSR, and Customer Portal." },
          { t: "Step 5: 87-Assertion Automated E2E & CI Pipeline", d: "Created repeatable e2e-flow.mjs validating full lifecycle & RBAC isolation on PostgreSQL 16 via GitHub Actions." },
          { t: "Step 6: Hardened Multi-Subdomain Docker Deployment", d: "Deployed behind two-tier Nginx routing with isolated bridge networking, safe restore scripts, and nightly automated backups." }
        ]
      },
      challenges: {
        th: [
          { t: "ป้องกันฐานข้อมูลรับโหลดเกินเมื่อมีหลายผู้เช่า", d: "แทนที่จะเปิด Connection ค้างไว้ทุกผู้เช่า ได้ออกแบบ Connection Pool Manager ให้สร้าง Pool เมื่อมี Request เข้ามา จำกัดเพดาน 5 connections ต่อสำนักงาน และปิด Pool อัตโนมัติเมื่อไม่มีการใช้งานเกิน 15 นาที" },
          { t: "การโอนสิทธิ์ Materialized View ตอนโคลนฐานข้อมูลใหม่", d: "เมื่อใช้ CREATE DATABASE ... TEMPLATE ตารางและ View จะยังเป็นชื่อ Owner เดิม จึงเขียนบล็อก PL/pgSQL โอน Ownership ของทุก Table, Sequence และ Materialized View ให้ Role ของผู้เช่าใหม่โดยอัตโนมัติ" }
        ],
        en: [
          { t: "Bounding Database Connections Across Many Tenants", d: "Designed a dynamic Connection Pool Manager capping each tenant at 5 connections and automatically evicting idle pools after 15 minutes of inactivity." },
          { t: " seamless Ownership Transfer on Cloned Template Databases", d: "PostgreSQL REASSIGN OWNED cannot touch system objects, so we automated dynamic PL/pgSQL ownership loops across tables, sequences, and materialized views per provisioned tenant role." }
        ]
      }
    },
    {
      id: "nex-space",
      docUrl: "./projects/02-nex-space-virtual-office.md",
      category: { th: "Realtime 2D Virtual Office & Local AI", en: "Realtime 2D Virtual Office & Local AI" },
      period: "Jul – Nov 2026",
      title: "NexSpace — 2D Virtual Office Platform",
      tagline: {
        th: "เว็บแอปออฟฟิศเสมือนจริง 2D Pixel Art แนว Gather Town เดินเข้าใกล้แล้วคุยเสียง/วิดีโอ/แชร์จออัตโนมัติ พร้อมระบบ AI สรุปประชุมที่ถูกกฎหมาย PDPA มาตรา 26",
        en: "Gather-style 2D pixel-art virtual office with proximity WebRTC/LiveKit AV, built-in map editor, and PDPA s.26-compliant local AI meeting summarization."
      },
      archNodes: ["Phaser 3 + Vite", "Colyseus (15Hz State)", "LiveKit SFU + TURN", "Whisper + Typhoon LLM"],
      highlights: {
        th: [
          "แยก Game State (Colyseus Authoritative Server 15Hz) ออกจาก Media Stream (WebRTC P2P สลับเป็น LiveKit SFU อัตโนมัติ + coturn TURN)",
          "ระบบอัดเสียงแยกไมค์รายเบราว์เซอร์เมื่อกดยินยอม (ไม่ขัด PDPA ม.26 เรื่องข้อมูลชีวมิติ) สรุปการประชุมด้วยโมเดลไทยบนเซิร์ฟเวอร์ภายใน",
          "ฟีเจอร์ครบระดับองค์กร: 2FA (TOTP), บัตรเชิญแขกกำหนดวันหมดอายุ, จองห้องซิงก์ปฏิทิน .ics, เชื่อม Google Drive/OneDrive และ E2E กว่า 225 ข้อ"
        ],
        en: [
          "Strict separation of authoritative 15Hz game state (Colyseus) from proximity-subscribed media streams (P2P mesh auto-upgrading to LiveKit SFU + coturn TURN)",
          "PDPA s.26-compliant per-browser microphone recording (zero voice biometrics) summarized locally via Whisper (typhoon-asr) & Ollama (llama3.2-typhoon2)",
          "Enterprise suite: TOTP 2FA, revocable Guest Passes, .ics calendar sync, Google Drive/OneDrive cabinet, in-browser Map Editor & 225+ E2E checks"
        ]
      },
      tech: ["TypeScript", "Phaser 3", "Colyseus", "WebRTC", "LiveKit SFU", "coturn", "Prisma", "Ollama / Whisper", "Docker", "Nginx"],
      overview: {
        th: "NexSpace คือพื้นที่ทำงานเสมือนจริงบนเบราว์เซอร์ที่ให้ทีมงานทำงานร่วมกันเหมือนอยู่ในออฟฟิศเดียวกัน เดินเข้าไปทักทาย ประชุม แชร์หน้าจอ วาดไวท์บอร์ด จองห้องประชุม และสรุปรายงานการประชุมด้วย AI ภายในองค์กรโดยไม่ส่งข้อมูลเสียงออกนอกประเทศ",
        en: "NexSpace brings remote teams together in an interactive 2D pixel-art workspace with spatial audio/video, collaborative whiteboards, multi-floor map editing, and on-premise Thai AI meeting notes."
      },
      steps: {
        th: [
          { t: "ขั้นที่ 1: วางสถาปัตยกรรม Blueprint 11 ฉบับก่อนเขียนโค้ด", d: "ออกแบบการแยกพิกัดการเดิน (WebSocket เบาๆ ที่ Server เป็นผู้ตัดสินกันเดินทะลุกำแพงหรือปลอมพิกัดแอบฟัง) ออกจากสตรีมเสียงและภาพ" },
          { t: "ขั้นที่ 2: สร้าง AI Pixel Art Pipeline & ระบบแผนที่ Data-Driven", d: "ใช้ Gemini สร้างภาพต้นแบบคุมโทนสี 32×32px ร่วมกับ PixelLab สร้างตัวละคร 4 ทิศ ทำผนัง Autotile 47-blob และสร้าง Web Map Editor (/editor.html) แก้ไขแผนที่หลายชั้นได้บนเว็บ" },
          { t: "ขั้นที่ 3: พัฒนาระบบเดิน Multiplayer & เสียง/ภาพตามระยะใกล้", d: "ทำ Client-side Prediction + Pathfinding คลิกเมาส์เดินอ้อมสิ่งกีดขวาง, เสียงดัง-เบาตามระยะ 5 ช่อง, สลับ P2P เป็น LiveKit SFU และตั้ง coturn TURN ทะลุ Firewall บริษัท" },
          { t: "ขั้นที่ 4: พัฒนาฟีเจอร์องค์กร & AI สรุปประชุมตามหลัก PDPA", d: "เพิ่ม 2FA, Guest Pass, ปฏิทินจองห้อง (.ics + อีเมลคำเชิญผ่าน Resend HTTPS API), เชื่อม Google Drive/OneDrive และระบบอัดเสียงแยกไมค์รายเครื่องพร้อมสรุปด้วย Local AI" },
          { t: "ขั้นที่ 5: ชุดทดสอบ E2E 225+ ข้อ & Smart OCI Deploy", d: "เขียน preflight.sh เช็คความตรงกันของ API Route กับ nginx.conf + เช็คคำแปล 2 ภาษาครบ 100% และเขียน deploy.sh เช็คเลข Commit เพื่อ Build เฉพาะ Container ที่เปลี่ยนจริง" }
        ],
        en: [
          { t: "Step 1: 11-Document Architecture Blueprint", d: "Designed authoritative server movement with client-side prediction on Colyseus, decoupled from selective-subscribe WebRTC media routing." },
          { t: "Step 2: AI Pixel Art Pipeline & Data-Driven Map Editor", d: "Used Gemini style anchors + PixelLab 4-direction sprites + 47-blob wall autotiling, backed by Tiled JSON and an in-browser multi-floor Map Editor." },
          { t: "Step 3: Spatial Audio/Video, LiveKit SFU & TURN Relay", d: "Built 5-tile radius spatial audio, dynamic P2P-to-LiveKit SFU switching, and short-lived HMAC credentials for coturn TURN traversal." },
          { t: "Step 4: Enterprise Controls & PDPA Per-Mic AI Summarizer", d: "Implemented TOTP 2FA, Guest Passes, Drive/OneDrive pickers, .ics booking feeds, and per-user consented mic recording summarized via local Typhoon ASR + LLM." },
          { t: "Step 5: 225+ E2E Tests, Preflight Checks & Smart Deploy", d: "Automated nginx route parity verification, 100% TH/EN i18n coverage checks, and OCI image revision stamping for selective container rebuilds." }
        ]
      },
      challenges: {
        th: [
          { t: "ป้องกัน Nginx กลืน API Route ใหม่แล้วส่ง HTML 200 OK", d: "เขียนสคริปต์ preflight.sh เปรียบเทียบรายการ Route ทั้งหมดของ Backend กับบล็อก location ใน nginx.conf อัตโนมัติ หากขาดแม้แต่ตัวเดียวจะหยุดก่อนขึ้น Production ทันที" },
          { t: "แก้โจทย์กฎหมาย PDPA มาตรา 26 ในการอัดเสียงประชุม", d: "แทนที่จะอัดเสียงรวมแล้วใช้ AI แยกเสียงผู้พูด (เข้าข่ายข้อมูลชีวมิติ) จึงให้อัดแยกไมโครโฟนเฉพาะเครื่องที่กดยินยอม ถอนความยินยอมลบไฟล์เสียงทันที และประมวลผลในเซิร์ฟเวอร์องค์กร" }
        ],
        en: [
          { t: "Preventing Silent SPA Fallback Bugs in Nginx", d: "Built an automated preflight check comparing API route definitions against nginx.conf location blocks so new endpoints never silently return index.html with HTTP 200." },
          { t: "Lawful Meeting Recording Under Thailand PDPA s.26", d: "Eliminated speaker-diarization voice biometrics by recording each consenting participant's microphone locally per account with instant disk erasure on consent withdrawal." }
        ]
      }
    },
    {
      id: "nex-sales",
      docUrl: "./projects/03-nex-sales-crm-omnichannel.md",
      category: { th: "CRM, E-Commerce & Smart Payment", en: "CRM, E-Commerce & Smart Payment" },
      period: "Apr – Jun 2026",
      title: "NexSales — CRM & Omnichannel Sales",
      tagline: {
        th: "ระบบบริหารงานขายครบวงจร รองรับทั้ง B2B, โรงงาน OEM, หน้าร้านออนไลน์ & Sale Pages พร้อมสร้าง PromptPay QR มาตรฐาน EMVCo และตรวจสลิปโอนเงินด้วย OCR",
        en: "End-to-end CRM & omnichannel commerce system featuring EMVCo PromptPay QR generation, 3-layer OCR slip verification, and LINE OA automation."
      },
      archNodes: ["Next.js 16 (20 Views)", "EMVCo QR + OCR Slip", "NestJS (21 Modules)", "PostgreSQL + LINE API"],
      highlights: {
        th: [
          "ครอบคลุม 20 หน้าจอหลัก & 21 โมดูล API: Leads, Kanban Pipeline, Inquiry/RFQ, Quotation (PDF), SO, Blanket Order (OEM), คอมมิชชั่น และเป้าทีมขาย",
          "เขียนอัลกอริทึมสร้าง Dynamic PromptPay QR (TLV + CRC-16) คู่กับระบบตรวจสลิปโอนเงินอัตโนมัติ 3 ชั้น (jsQR + Tesseract OCR ไทย/อังกฤษ + เทียบยอดเงิน)",
          "เชื่อมต่อ LINE Messaging API ตอบกลับ QR ชำระเงินอัตโนมัติเมื่อพิมพ์เลขออเดอร์ พร้อมหน้ากระทบยอดเก็บเงินปลายทาง (Batch COD Reconciliation)"
        ],
        en: [
          "20 views & 21 NestJS modules spanning Leads, Drag-and-Drop Kanban, RFQ, Quotations (PDF), Sales Orders, OEM Blanket Orders, Commissions & Sales Targets",
          "Custom EMVCo TLV + CRC-16 Dynamic PromptPay QR builder paired with 3-layer client-side transfer slip verification (jsQR + Thai/Eng Tesseract OCR + amount matching)",
          "LINE Messaging API webhook bot auto-replying payment QRs by order number + Multi-Channel Shopee/Lazada/TikTok Batch COD Reconciliation"
        ]
      },
      tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "TanStack Query", "NestJS", "TypeORM", "PostgreSQL", "Tesseract.js", "Leaflet", "LINE API"],
      overview: {
        th: "NexSales เป็นโมดูลบริหารการขายแบบครบวงจรในระบบนิเวศ ERP ที่ทลายกำแพงข้อมูลระหว่างทีมขาย หน้าร้านออนไลน์ คลังสินค้า ฝ่ายผลิต และฝ่ายบัญชี รองรับตั้งแต่การฟูมฟักผู้มุ่งหวังไปจนถึงการรับชำระเงินและกระทบยอดอัตโนมัติ",
        en: "NexSales unifies B2B wholesale, MTO/OEM contract manufacturing, campaign sale pages, and e-commerce fulfillment within a modular multi-tenant ERP ecosystem."
      },
      steps: {
        th: [
          { t: "ขั้นที่ 1: วิเคราะห์ 5 โมเดลการขาย & ออกแบบ 8 ผัง Workflow", d: "ออกแบบกระบวนการรองรับทั้งขายส่ง, รับจ้างผลิต OEM, ขายปลีก และอีคอมเมิร์ซ จัดโครงสร้าง 20 หน้าจอแบ่งสิทธิ์ตามบทบาทผู้ใช้" },
          { t: "ขั้นที่ 2: ออกแบบฐานข้อมูล PostgreSQL (nex_sales 22 ตาราง)", d: "ออกแบบ 22 Entities พร้อมระบบรันเลขเอกสารอัตโนมัติ (INQ-, QT-, SO-, BLK-, APR-, RTN-) และจุดเชื่อมต่อ Auto-Trigger ไปคลังสินค้า ฝ่ายผลิต และฝ่ายบัญชี" },
          { t: "ขั้นที่ 3: พัฒนาระบบ CRM, เอกสารขาย B2B/OEM & แผนที่ปักหมุด", d: "สร้างกระดาน Kanban ลากวาง (@dnd-kit), ปักหมุดพิกัดลูกค้าด้วย Leaflet Map, คุมวงเงินสินเชื่อ, สัญญาระยะยาว Blanket Order และระบบ Approval แจ้งเตือน Real-time" },
          { t: "ขั้นที่ 4: สร้างหน้าร้านออนไลน์, PromptPay EMVCo & ตรวจสลิป 3 ชั้น", d: "พัฒนา Sale Pages รายแคมเปญ (/sale/[slug]), สร้าง QR พร้อมเพย์ระบุยอดเงินคำนวณ CRC-16 เอง และตรวจสลิปด้วย jsQR + Tesseract OCR ดักจับภาพ QR รับเงินปลอม" },
          { t: "ขั้นที่ 5: เชื่อมต่อ LINE OA Bot & กระทบยอด COD อัตโนมัติ", d: "สร้าง Webhook ตอบกลับบิลพร้อมเพย์อัตโนมัติใน LINE และทำระบบกระทบยอดเงินเก็บปลายทางเป็นชุด (Batch COD Reconciliation)" },
          { t: "ขั้นที่ 6: ผสานเข้าสู่ Turborepo Monorepo มาตรฐาน", d: "อัปเกรดสู่ Next.js 16 เชื่อม Shared Auth/UI Packages และชุดสคริปต์ทดสอบเส้นทาง API" }
        ],
        en: [
          { t: "Step 1: Multi-Model Business Analysis & 8 Workflow Blueprints", d: "Modeled end-to-end flows across wholesale, OEM/MTO manufacturing, direct storefront, and marketplace channels across 20 role-based screens." },
          { t: "Step 2: 22-Table PostgreSQL Schema & Cross-ERP Triggers", d: "Designed nex_sales schema with auto-numbering sequences and event triggers to Warehouse (NexStock), Production (NexProduce), and Accounting (NexFinance)." },
          { t: "Step 3: CRM Kanban, Geospatial Customer Mapping & Approval Engine", d: "Implemented @dnd-kit pipelines, Leaflet GPS pinning, credit-limit holds, OEM Blanket Orders with utilization bars, and real-time sidebar approval badges." },
          { t: "Step 4: Storefront, EMVCo PromptPay QR & 3-Layer Slip OCR", d: "Built campaign sale pages, raw EMVCo CRC-16 QR payload generation, and 3-step slip verification rejecting fake receive-QR images." },
          { t: "Step 5: LINE Messaging API Bot & Batch COD Reconciliation", d: "Integrated LINE OA webhooks to auto-reply dynamic payment QRs upon order-code messages and built batch COD settlement." },
          { t: "Step 6: Monorepo Standardization & Automated API Testing", d: "Integrated into Next.js 16 Turborepo with shared @nexone/auth & @nexone/ui packages and route verification scripts." }
        ]
      },
      challenges: {
        th: [
          { t: "คัดกรองสลิปปลอมหรือการอัปโหลดรูปผิดประเภทตั้งแต่ฝั่งหน้าบ้าน", d: "ผสมผสานการอ่าน QR (jsQR) เข้ากับ OCR ภาษาไทย+อังกฤษ (Tesseract.js) ตั้งรายการคำต้องห้ามของรูป 'QR รับเงิน' (เช่น สแกนเพื่อจ่าย) เทียบกับคำสำคัญของสลิปโอนเงินจริง และตรวจยอดตัวเลขทศนิยมให้ตรงกับบิล" },
          { t: "ป้องกันการกระทบโครงสร้างฐานข้อมูลร่วมในระบบ Multi-Tenant", d: "ปิด synchronize: false อย่างเคร่งครัด แยกเนมสเปซด้วย Schema nex_sales และควบคุมการเปลี่ยนแปลงผ่านสคริปต์ Migration ที่ตรวจสอบได้เท่านั้น" }
        ],
        en: [
          { t: "Rejecting Non-Slip & Receive-QR Uploads Before Submission", d: "Combined jsQR canvas decoding with Thai/English Tesseract OCR keyword scoring and regex amount matching to block invalid images instantly." },
          { t: "Safe Schema Coexistence in Shared Multi-Tenant Databases", d: "Enforced strict schema scoping (nex_sales) with synchronize disabled and controlled migration scripts." }
        ]
      }
    },
    {
      id: "nex-site",
      docUrl: "./projects/04-nex-site-dynamic-cms.md",
      category: { th: "Dynamic CMS & Visual Page Builder", en: "Dynamic CMS & Visual Page Builder" },
      period: "Feb – May 2026",
      title: "NexSite — Visual Page Builder & CMS",
      tagline: {
        th: "แพลตฟอร์มเว็บไซต์องค์กรพร้อมเครื่องมือลากวางสร้างหน้าเว็บ (Drag-and-Drop Builder), ระบบแปลหลายภาษาอัตโนมัติ และเชื่อมฐานข้อมูลระบบ HR เดิม",
        en: "3-tier corporate website & visual drag-and-drop CMS featuring 50-state undo/redo, multi-language key scanning, and dual-DB HR integration."
      },
      archNodes: ["Next.js SSR Frontend", "React + Zustand Builder", "NestJS Dual-DB API", "PostgreSQL + HR DB"],
      highlights: {
        th: [
          "พัฒนาต่อยอดจากต้นแบบ Static SPA สู่สถาปัตยกรรม 3-Tier แยกหน้าเว็บสาธารณะ (Next.js SSR), หลังบ้านลากวาง (@dnd-kit + Zustand) และ NestJS API",
          "Visual Page Builder รองรับมากกว่า 15 บล็อกสำเร็จรูป พร้อม Undo/Redo ย้อนหลัง 50 สถานะ, จำลองขนาดจอ Desktop/Tablet/Mobile และ Live Preview",
          "เชื่อมฐานข้อมูล 2 ระบบพร้อมกัน (Dual-DB TypeORM) ดึงตำแหน่งงานและส่งใบสมัคร/Resume เข้าฐานข้อมูล HR เดิมของบริษัท พร้อมสคริปต์สแกนคีย์แปลภาษาอัตโนมัติ"
        ],
        en: [
          "Evolved from a Vite SPA prototype into a full 3-tier platform: Next.js SSR public site, Vite/React visual builder, and NestJS API",
          "Drag-and-drop builder (@dnd-kit + Zustand) with 15+ block types, 50-step Undo/Redo history branching, responsive viewport switcher & live preview",
          "Dual-connection TypeORM bridging CMS schema with legacy HR database for live job listings & resume submissions + automated i18n key scanner (TH/EN/JP/KR)"
        ]
      },
      tech: ["Next.js", "React 18", "TypeScript", "Vite", "Zustand", "@dnd-kit", "NestJS", "TypeORM", "PostgreSQL", "Docker", "Nginx", "Certbot SSL"],
      overview: {
        th: "NexSite เริ่มต้นจากการสร้างหน้า Landing Page ประชาสัมพันธ์บริษัท แล้วพัฒนาต่อยอดเป็นระบบ CMS เต็มรูปแบบเพื่อให้ทีมการตลาดและฝ่ายบุคคลสามารถสร้างหน้าเว็บใหม่ ปรับสีแบรนด์ แก้ไขคำแปล 4 ภาษา และรับสมัครงานเชื่อมกับระบบ HR เดิมได้ทันทีโดยไม่ต้องแก้โค้ด",
        en: "NexSite empowers marketing and HR teams to visually compose SEO-friendly pages, customize brand themes, manage 4-language translations, and receive job applications directly into an existing enterprise HR database."
      },
      steps: {
        th: [
          { t: "ขั้นที่ 1: สร้างต้นแบบ SPA & ออกแบบสถาปัตยกรรม 3-Tier", d: "พัฒนาต้นแบบ React + Vite เพื่อสรุปโครงสร้าง UX จากนั้นออกแบบสถาปัตยกรรมแยก Frontend, Backoffice และ Backend ออกจากกัน" },
          { t: "ขั้นที่ 2: ออกแบบฐานข้อมูล & เชื่อมต่อ Dual-Database กับระบบ HR", d: "สร้าง 10 Entities เก็บโครงสร้างหน้าเว็บเป็น JSON และตั้งค่า TypeORM เชื่อมฐานข้อมูลระบบ HR เดิมเพื่อดึงงานว่างและบันทึกใบสมัครพร้อมแจ้งเตือนอีเมล" },
          { t: "ขั้นที่ 3: พัฒนา Visual Page Builder & ระบบแปลภาษา", d: "ใช้ Zustand จัดการ State และ History Undo/Redo 50 ขั้น ร่วมกับ @dnd-kit ลากวางบล็อก ปรับธีมสี และเขียนสคริปต์ scan-bo-keys.cjs กวาดหาคีย์คำแปลอัตโนมัติ" },
          { t: "ขั้นที่ 4: พัฒนา Dynamic Block Renderer ฝั่งหน้าเว็บ", d: "สร้าง PageRenderer.tsx บน Next.js แปลงข้อมูล JSON จาก API เป็นคอมโพเนนต์จริงตามลำดับ พร้อมฟอร์มสมัครงานและหน้าต่าง PDPA" },
          { t: "ขั้นที่ 5: ทดสอบตามคู่มือ QA & Production Deployment", d: "จัดทำคู่มือทดสอบครบทั้ง Functional, Responsive และ Memory/FPS แล้วนำขึ้นระบบจริงด้วย Docker Compose + Nginx แยก 2 โดเมนพร้อม Certbot SSL" }
        ],
        en: [
          { t: "Step 1: SPA Prototyping to 3-Tier Architecture Spec", d: "Validated UI/UX with a fast React+Vite prototype, then architected decoupled Next.js SSR, React Backoffice, and NestJS services." },
          { t: "Step 2: JSON Block Schema & Dual-DB HR Integration", d: "Designed 10 PostgreSQL entities and configured secondary TypeORM connections to pull live jobs and submit resumes into the existing HR system." },
          { t: "Step 3: Visual Builder, Theme Engine & Auto i18n Scanner", d: "Engineered a 50-state Undo/Redo Zustand store, @dnd-kit canvas, dynamic CSS theme editor, and AST/regex script scanning translation keys across TH/EN/JP/KR." },
          { t: "Step 4: Dynamic SSR PageRenderer & PDPA Compliance", d: "Built Next.js dynamic [slug] rendering, live iframe builder preview, job application uploads, and customizable PDPA privacy modals." },
          { t: "Step 5: QA Verification & Multi-Domain SSL Deployment", d: "Executed structured performance/undo-branching test plans and deployed containerized services behind Nginx + Let's Encrypt SSL." }
        ]
      },
      challenges: {
        th: [
          { t: "การเชื่อมต่อฐานข้อมูลระบบ HR เดิมโดยไม่กระทบระบบเก่า", d: "แยก TypeORM Connection ออกเป็น 2 ชุด โดยกำหนด synchronize: false กับฐานข้อมูลร่วมอย่างเคร่งครัด และแยก Service จัดการประกาศงาน/เรซูเม่ออกเป็นอิสระ" },
          { t: "การจัดการ Undo/Redo เมื่อมีการแก้ไขซ้อนหลังกดย้อนกลับ", d: "ออกแบบ History Stack ใน Zustand ให้ตัดกิ่งอนาคตเก่าทิ้งและแตก Branch ใหม่ทันทีที่มีการแก้ไขหลังกด Undo พร้อมจำกัดขนาดไว้ที่ 50 สถานะเพื่อไม่ให้กินหน่วยความจำเบราว์เซอร์" }
        ],
        en: [
          { t: "Zero-Risk Integration with Legacy Production HR Database", d: "Isolated read/write paths via named TypeORM connections with schema synchronization strictly disabled on shared schemas." },
          { t: "Deterministic 50-State Undo/Redo Branching in Visual Canvas", d: "Implemented immutable history slicing in Zustand that cleanly prunes redo branches on new edits while capping memory footprint." }
        ]
      }
    }
  ],
  experience: [
    {
      period: "Dec 2023 – Dec 2026",
      role: { th: "Developer (Contract)", en: "Developer (Contract)" },
      company: "TECH BIZ CONVERGENCE CO., LTD.",
      desc: {
        th: "พัฒนาระบบเว็บระดับองค์กรสำหรับอุตสาหกรรมการผลิตยานยนต์ด้วย Java (SE, Servlet, JSF, JSP) และรายงาน Excel อัตโนมัติ เขียน Complex SQL (PIVOT, UNION) บน Oracle / SQL Server และนำ AI Workflow (Claude Code, Antigravity) มาพัฒนาแพลตฟอร์ม Full-Stack ครบวงจร",
        en: "Developed enterprise web applications for automotive manufacturing using Java (SE, Servlet, JSF, JSP) and automated Excel reporting; wrote complex Oracle/SQL Server queries (PIVOT, UNION); spearheaded AI-assisted full-stack platform development."
      }
    },
    {
      period: "Sep 2022 – Aug 2023",
      role: { th: "Java Programmer (Contract)", en: "Java Programmer (Contract)" },
      company: "ICD Develop Co., Ltd.",
      desc: {
        th: "พัฒนา Back-End Services และ RESTful APIs สำหรับระบบงานประกันสังคม พร้อมเขียน SQL ประสิทธิภาพสูงและสร้างรายงานด้วย iReport",
        en: "Built backend services and RESTful APIs for public-sector Social Security systems; authored optimized SQL queries and operational reports via iReport."
      }
    },
    {
      period: "Jun 2021 – Jul 2021",
      role: { th: "Programmer Developer (Internship)", en: "Programmer Developer (Internship)" },
      company: "Electronic Shell Company, Khon Kaen",
      desc: {
        th: "ออกแบบ UI และพัฒนาหน้าเว็บแบบ Responsive ด้วย Vue.js และ Next.js",
        en: "Designed user interfaces and implemented responsive web frontends using Vue.js and Next.js."
      }
    },
    {
      period: "2018 – 2021",
      role: { th: "วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์ (B.Sc. Computer Science)", en: "B.Sc. in Computer Science, College of Computing" },
      company: "มหาวิทยาลัยขอนแก่น (Khon Kaen University)",
      desc: {
        th: "พื้นฐานโครงสร้างข้อมูล อัลกอริทึม วิศวกรรมซอฟต์แวร์ และระบบฐานข้อมูล",
        en: "Core foundation in software engineering, relational databases, algorithms, and web application development."
      }
    }
  ],
  skills: [
    {
      title: { th: "Back-End Engineering", en: "Back-End Engineering" },
      items: ["Java SE", "Java Servlet", "Spring Boot", "NestJS (TypeScript)", "Node.js", "RESTful APIs", "Colyseus (WebSocket)"]
    },
    {
      title: { th: "Front-End & Interactive UI", en: "Front-End & Interactive UI" },
      items: ["Next.js (App Router)", "React 18 / 19", "TypeScript", "Tailwind CSS", "JSF / JSP", "Zustand", "TanStack Query", "Phaser 3", "HTML5 / CSS3 / Bootstrap"]
    },
    {
      title: { th: "Database & ORM", en: "Database & ORM" },
      items: ["PostgreSQL (Multi-Tenant)", "Oracle SQL", "Microsoft SQL Server", "Complex SQL (PIVOT, UNION)", "Drizzle ORM", "TypeORM", "Prisma", "Redis"]
    },
    {
      title: { th: "AI Workflow, DevOps & Tools", en: "AI Workflow, DevOps & Tools" },
      items: ["Claude Code", "Google Antigravity", "System & DB Prompt Engineering", "Docker & Docker Compose", "Nginx Reverse Proxy", "GitHub Actions CI", "Git / GitLab / SourceTree", "Postman", "iReport"]
    }
  ]
};

let currentLang = localStorage.getItem("portfolio_lang") || "th";
let currentTheme = localStorage.getItem("portfolio_theme") || "dark";
let activeProjectId = null;
let activeModalTab = "overview";

function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.textContent = currentTheme === "dark" ? "☀ Light" : "🌙 Dark";
  }
}

function renderAll() {
  const t = PORTFOLIO_DATA.ui[currentLang];
  document.documentElement.lang = currentLang;

  // Static i18n bindings
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.textContent = currentLang === "th" ? "🌐 EN / ไทย" : "🌐 ไทย / EN";
  }

  // Render Projects
  const projGrid = document.getElementById("projectsGrid");
  projGrid.innerHTML = PORTFOLIO_DATA.projects
    .map(
      (p) => `
    <article class="project-card">
      <div class="project-top">
        <div class="project-meta-row">
          <span class="project-category">${p.category[currentLang]}</span>
          <span class="project-period">${p.period}</span>
        </div>
        <h3>${p.title}</h3>
        <p class="project-tagline">${p.tagline[currentLang]}</p>

        <div class="arch-preview">
          <div class="arch-preview-label">${t.archLabel}</div>
          <div class="arch-flow">
            ${p.archNodes
              .map(
                (n, idx) =>
                  `<span class="arch-node">${n}</span>${
                    idx < p.archNodes.length - 1 ? '<span class="arch-arrow">→</span>' : ""
                  }`
              )
              .join("")}
          </div>
        </div>

        <ul class="highlight-list">
          ${p.highlights[currentLang].map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      <div>
        <div class="tech-pills">
          ${p.tech.map((tech) => `<span class="pill">${tech}</span>`).join("")}
        </div>
        <div class="project-footer">
          <button class="btn btn-primary case-btn" onclick="openProjectModal('${p.id}')">
            ${t.btnDeepDive} →
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");

  // Render Workflow
  const wfGrid = document.getElementById("workflowGrid");
  wfGrid.innerHTML = PORTFOLIO_DATA.workflow
    .map(
      (w) => `
    <div class="wf-step">
      <div class="wf-step-header">
        <span class="wf-num">${w.num}</span>
        <span class="wf-owner">${w.owner[currentLang]}</span>
      </div>
      <h4>${w.title[currentLang]}</h4>
      <p>${w.desc[currentLang]}</p>
    </div>
  `
    )
    .join("");

  // Render Timeline
  const expList = document.getElementById("experienceList");
  expList.innerHTML = PORTFOLIO_DATA.experience
    .map(
      (e) => `
    <div class="timeline-item">
      <div class="tl-period">${e.period}</div>
      <div class="tl-role">${e.role[currentLang]}</div>
      <div class="tl-company">${e.company}</div>
      <p class="tl-desc">${e.desc[currentLang]}</p>
    </div>
  `
    )
    .join("");

  // Render Skills
  const skillsList = document.getElementById("skillsList");
  skillsList.innerHTML = PORTFOLIO_DATA.skills
    .map(
      (s) => `
    <div class="skill-group">
      <div class="skill-group-title">${s.title[currentLang]}</div>
      <div class="tech-pills">
        ${s.items.map((item) => `<span class="pill">${item}</span>`).join("")}
      </div>
    </div>
  `
    )
    .join("");

  if (activeProjectId) {
    renderModalContent();
  }
}

window.openProjectModal = function (projectId) {
  activeProjectId = projectId;
  activeModalTab = "overview";
  renderModalContent();
  document.getElementById("projectModal").classList.add("open");
  document.body.style.overflow = "hidden";
};

window.closeProjectModal = function () {
  activeProjectId = null;
  document.getElementById("projectModal").classList.remove("open");
  document.body.style.overflow = "";
};

window.switchModalTab = function (tab) {
  activeModalTab = tab;
  renderModalContent();
};

function renderModalContent() {
  const p = PORTFOLIO_DATA.projects.find((item) => item.id === activeProjectId);
  if (!p) return;
  const t = PORTFOLIO_DATA.ui[currentLang];

  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalCategory").textContent = `${p.category[currentLang]} • ${p.period}`;

  document.querySelectorAll(".modal-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === activeModalTab);
  });

  const body = document.getElementById("modalBody");
  if (activeModalTab === "overview") {
    body.innerHTML = `
      <p style="font-size:0.98rem; margin-bottom:18px; color:var(--text-secondary);">${p.overview[currentLang]}</p>
      <div class="arch-preview" style="margin-bottom:18px;">
        <div class="arch-preview-label">${t.archLabel}</div>
        <div class="arch-flow">
          ${p.archNodes
            .map(
              (n, idx) =>
                `<span class="arch-node">${n}</span>${
                  idx < p.archNodes.length - 1 ? '<span class="arch-arrow">→</span>' : ""
                }`
            )
            .join("")}
        </div>
      </div>
      <ul class="highlight-list" style="margin-bottom:20px;">
        ${p.highlights[currentLang].map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="tech-pills" style="margin-bottom:20px;">
        ${p.tech.map((tech) => `<span class="pill">${tech}</span>`).join("")}
      </div>
      <a href="${p.docUrl}" target="_blank" rel="noopener" class="btn btn-outline">${t.modalDocLink} ↗</a>
    `;
  } else if (activeModalTab === "steps") {
    body.innerHTML = p.steps[currentLang]
      .map(
        (s) => `
      <div class="modal-step">
        <h4>${s.t}</h4>
        <p>${s.d}</p>
      </div>
    `
      )
      .join("");
  } else {
    body.innerHTML = p.challenges[currentLang]
      .map(
        (c) => `
      <div class="challenge-card">
        <h4>⚡ ${c.t}</h4>
        <p>${c.d}</p>
      </div>
    `
      )
      .join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderAll();

  document.getElementById("langToggle").addEventListener("click", () => {
    currentLang = currentLang === "th" ? "en" : "th";
    localStorage.setItem("portfolio_lang", currentLang);
    renderAll();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio_theme", currentTheme);
    applyTheme();
  });

  document.getElementById("projectModal").addEventListener("click", (e) => {
    if (e.target.id === "projectModal") {
      window.closeProjectModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeProjectId) {
      window.closeProjectModal();
    }
  });
});
