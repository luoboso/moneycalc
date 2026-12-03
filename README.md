# MoneyCalc 台灣理財試算中心（子路徑集中 SEO 架構）

採用 **Subfolder（子路徑）** 集中網域權重架構，將台灣上班族與投資人最常用的三大純前端財稅計算機整合於同一網站，並透過全站導覽列、麵包屑（`BreadcrumbList`）、站內延伸工具卡片與 `sitemap.xml` 互相導流。

## 網站子路徑架構一覽

| 工具頁面 | 目錄結構 | 線上網址（GitHub Pages） |
| :--- | :--- | :--- |
| **首頁（工具總覽）** | `/index.html` | https://luoboso.github.io/moneycalc/ |
| **薪資勞健保計算機** | `/salary/index.html` | https://luoboso.github.io/moneycalc/salary/ |
| **ETF 配息與二代健保試算** | `/etf-dividend/index.html` | https://luoboso.github.io/moneycalc/etf-dividend/ |
| **台股手續費與損益試算** | `/stock-fee/index.html` | https://luoboso.github.io/moneycalc/stock-fee/ |
| **SEO 索引檔** | `/sitemap.xml`、`/robots.txt` | https://luoboso.github.io/moneycalc/sitemap.xml |

## 架構與技術亮點

- **零建置純前端**：每一頁皆為獨立 `index.html`（Tailwind CSS CDN + Vanilla JS），可直接部署於 GitHub Pages 或 Cloudflare Pages。
- **跨網域彈性**：全站內部連結均使用相對路徑（`./salary/`、`../etf-dividend/`、`../stock-fee/`），未來綁定自訂主網域（例如 `https://yourdomain.tw/`）時，僅需批次取代 `canonical`、`og:url`、JSON-LD 與 `sitemap.xml` 的網域前綴即可無痛切換。
- **法規參數獨立集中**：各計算機 `<script>` 頂端皆抽離獨立設定常數（`CONFIG_2027`、`CONFIG_ETF_2027`、`CONFIG_STOCK_2027`），方便每年依最新法規微調。
- **完整 SEO & AdSense 結構**：每頁皆具備獨立 `<title>`、`description`、`canonical`、Open Graph、JSON-LD（`WebApplication` + `FAQPage` + `BreadcrumbList`）、Zero-CLS 廣告預留框（`<!-- AdSense Slot -->`）與合規政策彈窗。
