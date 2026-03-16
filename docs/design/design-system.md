# LISA Design System

> Muji Style — 日式有機極簡主義、禪意介面、自然蒸餾美學

---

## 1. 色彩系統（Light Mode）

### 基礎色

| Token | 色碼 | 用途 |
|-------|------|------|
| Cloud Dancer White | `#F5F0EB` | 主背景，帶細微霧面紙質感 |
| Soft Charcoal Grey | `#4A4A4A` | 主要文字色 |
| Natural Linen Grey | `#D4CFC9` | 輔助色、分隔線、次要邊框 |
| MUJI Red | `#C45C5C` | 僅用於危急值警報 |

### 色階

| 層級 | 色碼 | 用途 |
|------|------|------|
| `white` | `#FFFFFF` | 卡片背景、輸入框背景 |
| `cream` | `#FAF8F5` | 次要背景區塊 |
| `muji-white` | `#F5F0EB` | 頁面主背景 |
| `warm-grey-100` | `#EDEAE6` | Hover 背景、斑馬紋 |
| `warm-grey-200` | `#E2DFDB` | 禁用背景 |
| `linen` | `#D4CFC9` | 邊框、分隔線 |
| `warm-grey-400` | `#B0AAA3` | 佔位文字 |
| `warm-grey-500` | `#8C8680` | 次要文字、圖示 |
| `warm-grey-600` | `#6B6560` | 輔助文字 |
| `charcoal` | `#4A4A4A` | 主要文字 |
| `charcoal-dark` | `#333333` | 標題強調 |
| `ink` | `#1A1A1A` | 極少使用，最深色 |

### 狀態色

| 狀態 | 色碼 | 圓點色 | 文字色 | 用途 |
|------|------|--------|--------|------|
| Pending | `#D4A84B` | `#D4A84B` | `#8B6F2A` | 柔和琥珀，等待中 |
| In Progress | `#6B8EC4` | `#6B8EC4` | `#3D5A8A` | 淡靛藍，進行中 |
| Completed | `#7BA67D` | `#7BA67D` | `#4A6E4C` | 柔和苔綠，已完成 |
| Critical | `#C45C5C` | `#C45C5C` | `#C45C5C` | MUJI Red，危急值 |

### 功能色

| 用途 | 色碼 | 說明 |
|------|------|------|
| Success 背景 | `#F0F5F0` | 極淡苔綠底 |
| Warning 背景 | `#F8F4EB` | 極淡琥珀底 |
| Error 背景 | `#F8F0F0` | 極淡紅底 |
| Info 背景 | `#EFF3F8` | 極淡靛藍底 |

---

## 2. 字體排版

### 字體家族

```
主字體: 'Helvetica Neue', 'Noto Sans TC', sans-serif
等寬字體: 'SF Mono', 'Fira Code', monospace
```

### 字重

| 字重 | 值 | 用途 |
|------|------|------|
| Light | 300 | 標題（h1, h2, h3） |
| Regular | 400 | 內文、一般文字 |
| Medium | 500 | 強調文字、表頭、按鈕文字 |

### 大小階層

| 層級 | 大小 | 字重 | 行高 | 字距 | 用途 |
|------|------|------|------|------|------|
| h1 | 28px | Light (300) | 1.4 | 0.05em | 極少使用，僅大型標題 |
| h2 | 22px | Light (300) | 1.4 | 0.05em | 頁面標題 |
| h3 | 18px | Light (300) | 1.4 | 0.05em | 區塊標題 |
| body | 15px | Regular (400) | 1.8 | 0.02em | 內文 |
| small | 13px | Regular (400) | 1.8 | 0.02em | 輔助說明文字 |
| caption | 11px | Regular (400) | 1.6 | 0.03em | 標籤、時間戳記 |

### 排版原則

- 字距偏寬鬆，提升閱讀舒適度
- 行高偏大，段落之間保持充分空間
- 標題使用 Light 字重，呈現輕盈感
- 中文字體搭配 Noto Sans TC，確保中英混排和諧

---

## 3. 間距系統

### 基準單位

基準：**8px**

| Token | 值 | 用途 |
|-------|------|------|
| `space-1` | 8px | 最小間距，圖示與文字間距 |
| `space-2` | 16px | 元素內部間距 |
| `space-3` | 24px | 表單欄位間距 |
| `space-4` | 32px | 區塊內部間距 |
| `space-6` | 48px | 區塊之間間距 |
| `space-8` | 64px | 大區域間距 |
| `space-12` | 96px | 頁面區塊間距 |

### 留白原則

- 大量留白，元素之間保持呼吸感
- 內容區域左右 padding 至少 32px
- 卡片內部 padding 至少 24px
- 表格行高至少 48px
- 側邊欄與主內容區之間保持明確間距

---

## 4. 圓角

| 用途 | 圓角值 | 說明 |
|------|--------|------|
| 表格、輸入框 | 0px | 直角，乾淨俐落 |
| 按鈕、卡片 | 4px | 極小圓角 |
| 模態框（Modal） | 8px | 稍微柔化邊緣 |
| 圓形元素（頭像、狀態圓點） | 50% | 完整圓形 |

> Muji 風格偏好直角或極小圓角，避免過度圓潤的設計。

---

## 5. 陰影

### 原則

幾乎不使用陰影。層級區分優先使用：
1. 背景色微差（如 `#FFFFFF` 卡片在 `#F5F0EB` 背景上）
2. 極細邊框（1px `#D4CFC9`）
3. 留白與間距

### 如必須使用陰影

| 層級 | 值 | 用途 |
|------|------|------|
| `shadow-sm` | `0 1px 2px rgba(0,0,0,0.04)` | 浮動元素、下拉選單 |
| `shadow-md` | `0 2px 8px rgba(0,0,0,0.06)` | 模態框（僅此場景） |

---

## 6. 元件規範

### Button 按鈕

| 類型 | 背景 | 文字 | 邊框 | 用途 |
|------|------|------|------|------|
| Primary | `#4A4A4A` 炭灰 | `#FFFFFF` 白 | 無 | 主要操作 |
| Secondary | `#FFFFFF` 白 | `#4A4A4A` 炭灰 | 1px `#4A4A4A` | 次要操作 |
| Danger | `#C45C5C` MUJI Red | `#FFFFFF` 白 | 無 | 僅限危急操作 |
| Ghost | 透明 | `#4A4A4A` 炭灰 | 無 | 工具列、圖示按鈕 |

- 圓角：4px
- 無漸變
- Padding：12px 24px（一般）、8px 16px（小型）
- 字重：Medium (500)
- 字號：15px
- Hover：Primary 背景加深至 `#333333`，Secondary 背景變 `#FAF8F5`
- 禁用：opacity 0.4，cursor not-allowed
- Transition：background-color 200ms ease-out

### Input 輸入框

- **樣式**：下邊框式（bottom border only）或極細全邊框
- 邊框色：`#D4CFC9`
- 背景色：透明（無背景色）
- 圓角：0px
- Padding：8px 0（下邊框式）、8px 12px（全邊框式）
- Focus 狀態：邊框加深至 `#4A4A4A`，無 outline glow
- Placeholder 色：`#B0AAA3`
- Label 位於輸入框上方，字號 13px，色 `#6B6560`
- 錯誤狀態：邊框變 `#C45C5C`，錯誤訊息 13px MUJI Red

### Table 表格

- 無外框
- 僅使用極細水平分隔線：1px `#EDEAE6`
- 表頭：字重 Medium (500)，字號 13px，色 `#6B6560`，字距 0.05em
- 表格行高：48px
- Hover 行：背景 `#FAF8F5`
- 斑馬紋（可選）：奇數行 `#FFFFFF`，偶數行 `#FAF8F5`
- 無垂直分隔線

### Card 卡片

- 背景：`#FFFFFF`（在 `#F5F0EB` 主背景上）
- 邊框：無，或極細 1px `#EDEAE6`
- 圓角：4px
- 陰影：無
- 內部 padding：24px
- 元素之間：16px 間距
- 大量留白

### Status Badge 狀態標記

```
● Pending     (琥珀圓點 + 文字)
● In Progress (靛藍圓點 + 文字)
● Completed   (苔綠圓點 + 文字)
● Critical    (紅色圓點 + 文字)
```

- 圓點大小：8px
- 圓點與文字間距：8px
- 文字字號：13px
- 不使用填充色背景（no background pill）

### Sidebar Navigation 側邊導航

- 寬度：240px（展開）、64px（收合）
- 背景：`#FFFFFF` 或 `#FAF8F5`
- 圖示：細線條風格，20px
- 文字：15px Regular
- 項目 padding：12px 24px
- Active 狀態：文字加粗至 Medium (500)，左側 2px 炭灰色指示條
- Hover：文字色加深，無背景色變化
- 分隔線：1px `#EDEAE6`，用於分組

### Data Card 統計卡片

- 大數字：28px Light (300)，色 `#4A4A4A`
- 小標題：13px Regular，色 `#8C8680`
- 佈局：數字在上，標題在下
- 大量留白，padding 至少 24px
- 趨勢指示：小箭頭 + 數字，13px

---

## 7. 圖示

### 規範

- 圖示庫：FontAwesome（Light / Thin weight）
- 不使用 emoji
- 線條風格：細線條（1-1.5px stroke）

### 大小

| 場景 | 大小 |
|------|------|
| 內文中 | 16px |
| 導航列 | 20px |
| 標題旁 | 24px |

### 顏色

- 預設：`#8C8680`（warm-grey-500）
- Active / Hover：`#4A4A4A`（charcoal）
- Danger：`#C45C5C`（MUJI Red）

---

## 8. 動效

### 原則

- 極簡：僅 hover 狀態變化和頁面 transition
- 無花俏動畫、無彈跳、無滑入
- 自然、不引人注目

### 規範

| 屬性 | Duration | Easing |
|------|----------|--------|
| 背景色變化 | 200ms | ease-out |
| 邊框色變化 | 200ms | ease-out |
| 透明度變化 | 200ms | ease-out |
| 模態框出現 | 300ms | ease-out |
| 側邊欄展開收合 | 300ms | ease-out |

### CSS 預設

```css
* {
  transition-timing-function: ease-out;
}
```

---

## 9. 佈局

### 頁面結構

```
┌─────────────────────────────────────────┐
│  Top Bar (64px)                         │
├──────────┬──────────────────────────────┤
│          │                              │
│ Sidebar  │  Main Content Area           │
│ (240px)  │  (padding: 32px)             │
│          │                              │
│          │                              │
│          │                              │
└──────────┴──────────────────────────────┘
```

- Top Bar：高度 64px，背景 `#FFFFFF`，底部 1px 分隔線
- Sidebar：寬度 240px，背景 `#FFFFFF` 或 `#FAF8F5`
- Main Content：背景 `#F5F0EB`，padding 32px
- 最大內容寬度：1200px（置中）

### 響應式斷點

| 斷點 | 寬度 | 行為 |
|------|------|------|
| Desktop | ≥ 1280px | 完整佈局 |
| Tablet | 768px – 1279px | 側邊欄收合為圖示 |
| Mobile | < 768px | 側邊欄隱藏，漢堡選單 |

---

## 10. 設計哲學

> 「少即是多，留白即是語言。」

1. **減法設計**：移除所有非必要的裝飾元素
2. **自然材質感**：色彩取自天然素材——米紙、亞麻、木炭、苔蘚
3. **呼吸感**：元素之間保持充分空間，不擁擠
4. **安靜介面**：介面不應大聲喊叫，而是安靜地等待使用者
5. **功能即美學**：每個元素都有存在的理由，無裝飾性設計
6. **一致性**：所有頁面遵循相同的視覺語言，無例外
