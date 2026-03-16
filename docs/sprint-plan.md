# LISA — Sprint 規劃文件

> **專案**: LISA — Laboratory Information System (MVP)
> **類型**: 純前端 Demo（Vue 3 + Vite + Tailwind CSS + Vue Router + Pinia）
> **UI 風格**: Muji Style（日式極簡、禪意、自然蒸餾美學）
> **建立日期**: 2026-03-16
> **規劃者**: Noah (Sprint Prioritizer)

---

## 一、功能拆解 — User Stories & Tasks

### 優先級定義
| 等級 | 說明 |
|------|------|
| **P0** | 必須完成，MVP 核心功能 |
| **P1** | 重要但可延後，完整體驗所需 |
| **P2** | 錦上添花，優化 / 細節 |

### 複雜度定義
| 等級 | 估算工時 |
|------|----------|
| **S** | ≤ 2hr |
| **M** | 2–4hr |
| **L** | 4–8hr |
| **XL** | 8hr+ |

---

### A. 共用基礎

| ID | Task | 優先級 | 複雜度 | 說明 |
|----|------|--------|--------|------|
| A-01 | 專案初始化（Vite + Vue 3 + Tailwind + Router + Pinia） | P0 | M | scaffold、依賴安裝、目錄結構 |
| A-02 | Design System / Token 定義 | P0 | L | Muji 色彩、字型、spacing、圓角、陰影 token |
| A-03 | 共用 Layout 元件（Sidebar + Header + Content） | P0 | M | 三角色共用 shell，含角色切換 |
| A-04 | 共用 UI 元件庫（Button, Input, Table, Badge, Modal, Card） | P0 | L | 符合 Muji Style 的基礎元件 |
| A-05 | Mock Data 架構與 Store 設計 | P0 | L | Pinia stores + mock JSON（病患、醫令、檢驗項目、報告） |
| A-06 | Vue Router 路由配置（含 role-based guard） | P0 | M | 三角色各自路由 + 首頁導航 |
| A-07 | FontAwesome Icon 整合 | P0 | S | 安裝 + 全域註冊常用 icon |
| A-08 | 響應式斷點與 Mobile Layout | P1 | M | Tailwind breakpoints + 行動版選單 |
| A-09 | 頁面轉場動畫 | P2 | M | Vue Transition 路由切換動畫 |
| A-10 | Dark Mode 支援 | P2 | M | Tailwind dark mode toggle |

---

### B. 行政人員（Admin）

| ID | Task | 優先級 | 複雜度 | 說明 |
|----|------|--------|--------|------|
| B-01 | 病患資訊管理頁面（列表 + 搜尋） | P0 | M | 病患清單 table、搜尋篩選 |
| B-02 | 病患詳情 / 新增 / 編輯表單 | P0 | L | 完整病患資料表單（姓名、生日、ID、聯絡方式） |
| B-03 | 檢驗項目目錄瀏覽 | P0 | M | 可選擇的檢驗項目清單（分類、搜尋） |
| B-04 | 開立檢驗醫令表單 | P0 | L | 選擇病患 → 選擇檢驗項目 → 填寫備註 → 送出 |
| B-05 | 醫令清單頁面（含狀態篩選） | P0 | M | 醫令列表 table，按狀態（待處理/進行中/已完成）篩選 |
| B-06 | 醫令詳情頁 | P1 | M | 單一醫令完整資訊 + 狀態歷程 |
| B-07 | 行政儀表板（Dashboard） | P1 | L | 今日統計卡片（醫令數、待處理、已完成） |
| B-08 | 醫令批次操作 | P2 | M | 多選醫令、批次更改狀態 |

---

### C. 醫檢師（Lab Technician）

| ID | Task | 優先級 | 複雜度 | 說明 |
|----|------|--------|--------|------|
| C-01 | 工作清單（Worklist）頁面 | P0 | L | 待處理醫令列表，按優先序/時間排序 |
| C-02 | 檢驗數值輸入表單 | P0 | XL | 依檢驗項目動態欄位、數值輸入、單位顯示 |
| C-03 | 異常值自動標記 | P0 | M | 數值超出正常範圍自動高亮 + Badge |
| C-04 | 報告預覽頁面 | P0 | L | 檢驗報告排版預覽（列印友善格式） |
| C-05 | 報告審核 / 簽核流程 | P0 | L | 審核 → 簽核兩階段，狀態流轉 |
| C-06 | 醫檢師儀表板 | P1 | L | 今日工作統計、待審核數、已完成數 |
| C-07 | 歷史報告查詢 | P1 | M | 依病患/日期/項目搜尋過往報告 |
| C-08 | 檢驗結果備註功能 | P1 | S | 為每筆結果添加技術備註 |
| C-09 | QC 品管記錄頁（假資料展示） | P2 | M | 品管圖表 placeholder |

---

### D. 客戶（Client / Patient）

| ID | Task | 優先級 | 複雜度 | 說明 |
|----|------|--------|--------|------|
| D-01 | 報告列表頁面 | P0 | M | 客戶可見的已完成報告清單 |
| D-02 | 報告詳情頁面 | P0 | L | 完整檢驗結果、正常範圍對照、異常標記 |
| D-03 | 報告搜尋功能 | P0 | M | 依日期範圍、檢驗類型篩選 |
| D-04 | 歷史趨勢圖表 | P1 | L | 同一檢驗項目歷次結果折線圖（Chart.js / ECharts） |
| D-05 | 客戶儀表板 | P1 | M | 最近報告、異常提醒摘要 |
| D-06 | 報告 PDF 下載（模擬） | P2 | M | 觸發下載模擬 PDF |
| D-07 | 通知中心（模擬） | P2 | S | 新報告通知列表 |

---

## 二、Sprint 劃分

### Sprint 1：基礎建設 + 骨架頁面（約 5 個工作天）

**目標**: 專案跑起來、Design System 到位、三角色骨架頁面可導覽

| ID | Task | 負責人 | 複雜度 |
|----|------|--------|--------|
| A-01 | 專案初始化 | Ryan (DevOps) | M |
| A-02 | Design System / Token 定義 | Aria (UI Design) + Luna (UX) | L |
| A-03 | 共用 Layout 元件 | Emily (Frontend) | M |
| A-04 | 共用 UI 元件庫 | Emily (Frontend) + Oliver (Senior Dev) | L |
| A-05 | Mock Data 架構與 Store | Marcus (Architecture) | L |
| A-06 | Vue Router 路由配置 | Oliver (Senior Dev) | M |
| A-07 | FontAwesome Icon 整合 | Emily (Frontend) | S |
| B-01 | 病患資訊列表（骨架） | Emily (Frontend) | M |
| B-03 | 檢驗項目目錄（骨架） | Oliver (Senior Dev) | M |
| C-01 | Worklist 頁面（骨架） | Oliver (Senior Dev) | L |
| D-01 | 報告列表頁面（骨架） | Emily (Frontend) | M |

**Sprint 1 驗收標準**:
- [x] `npm run dev` 可啟動，無錯誤
- [x] Tailwind + Muji Design Token 生效
- [x] 三角色可透過 sidebar 切換
- [x] 所有骨架頁面可導覽，含 mock data 渲染
- [x] 共用元件 Storybook-like 展示（或獨立頁面）
- [x] Code Review by Daniel ✅

---

### Sprint 2：核心功能實作（約 5 個工作天）

**目標**: 三角色完整 CRUD 流程可操作、報告審核簽核可走完

| ID | Task | 負責人 | 複雜度 |
|----|------|--------|--------|
| B-02 | 病患新增/編輯表單 | Emily (Frontend) | L |
| B-04 | 開立檢驗醫令表單 | Oliver (Senior Dev) | L |
| B-05 | 醫令清單（含狀態篩選） | Emily (Frontend) | M |
| B-06 | 醫令詳情頁 | Emily (Frontend) | M |
| B-07 | 行政儀表板 | Oliver (Senior Dev) | L |
| C-02 | 檢驗數值輸入表單 | Oliver (Senior Dev) | XL |
| C-03 | 異常值自動標記 | Marcus (Architecture) | M |
| C-04 | 報告預覽頁面 | Emily (Frontend) | L |
| C-05 | 報告審核/簽核流程 | Oliver (Senior Dev) + Marcus (Architecture) | L |
| C-06 | 醫檢師儀表板 | Emily (Frontend) | L |
| D-02 | 報告詳情頁面 | Emily (Frontend) | L |
| D-03 | 報告搜尋功能 | Oliver (Senior Dev) | M |
| D-04 | 歷史趨勢圖表 | Oliver (Senior Dev) | L |
| D-05 | 客戶儀表板 | Emily (Frontend) | M |

**Sprint 2 驗收標準**:
- [x] 行政人員：可新增病患 → 開立醫令 → 查看清單，完整流程
- [x] 醫檢師：可從 Worklist 接單 → 輸入數值 → 異常標記 → 審核簽核
- [x] 客戶：可查看報告 → 搜尋 → 查看趨勢圖
- [x] 所有狀態流轉正確（待處理 → 進行中 → 已完成 → 已簽核）
- [x] Code Review by Daniel ✅
- [x] QA by Sophie ✅

---

### Sprint 3：優化與收尾（約 3 個工作天）

**目標**: UI 細節打磨、動畫、響應式、剩餘 P1/P2 功能

| ID | Task | 負責人 | 複雜度 |
|----|------|--------|--------|
| A-08 | 響應式 Mobile Layout | Emily (Frontend) | M |
| A-09 | 頁面轉場動畫 | Emily (Frontend) | M |
| A-10 | Dark Mode | Oliver (Senior Dev) | M |
| B-08 | 醫令批次操作 | Oliver (Senior Dev) | M |
| C-07 | 歷史報告查詢 | Emily (Frontend) | M |
| C-08 | 檢驗結果備註 | Emily (Frontend) | S |
| C-09 | QC 品管記錄頁 | Oliver (Senior Dev) | M |
| D-06 | 報告 PDF 下載（模擬） | Oliver (Senior Dev) | M |
| D-07 | 通知中心（模擬） | Emily (Frontend) | S |
| — | E2E 完整流程驗收 | Victor (E2E) | L |
| — | 安全性檢查（XSS、路由守衛） | Kurt (Security) | M |
| — | 內容文案校對 | Claire (Content) | S |

**Sprint 3 驗收標準**:
- [x] 手機版可正常使用
- [x] 轉場動畫流暢
- [x] 所有 P0/P1 功能完成
- [x] E2E 全流程驗收通過 by Victor ✅
- [x] 安全檢查通過 by Kurt ✅
- [x] Final Code Review by Daniel ✅

---

## 三、團隊任務分配總覽

| 成員 | 角色 | 主要負責 | Sprint |
|------|------|----------|--------|
| **Marcus** | Architecture | Mock Data 架構、Store 設計、異常值邏輯、審核流程設計 | S1–S2 |
| **Emily** | Frontend | 共用元件、Layout、大部分頁面 UI 實作 | S1–S3 |
| **Oliver** | Senior Dev | 路由、複雜表單（醫令/檢驗輸入）、圖表、Dark Mode | S1–S3 |
| **Luna** | UX | UX Flow 設計、三角色操作流程、Wireframe | S1 |
| **Aria** | UI Design | Muji Design System、色彩/字型 Token、元件視覺規範 | S1 |
| **Ryan** | DevOps | 專案 scaffold、CI/CD、部署（GitHub Pages / Vercel） | S1, S3 |
| **Daniel** | Code Review | 每個 Sprint 結束進行 Code Review | S1–S3 |
| **Sophie** | QA | Sprint 2 功能測試、邊界情境驗證 | S2–S3 |
| **Victor** | E2E | Sprint 3 端到端全流程驗收 | S3 |
| **Kurt** | Security | 路由守衛、XSS 防護檢查 | S3 |
| **Claire** | Content | UI 文案、標籤、提示訊息校對 | S3 |
| **Mia** | Growth | MVP 完成後的展示策略建議（Optional） | Post-S3 |

---

## 四、依賴關係圖

```
Sprint 1 — 基礎建設
═══════════════════════════════════════════════════════════

[A-01 專案初始化] ──────────────────────┐
       │                                │
       ▼                                ▼
[A-07 Icon 整合]              [A-02 Design System]
                                        │
       ┌────────────────────────────────┤
       ▼                                ▼
[A-03 Layout 元件]              [A-04 UI 元件庫]
       │                                │
       └──────────┬─────────────────────┘
                  ▼
           [A-06 路由配置] ◄── [A-05 Mock Data/Store]
                  │
       ┌──────────┼──────────────┐
       ▼          ▼              ▼
 [B-01 病患列表] [C-01 Worklist] [D-01 報告列表]
 [B-03 檢驗目錄]

★ 可平行:
  - A-02 (Aria/Luna) ∥ A-05 (Marcus) ∥ A-07 (Emily) — 互不依賴
  - A-03 ∥ A-04 — 都依賴 A-02，但彼此可平行
  - B-01 ∥ C-01 ∥ D-01 — 骨架頁面互不依賴


Sprint 2 — 功能實作
═══════════════════════════════════════════════════════════

[B-01 病患列表] ──► [B-02 病患表單] ──► [B-04 開立醫令]
                                              │
                                              ▼
                                     [B-05 醫令清單] ──► [B-06 醫令詳情]
                                              │
                                              ▼
                                     [B-07 行政儀表板]

[C-01 Worklist] ──► [C-02 數值輸入] ──► [C-03 異常標記]
                          │
                          ▼
                    [C-04 報告預覽] ──► [C-05 審核簽核]
                                              │
                                              ▼
                                     [C-06 醫檢師儀表板]

[D-01 報告列表] ──► [D-02 報告詳情] ──► [D-03 搜尋功能]
                          │
                          ▼
                    [D-04 趨勢圖表]
                    [D-05 客戶儀表板]

★ 可平行:
  - 行政線 (B-*) ∥ 醫檢師線 (C-*) ∥ 客戶線 (D-*) — 三條線完全平行
  - Emily 負責行政 + 客戶頁面，Oliver 負責醫檢師 + 複雜元件
  - Marcus 專注 Store 邏輯與異常值演算法


Sprint 3 — 優化收尾
═══════════════════════════════════════════════════════════

[S2 全部完成]
       │
       ├──► [A-08 響應式] ∥ [A-09 動畫] ∥ [A-10 Dark Mode]
       ├──► [B-08 批次操作] ∥ [C-07 歷史查詢] ∥ [D-06 PDF] ∥ [D-07 通知]
       │
       ▼
[Daniel Code Review] ──► [Sophie QA] ──► [Victor E2E]
                                              │
                                     [Kurt Security Check]
                                              │
                                     [Claire 文案校對]

★ 可平行:
  - 所有 P1/P2 功能互不依賴，可全部平行
  - QA 與 Security 可部分平行
```

---

## 五、風險與備註

| 風險 | 影響 | 緩解措施 |
|------|------|----------|
| Design System 延遲 | 阻塞所有 UI 開發 | Aria + Luna 在 Sprint 1 第一天優先產出 |
| 檢驗數值輸入表單複雜度高 (XL) | Sprint 2 瓶頸 | Oliver 專注此任務，Emily 分擔其他頁面 |
| Mock Data 結構設計不當 | 需要大量重構 | Marcus 在 Sprint 1 前期確定 schema，提前 review |
| 圖表套件整合 | 可能耗時 | 預留 buffer，必要時簡化為靜態圖 |

---

## 六、時程總覽

```
Week 1 (Day 1-5)  ████████████████████  Sprint 1：基礎 + 骨架
Week 2 (Day 6-10) ████████████████████  Sprint 2：功能實作
Week 3 (Day 11-13)████████████          Sprint 3：優化 + 驗收
```

**預估總工期**: 13 個工作天（約 2.5 週）

---

*本文件由 Noah (Sprint Prioritizer) 產出，供 Elon (Tech Lead) 審核後分派執行。*
