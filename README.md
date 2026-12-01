# Chalisa Yodsarawat — Software Engineering Portfolio

**Full-Stack & Java Software Developer**  
📍 Khon Kaen, Thailand · ✉️ [chalisa.yaa@gmail.com](mailto:chalisa.yaa@gmail.com) · 📄 [Download Resume (PDF)](./assets/Chalisa_Yodsarawat_Resume.pdf)

---

## 👋 About Me | แนะนำตัว

**EN:** Full-Stack and Java Software Developer with **3+ years of hands-on experience** designing, developing, and maintaining enterprise web applications for automotive manufacturing and public-sector systems (`Java SE`, `Servlet`, `JSF`, `JSP`, `Spring Boot`, `Oracle SQL`, `SQL Server`). In recent projects, I combined rigorous relational database design with **structured AI-assisted full-stack workflows (`Claude Code` & `Google Antigravity`)** to architect, test, and deploy modern TypeScript platforms (`NestJS`, `Next.js`, `PostgreSQL`, `WebRTC`, `Docker`, `Nginx`) end-to-end.

**TH:** นักพัฒนาซอฟต์แวร์ Full-Stack และ Java ประสบการณ์กว่า **3 ปี** เชี่ยวชาญการพัฒนาระบบเว็บระดับองค์กรสำหรับอุตสาหกรรมการผลิตยานยนต์และภาครัฐ รวมถึงการออกแบบฐานข้อมูลเชิงสัมพันธ์และเขียน Complex SQL (`SELECT`, `PIVOT`, `UNION`) บน Oracle และ SQL Server ต่อยอดสู่การนำ **AI-Assisted Engineering Workflow (`Claude Code` & `Antigravity`)** มาใช้วางสถาปัตยกรรม ออกแบบฐานข้อมูล พัฒนา ทดสอบอัตโนมัติ (E2E) และ Deploy ระบบ Full-Stack สมัยใหม่ขึ้นใช้งานจริงอย่างเป็นระบบ

---

## 🚀 Featured Engineering Case Studies | 4 โปรเจคเด่น

> *Note: Because these systems were engineered for enterprise/commercial operations, proprietary source code and credentials remain private. Each link below provides a detailed **Architecture & Engineering Case Study** covering system design, database modeling, sanitized architectural patterns, end-to-end development steps, and production problem-solving.*

| # | Project | Domain & Scale | Tech Stack | Deep-Dive Case Study |
|---|---|---|---|---|
| **01** | **FlowPolis** | **Multi-Tenant Insurance Brokerage SaaS**<br/>Database-per-Tenant isolation across a **131-table** design, instant template provisioning, 28 NestJS modules & 87 E2E CI assertions | `NestJS` · `Next.js 15` · `Drizzle ORM` · `PostgreSQL 16` · `Redis` · `Turborepo` · `Docker` | [📖 Read Case Study](./projects/01-flowpolis-insurance-saas.md) |
| **02** | **NexSpace** | **2D Realtime Virtual Office & Local AI**<br/>Gather-style spatial workspace with 15Hz authoritative multiplayer, LiveKit SFU/TURN & **PDPA s.26-compliant** local AI meeting notes | `Phaser 3` · `Colyseus` · `WebRTC` · `LiveKit SFU` · `coturn` · `Prisma` · `Whisper / Ollama` | [📖 Read Case Study](./projects/02-nex-space-virtual-office.md) |
| **03** | **NexSales** | **CRM, Omnichannel Commerce & Smart Payment**<br/>20-screen B2B/OEM/E-Commerce suite with **EMVCo CRC-16 PromptPay QR**, **3-layer OCR slip verification** & LINE OA bot | `Next.js 16` · `React 19` · `NestJS` · `TypeORM` · `PostgreSQL` · `Tesseract.js` · `Leaflet` · `LINE API` | [📖 Read Case Study](./projects/03-nex-sales-crm-omnichannel.md) |
| **04** | **NexSite** | **Dynamic CMS & Visual Page Builder**<br/>3-tier corporate website with `@dnd-kit` drag-and-drop builder, 50-step Undo/Redo, auto i18n scanner & **Dual-DB HR integration** | `Next.js SSR` · `React 18` · `Vite` · `Zustand` · `@dnd-kit` · `NestJS` · `PostgreSQL` · `Certbot SSL` | [📖 Read Case Study](./projects/04-nex-site-dynamic-cms.md) |

---

## 🧠 AI-Assisted "Sandwich Workflow" | กระบวนการพัฒนาร่วมกับ AI

Rather than unstructured code generation, I apply a disciplined **Sandwich Workflow** where human engineering judgment governs the top (architecture & database design) and bottom (security review, automated E2E verification & production deployment), while specialized AI agents operate within strict file-ownership boundaries in the middle:

```mermaid
flowchart LR
    S1["1. Domain & SRS Analysis<br/>(Developer + AI)"] --> S2["2. DB Schema & Architecture<br/>(Developer Led)"]
    S2 --> S3["3. Context & Guardrails<br/>(AGENTS.md / Ownership Map)"]
    S3 --> S4["4. Backend, Migrations & DTOs<br/>(Claude Code Led)"]
    S4 --> S5["5. Frontend UI & Browser Test<br/>(Antigravity Led)"]
    S5 --> S6["6. E2E Suite, Preflight & Deploy<br/>(Automated + Human Gate)"]
```

- **Single Source of Truth (`AGENTS.md` / `context.md`):** Enforces naming conventions, audit columns, numeric monetary types, RBAC/2FA guard stacks, and schema safety (`synchronize: false`).
- **Zero File Collisions:** Clear separation between Backend/Migrations (`services/`, `packages/`, `database/`) and Frontend/Visual Browser Verification (`apps/`), bridged via shared TypeScript DTO contracts and Git branches.
- **Human-in-the-Loop Red Zones:** All schema migrations, template DB clones, authentication/PDPA rules, and production deployments require manual review and passing automated E2E gates.

---

## 🛠️ Technical Skills | ทักษะทางเทคนิค

- **Back-End (Core & Modern):** `Java SE`, `Java Servlet`, `Spring Boot`, `NestJS (TypeScript)`, `Node.js`, `RESTful APIs`, `Colyseus (WebSocket)`
- **Front-End & Interactive UI:** `HTML5`, `CSS3`, `JavaScript`, `TypeScript`, `Next.js`, `React`, `Tailwind CSS`, `Bootstrap`, `JSP`, `JavaServer Faces (JSF)`, `Zustand`, `TanStack Query`, `Phaser 3`
- **Database & Data Engineering:** `Oracle SQL`, `Microsoft SQL Server` (`PIVOT`, `UNION`, Complex Reporting), `PostgreSQL` (Multi-Tenant, GIN FTS, Materialized Views), `Drizzle ORM`, `TypeORM`, `Prisma`, `Redis`
- **AI & DevOps Tooling:** `Claude Code`, `Google Antigravity`, `System & Database Prompt Engineering`, `Docker & Docker Compose`, `Nginx Reverse Proxy`, `GitHub Actions CI`, `Git / GitLab / SourceTree`, `Postman`, `iReport`

---

## 💼 Professional Experience | ประสบการณ์ทำงาน

- **Developer (Contract)** — *TECH BIZ CONVERGENCE CO., LTD.* (`Dec 2023 – Dec 2026`)  
  Enterprise web applications for automotive manufacturing (`Java SE`, `Servlet`, `JSF`, `JSP`), automated Excel reporting, complex `Oracle SQL` & `SQL Server` operations, and end-to-end AI-assisted full-stack platform engineering.
- **Java Programmer (Contract)** — *ICD Develop Co., Ltd.* (`Sep 2022 – Aug 2023`)  
  RESTful APIs and backend services for the Social Security System, optimized SQL queries, and operational reporting with `iReport`.
- **Programmer Developer (Internship)** — *Electronic Shell Company, Khon Kaen* (`Jun 2021 – Jul 2021`)  
  UI design and responsive web frontend implementation with `Vue.js` and `Next.js`.
- **Education** — *Khon Kaen University* (`2018 – 2021`)  
  Bachelor of Science in Computer Science, College of Computing.

---

## 🌐 Live Portfolio Website (GitHub Pages)

This repository includes a responsive, bilingual (**Thai / English**) interactive web portfolio in [`index.html`](./index.html) with Dark/Light themes and interactive project case-study modals—ready to view directly via **GitHub Pages**.
