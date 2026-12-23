# Kiss Quiet (凱斯克) × ROG 電競風格 5 頁企業官網架構

## 1. 品牌與視覺系統
- **風格定位**：ASUS ROG 電競視覺（深曜黑 `#040507`、ROG 熾紅 `#FF0033`、45° 幾何切角 `clip-path`、斜紋碳纖格線）結合 Cooler Master 企業級 Mega-Menu 導覽與搜尋架構。
- **官方品牌標誌**：使用新版透明去背 `assets/kissquiet-logo-dark.png`（POWERFUL GAMING PRODUCER）。
- **產品影像**：全數採用 `www.kissquiet.com.tw` 官方實機圖去背 PNG (`assets/cutouts/*.png`)，支援 `BG TONE`（黑紅電競 / 冷灰質感 / 極簡純白）即時底色切換。
- **聚焦核心產品線（已全面下架電腦機殼）**：僅保留 **電源供應器（PSU）** 與 **LED 節能照明** 兩大核心產品線。

## 2. 五大頁面與官方 Banner 配置
1. **首頁 (`index.html`)**
   - 頂部沿用官方原站 1800px 雙 Banner 輪播：`banner-psu3.jpg`（Silent G3 全系列）、`banner-aibarza.jpg`（Aibarza 1616W）、`banner-megab.jpg`（MEGA-B II）、`banner-psu2.jpg`（Silent GX3）。
   - 左右交錯旗艦區（Silent G3 雙色電源、LED 節能照明）、6 張精選產品網格（4 款 PSU + 2 款 LED）、PSU 瓦數計算機、公司簡介與新北市樹林區總部聯絡區塊。
2. **電源供應器內頁 (`psu.html`)**
   - 頂部整合 `banner-psu3.jpg` 與產品系譜副 Banner（`banner-aibarza.jpg`、`banner-psu2.jpg`、`banner-megab.jpg`），含 `BG TONE` 切換、電源專區篩選、規格彈窗與 PSU 瓦數計算機。
3. **LED 節能照明內頁 (`led.html`)**
   - 頂部整合 LED 官方視覺與工業/商業照明產品矩陣（IP66 紅外感應投光燈、13W 無線調光與 40 款燈具系列）。
4. **公司簡介內頁 (`about.html`)**
   - 整合公司簡介（涵蓋電競與工業雙棲電源與高效導熱 LED 技術、1999 台北起源、德國 ECO 理念）與官方企業認證／據點資訊（新北市樹林區佳園路三段550號）。
5. **聯絡與保固內頁 (`contact.html`)**
   - 提供新北市樹林區研發總部聯絡資訊、11 年 / 10 年保固登錄與 OEM/ODM 線上詢價表單。
