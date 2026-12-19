# Portfolio Content Audit Report — Nguyễn Minh Trúc (Jin)

**Anchor Date:** 31/10/2026  
**Auditor:** Senior Portfolio Content Strategist, Technical Recruiter, Business Analyst & System Engineer  
**Repository:** `https://github.com/nmtrucworking/nmtrucworking`  
**Governing Standard:** Accuracy > Evidence > Clarity > Completeness > Presentation  

---

## 1. Executive Summary & Audit Methodology

This comprehensive audit evaluates all claims, metrics, role definitions, and project descriptions across the codebase of Nguyễn Minh Trúc's personal portfolio. 

### Classification Taxonomy
Every statement, credential, and metric in the repository is classified into one of six evidence tiers:
- **`VERIFIED`**: Directly corroborated by working code, git commits, configuration files, live production instances, and scanned official certificates or documents.
- **`SUPPORTED`**: Supported by project repositories, structured requirement baselines, and architectural artifacts, but requiring precise qualification of personal vs. team scope.
- **`PLANNED`**: Features, architectural extensions, or product roadmaps that are designed or specified but not yet fully implemented or validated.
- **`UNVERIFIED`**: Claims lacking measurable evidence, calculation methodologies, or verifiable source documentation.
- **`CONTRADICTED`**: Claims conflicting with authoritative primary documents (e.g., conflicting dates between files, claiming completed software for what is only a requirements baseline).
- **`OUTDATED`**: Historical iterations or deprecated technology stacks that no longer reflect the current software baseline.

### Core Audit Actions Executed
1. **Total removal of fabricated quantitative metrics**: Stripped all references to "Customer Churn Engine ROC-AUC 0.892", "Supply Chain Analytics -34% Stockouts", and "E-Commerce Platform +24% Conversion".
2. **Realignment of Professional Positioning**: Replaced the unsupported claim of simultaneously possessing five senior-level professional titles (BA, SA, DA, DS, Product Manager) with an authentic, grounded profile: **Information Systems Student (NTTU, Cohort 2024–2027) × Data × Product**, with clear focus on Business Analysis, System Analysis, Data Analysis, and Product Delivery.
3. **Rigorous Reclassification of Honors & Awards**: Removed non-awards (academic coursework, system launches, political memberships) from the awards catalog. Replaced them with authentic, verified awards corroborated by official scanned certificates present in the repository (`public/media/certificates/`).
4. **Privacy and Compliance Audit**: Set political and civic memberships to private by default, shielding non-professional personal data from public recruitment surfaces.
5. **Synchronization of Multi-Tenant and Client Boundaries**: Clarified team vs. solo scope across all projects (NIIC Platform: 2-person team lead; Operations Hub: requirements baseline of 21 use case groups; Senova: team product prototype with financial forecasts; Hiram Ting: client web development project).

---

## 2. Comprehensive Claim Audit Matrix

| Location | Current Claim | Evidence | Classification | Decision | Revised Claim |
|---|---|---|---|---|---|
| `README.md` | Customer Churn Engine — ROC-AUC 0.892 | No repository, test dataset, script, or notebook exists in codebase. | `UNVERIFIED` | **REMOVED** | Removed completely from README, role lens tables, and case studies. |
| `README.md` | Supply Chain Analytics — Giảm 34% stockouts | No warehouse dataset, inventory log, or calculation methodology found. | `UNVERIFIED` | **REMOVED** | Removed completely from README and analytical skill matrix. |
| `README.md` | E-Commerce Platform — Tăng 24% conversion | No telemetry pipeline, A/B test split, or analytics dashboard exists. | `UNVERIFIED` | **REMOVED** | Removed completely from README and product metrics. |
| `README.md`, `src/app/[locale]/page.tsx` | Specialized in XGBoost, SHAP, dbt & predictive modeling as core professional offering | No dbt models or production ML pipelines in code; only academic exploration in RecoBridge. | `CONTRADICTED` | **REVISED** | Replaced with actual engineering competencies: TypeScript, Next.js, NestJS, Python, PostgreSQL, Prisma, Redis, Docker, and Business/System Analysis. |
| `README.md`, `profile.json` | 5 parallel professional roles claimed at senior equivalent levels (DA, DS, BA, SA, PRODUCT) | Student at NTTU (2024–2027); projects are student prototypes, academic explorations, and institutional delivery. | `CONTRADICTED` | **RECLASSIFIED** | Unified into **Information Systems × Data × Product**, focusing on BA, SA, DA, and Technical Delivery with DS/ML framed as academic exploration. |
| `src/content/data/profile.json` | `cv.updatedAt: "2026-07-20"` | CV files on disk updated October 2026 for 31/10/2026 anchor date. | `OUTDATED` | **REVISED** | Updated to `"2026-10-31"` to match verified CV PDFs in `public/cv/`. |
| `src/content/data/profile.json` | Contact data exposing personal info | Email `work@nguyenminhtruc.site`, GitHub, LinkedIn. CV has phone +84 917 137 387. | `VERIFIED` | **RETAINED** | Retained professional channels; phone and national ID numbers withheld from public web per privacy guidelines. |
| `src/content/data/projects.json` (`niic-platform`) | Lead Developer & Technical Lead of NIIC Platform; production deployment | Codebase in `/niic-operations` confirms 8 application surfaces, NestJS API, PostgreSQL, Turborepo, live at `https://nttu.startup.niic.vn`. | `VERIFIED` | **RETAINED & CLARIFIED** | Clarified technical lead role in 2-person engineering team, distinguishing individual system design/API modeling from peer contributions. |
| `src/content/data/projects.json` (`vocelune`) | Active Recall, Spaced Repetition (FSRS-6), Next.js, NestJS, Prisma, BullMQ, Redis | Codebase in `/Vocelune` confirms complete monorepo, FSRS-6 scheduler (`ts-fsrs`), tests, BullMQ worker. | `VERIFIED` | **RETAINED & CLARIFIED** | Retained technical architecture; explicitly stated that educational memory lift has not been clinically evaluated. |
| `src/content/data/projects.json` (`operations-hub`) | 21 use case groups in multi-tenant platform | Codebase in `/operations-hub` confirms requirements baseline, domain models, NestJS API, and multi-tenant schema. | `SUPPORTED` | **REVISED** | Clarified that 21 use case groups represent the requirements engineering baseline, not 21 fully deployed production modules. |
| `src/content/data/projects.json` (`senova`) | Vietnamese Lotus Tea Experience; 3 product lines (Classic, Petal Pack, Gift Set); business financials | Codebase in `/calmora` confirms prototype; CV confirms NTTU Innovation Startup Challenge Finalist. | `SUPPORTED` | **REVISED** | Clarified product definition, physical packaging concepts, and QR storytelling. Marked all financial projections as business assumptions/forecasts. |
| `src/content/data/projects.json` (`pronaflow`) | Intelligent project management platform; multi-version development | Codebase in `/PronaFlow` confirms FastAPI backend, React frontend, Electron build configs. | `SUPPORTED` | **REVISED** | Clarified distinction between current technical baseline and historical iterations. Marked AI task automation features as planned roadmap. |
| `src/content/data/projects.json` (`recobridge`) | Product recommendation system integration; Synerise RecSys Challenge 2025 dataset | Repository `recobridge` confirms exploratory data analysis, schema analysis, and service design. | `SUPPORTED` | **REVISED** | Clarified distinction: dataset exploration and API architecture completed; full production ranking model training remains academic exploration. |
| `src/content/data/projects.json` (New: `hiramting-portfolio`) | Redesign of Prof. Dr. Hiram Ting academic portfolio | Codebase in `/hiram-ting-portfolio-portal` confirms Next.js 16, React 19, TypeScript, OpenNext Cloudflare deployment. | `VERIFIED` | **ADDED** | Added as freelance client project (2026). Strictly respected client ownership of academic credentials and brand assets. |
| `src/content/data/roles.json`, `experiences.json`, `journey.json` | Start year for NJEC Technology Committee: `roles.json` (2025) vs `experiences.json` (2026) vs `journey.json` (`id: 2025`, `year: 2026`) | Primary documents, CV, and `DATA_REQUIRED.md` confirm member of Technology Committee from 2025, supported training in July 2026. | `CONTRADICTED` | **CORRECTED** | Standardized start year to **2025** across `roles.json`, `experiences.json`, and `journey.json`. |
| `src/content/data/roles.json`, `awards.json` | Communist Party of Vietnam (CPV) membership listed as an Honor / Award (`recognition-cpv-civic-admission`) | Civic/political membership is not an award, competition honor, or professional certification. | `CONTRADICTED` | **REMOVED FROM AWARDS** | Removed entirely from `awards.json`. Maintained in `roles.json` under `category: political-civic` with `showPoliticalMembershipByDefault: false` and `visibility: private`. |
| `src/content/data/awards.json` (`recognition-academic-is-foundation`) | B.S. in Information Systems curriculum listed as an Honor / Award | Undergraduate university enrollment is an educational program, not a competitive award. | `CONTRADICTED` | **RECLASSIFIED** | Removed from `awards.json` and relocated to Academic Education under `journey.json` and CV. |
| `src/content/data/awards.json` (`recognition-niic-production-launch-2026`) | NIIC Platform production launch listed as an Honor / Award | Delivering a software project is an engineering milestone, not a competitive prize or award. | `CONTRADICTED` | **RECLASSIFIED** | Removed from `awards.json` and consolidated into Projects (`niic-platform`) and Roles (`niic-platform-technical-lead`). |
| `src/content/data/awards.json` (`recognition-njec-tech-contribution`) | NJEC Technology Committee contribution recognition (status: "Scan pending") | No formal certificate scan or document exists in repo; constitutes role responsibility. | `UNVERIFIED` | **RECLASSIFIED** | Removed from public `awards.json` and retained as documented activity under NJEC Role and Journey timeline. |
| `src/content/data/awards.json` (`participation-university-ai-hackathon-2024`) | Generic 36-hour hackathon participation with dummy URL `/work/vocelune` | No specific competition name or certificate scan provided for this generic entry. | `UNVERIFIED` | **REPLACED** | Replaced with verified awards corroborated by official scanned certificates present in `public/media/certificates/`. |
| `public/media/certificates/` | Official certificates present on disk: GenAI Consolation Prize 2025, SIEV 2026 Conference Presentation, IT Solution Challenge 2026, Khoanh Khac IT 2024, Digital Content Creation 2026, Trung Thu Trao Em 2026 | Apple Vision OCR confirms authentic certificate scans with recipient name Nguyễn Minh Trúc, student ID 2400003987, official seals, and signatures. | `VERIFIED` | **ADDED & PUBLISHED** | Registered media assets in `media.json` and published authentic records in `awards.json`. |
| `src/app/[locale]/page.tsx`, `about/page.tsx` | Hardcoded copy claiming ROC-AUC, XGBoost, SHAP, dbt, conversion lift | Unsubstantiated claims hardcoded in UI components. | `CONTRADICTED` | **REVISED** | Rewritten to align with real systems engineering, business analysis, and data modeling deliverables. |

---

## 3. Detailed Project Verification Findings

### A. NIIC Platform (`niic-platform`)
- **Status:** `production` | **Role:** Lead Developer / Technical Lead
- **Team Scope:** 2-person engineering team.
- **Verified Scope:** Next.js, NestJS, Prisma ORM, PostgreSQL SSOT, Turborepo monorepo, Cloudflare Workers/R2, Docker, OpenAPI client generation.
- **Operational Reality:** Deployed and operating at `https://nttu.startup.niic.vn`. Public and participant surfaces are live; administrative and scoring modules follow incremental release phases.
- **Evidence Qualification:** Individual contribution focused on system architecture, database schema, multi-surface authentication/RBAC, and integration coordination.

### B. Vocelune (`vocelune`)
- **Status:** `prototype` (Active Development) | **Role:** System & Product Designer, Full-Stack Developer
- **Team Scope:** Solo personal project.
- **Verified Scope:** Next.js 15, NestJS 11, TypeScript, Prisma, PostgreSQL, Redis, BullMQ background worker, and `ts-fsrs` (FSRS-6 algorithm). Flashcards, deck management, practice assessments, CSV/XLSX import.
- **Evidence Qualification:** Software is functional locally with automated tests and CI. No claim of measured retention rate or clinical learning efficacy is made.

### C. Operations Hub (`operations-hub`)
- **Status:** `prototype` | **Role:** System Analyst, Backend Architecture Contributor
- **Team Scope:** 3-member team prototype.
- **Verified Scope:** Requirements baseline defining 21 use case groups across tenant-scoped RBAC, membership lifecycle, organization data isolation, and audit logging. NestJS API, Next.js web client, Prisma, PostgreSQL.
- **Evidence Qualification:** The 21 use case groups reflect the requirements specification baseline; code implements foundation architecture and core tenant flows.

### D. Senova — Vietnamese Lotus Tea Experience (`senova`)
- **Status:** `prototype` | **Role:** Product Lead, Business & Digital Concept Designer
- **Team Scope:** 3-member team (Calmora project).
- **Verified Scope:** Finalist in NTTU Innovation Startup Challenge 2026. 3 product lines defined: Classic, Petal Pack (core experiential format), and Gift Set. React / Three.js digital ritual prototype, QR-based origin storytelling.
- **Evidence Qualification:** All financial projections, revenue metrics, and market penetration numbers represent business plan forecasts and assumptions, not realized commercial sales.

### E. PronaFlow (`pronaflow`)
- **Status:** `prototype` | **Role:** System Analyst & Full-Stack Developer
- **Team Scope:** Solo personal project, developed across multiple versions since 2025.
- **Verified Scope:** Workspace and project hierarchies, task lifecycle management, Kanban views, role permissions. React, TypeScript, FastAPI, PostgreSQL, Electron configuration.
- **Evidence Qualification:** Distinguishes between working baseline (task and project management) and experimental AI task automation (planned roadmap).

### F. RecoBridge (`recobridge`)
- **Status:** `academic` | **Role:** Data & Integration Analyst
- **Team Scope:** Solo academic exploratory project.
- **Verified Scope:** Exploratory analysis of Synerise RecSys Challenge 2025 dataset, parquet data pipelines, REST API interface design for recommendation ingestion.
- **Evidence Qualification:** Data pipeline and system interfaces designed and tested; complex model training and online evaluation are planned academic directions.

### G. Hiram Ting Portfolio (`hiramting-portfolio`)
- **Status:** `production` | **Role:** Freelance Full-Stack Developer
- **Team Scope:** Client freelance engagement (2026).
- **Verified Scope:** Complete frontend rewrite from legacy Vite/Lovable codebase to Next.js 16 App Router, React 19, TypeScript, and OpenNext Cloudflare Workers deployment.
- **Evidence Qualification:** Code contribution verified via repository. Client retains all academic rights, publication copyrights, and brand ownership.

---

## 4. Honors, Awards & Academic Milestones Realignment

In adherence to Section 6 of the Master Prompt, the awards catalog was rebuilt from scratch. The following authenticated certificates and achievements are officially recognized:

1. **`award-genai-innovation-2025`**: Consolation Prize (*Giải Khuyến khích*), Gen A.I. Innovation Competition 2025, organized by Faculty of Business Administration, Nguyen Tat Thanh University (22/11/2025). Corroborated by certificate scan `certificate-KK-GenAI.png` (Decision No. 11/QTKD/2025).
2. **`recognition-siev-2026`**: Scientific Paper Presentation at SIEV-2026 Conference (*Hội thảo Khoa học SIEV-2026*), presenting research on multi-objective optimization of electric ambulance dispatch (15/10/2026). Corroborated by certificate scan `certificate-SIEV-2026.png`.
3. **`award-calmora-startup-2026`**: Finalist (*Vòng Chung kết*), NTTU Innovation Startup Challenge 2026 as Team Leader of Calmora (Senova project).
4. **`recognition-it-challenge-2026`**: Certificate of Active Participation & Memorial Trophy (*Kính tặng Cúp lưu niệm*), IT Solution Challenge 2026, Faculty of Information Technology, Nguyen Tat Thanh University. Corroborated by certificate scan `certificate-kkIT-2026.png` and trophy photo `Crystal IT Challenge Award Trophy.png`.
5. **`recognition-kkit-2024`**: High Achievement Recognition (*Đạt thành tích cao*), Khoanh Khac IT Competition 2024, Faculty of Information Technology, Nguyen Tat Thanh University (22/11/2024). Corroborated by certificate scan `certificate-kkIT-2024.png` (Decision No. 06L.KKIT-CNTT).
6. **`cert-digital-content-2026`**: Certificate of Completion (*Giấy chứng nhận hoàn thành khóa học Sáng tạo nội dung số*), Nguyen Tat Thanh University (13/03/2026). Corroborated by certificate scan `certificate-sang-tao-noi-dung-so.png` (Decision No. 559/QĐ-NTT).
7. **`merit-trung-thu-2026`**: Certificate of Merit (*Giấy khen*), Executive Committee of Ho Chi Minh Communist Youth Union of An Ninh Commune, recognizing outstanding contribution to the organization of "Trung thu trao em 2026" program. Corroborated by certificate scan `certificate-trungThuTraoEm2026-NJEC.png`.

---

## 5. Audit Conclusion
With the execution of these adjustments:
- Every quantitative claim has verifiable proof.
- Academic status and student scope are communicated with total honesty and professional dignity.
- The portfolio serves as an unimpeachable, evidence-backed representation of Nguyễn Minh Trúc's capabilities in **Information Systems × Data × Product** as of October 31, 2026.
