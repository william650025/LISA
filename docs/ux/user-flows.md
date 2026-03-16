# LISA — User Flows

> Laboratory Information System MVP · Muji Style UX

---

## 系統入口流程

```mermaid
flowchart TD
    LAND[Landing Page] --> SELECT{選擇角色}
    SELECT -->|行政人員| ADMIN[Admin Dashboard]
    SELECT -->|醫檢師| TECH[Tech Dashboard]
    SELECT -->|客戶| CLIENT[Client Dashboard]

    style LAND fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style ADMIN fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style TECH fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style CLIENT fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
```

---

## 角色 A：行政人員 — 醫令開單流程

### 主要流程：新增醫令

```mermaid
flowchart TD
    A1[登入] --> A2[Admin Dashboard<br/>今日統計卡片]
    A2 --> A3[點擊「新增醫令」]
    A3 --> A4{病患選擇}
    A4 -->|搜尋既有| A5[輸入關鍵字搜尋<br/>姓名 / ID / 身分證]
    A4 -->|新建病患| A6[填寫病患基本資料<br/>姓名・生日・聯絡方式]
    A5 --> A7[確認病患]
    A6 --> A7
    A7 --> A8{選擇檢驗項目}
    A8 -->|套餐| A9[選擇檢驗套餐<br/>常規/進階/自訂]
    A8 -->|單項| A10[逐項勾選<br/>檢驗項目清單]
    A9 --> A11[填寫臨床資訊<br/>診斷・備註・急件標記]
    A10 --> A11
    A11 --> A12[確認送出<br/>預覽醫令摘要]
    A12 --> A13[醫令清單更新<br/>狀態：已建立]

    style A1 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style A2 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style A12 fill:#E8E0D0,stroke:#B8A88A,color:#5A5A5A
    style A13 fill:#E0EDE0,stroke:#A0C0A0,color:#5A5A5A
```

### 次要流程：醫令管理

```mermaid
flowchart TD
    M1[醫令列表] --> M2[篩選 / 搜尋<br/>日期・狀態・病患]
    M2 --> M3[查看醫令詳情]
    M3 --> M4[狀態追蹤<br/>已建立 → 檢體收到 → 檢驗中 → 已核發]
    M3 --> M5[列印醫令單]
    M3 --> M6[取消醫令<br/>僅限「已建立」狀態]

    style M1 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style M4 fill:#E8E0D0,stroke:#B8A88A,color:#5A5A5A
```

---

## 角色 B：醫檢師 — 檢驗與報告核發

### 主要流程：檢驗數值輸入與報告核發

```mermaid
flowchart TD
    B1[登入] --> B2[Tech Dashboard<br/>今日檢驗統計 + 急件警示]
    B2 --> B3[Worklist<br/>依優先順序排列]
    B3 --> B4[選擇檢體<br/>點擊 Sample ID]
    B4 --> B5[輸入檢驗數值]
    B5 --> B6{系統自動檢查<br/>參考範圍}
    B6 -->|數值正常| B7[初審確認]
    B6 -->|數值異常| B8[彈出異常值警告]
    B8 --> B9{確認或修改}
    B9 -->|確認數值正確| B10[填寫備註說明]
    B9 -->|修改數值| B5
    B10 --> B7
    B7 --> B11[送覆審]
    B11 --> B12{覆審結果}
    B12 -->|通過| B13[核發報告<br/>狀態：已核發]
    B12 -->|退回| B14[退回備註]
    B14 --> B5

    style B1 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style B2 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style B8 fill:#F0E0D0,stroke:#D4A070,color:#5A5A5A
    style B13 fill:#E0EDE0,stroke:#A0C0A0,color:#5A5A5A
```

### 異常值處理細節

```mermaid
flowchart TD
    E1[數值輸入完成] --> E2{比對參考範圍}
    E2 -->|Within Range| E3[綠色標記 ✓]
    E2 -->|Slightly Out| E4[黃色標記 ⚠<br/>輕微偏離]
    E2 -->|Critical| E5[紅色標記 ✕<br/>嚴重異常・彈出警告]
    E4 --> E6[可選：填寫備註]
    E5 --> E7[必填：異常原因備註]
    E6 --> E8[繼續流程]
    E7 --> E8

    style E3 fill:#E0EDE0,stroke:#A0C0A0,color:#5A5A5A
    style E4 fill:#F5F0D0,stroke:#D4C890,color:#5A5A5A
    style E5 fill:#F0D8D0,stroke:#D4908A,color:#5A5A5A
```

---

## 角色 C：客戶 — 報告查看

### 主要流程：查看報告

```mermaid
flowchart TD
    C1[登入] --> C2[Client Dashboard<br/>最新報告通知]
    C2 --> C3[報告列表]
    C3 --> C4[篩選<br/>日期範圍・報告類型]
    C4 --> C5[點擊報告]
    C5 --> C6[查看報告詳情<br/>檢驗結果表格]
    C6 --> C7[查看歷史趨勢圖<br/>同項目歷次數值折線圖]
    C6 --> C8[下載 PDF]
    C6 --> C9[列印報告]

    style C1 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style C2 fill:#F5F0E8,stroke:#D4C5A9,color:#5A5A5A
    style C6 fill:#E8E0D0,stroke:#B8A88A,color:#5A5A5A
```

---

## 狀態轉換總覽

```mermaid
stateDiagram-v2
    [*] --> 已建立 : 行政人員開單
    已建立 --> 檢體收到 : 檢體到達實驗室
    檢體收到 --> 檢驗中 : 醫檢師開始檢驗
    檢驗中 --> 待覆審 : 初審完成
    待覆審 --> 檢驗中 : 覆審退回
    待覆審 --> 已核發 : 覆審通過
    已核發 --> [*]
    已建立 --> 已取消 : 行政人員取消
    已取消 --> [*]
```
