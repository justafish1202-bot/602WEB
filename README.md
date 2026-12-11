# 602 實驗室網站（初版）

## 怎麼預覽
1. 用 VS Code 開啟整個 `602web` 資料夾
2. 在 `index.html` 按右鍵 →「Open with Live Server」

## 怎麼修改
- 畫面上所有 **【 】** 括起來的文字都是待填內容，直接改掉即可（可用 VS Code 的「在檔案中搜尋」找 `【`）。
- 導覽列和頁尾在每個 .html 都有一份，修改時要每頁一起改（VS Code 可用「在檔案中取代」一次改完）。
- 顏色、字型：改 `css/style.css` 最上方的 `:root`。

## 照片放哪裡
| 內容 | 資料夾 |
|---|---|
| 教授照片 | `images/professors/` |
| 成員照片 | `images/members/` |
| 活動照片 | `images/activities/` |

放好後，把 html 裡對應的 `placeholder.svg` 改成你的檔名（例如 `images/members/wang.jpg`）。
建議照片先縮到寬 800px 以內，網頁會比較快。

## 新增資料
- 最新消息：`index.html` 的 `news-list` 裡複製一行 `<li>`
- 成員：`members.html` 複製一整段 `<div class="card member-card">`
- 論文：`publications.html` 對應年份裡複製一行 `<li>`，`data-type` 填 `journal` 或 `conference`
- 活動：`activities.html` 複製一整段 `<figure class="card activity-card">`
- 地圖：`contact.html` 依註解換掉 iframe 的網址

## 風格說明（第二版）
- 深色宇宙風：近黑底、藍青光暈、顆粒質感、星球與軌道、斜體襯線強調字
- 主要顏色在 `css/style.css` 最上方：`--blue`（電光藍）、`--cyan`（青色光）、`--sky`（淺藍文字）
- 英文斜體字型（Instrument Serif）從 Google Fonts 載入，需要連網；離線時會自動改用 Georgia
- 首頁的數字區塊（15+、60+、10yrs）請換成實驗室的真實數字
