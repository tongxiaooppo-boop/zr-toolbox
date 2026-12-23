# zr-toolbox 交接檔

## 待辦（2026-12-24 做，使用者 12-23 說「紀錄，明天再弄」）

- **離線檔下載到一半被打斷，會少檔**（原本就有，不是改版造成）。
  - 現象：新版 service worker 安裝中途關掉瀏覽器或斷網，之後離線開部分頁面沒有樣式或打不開。12-23 實測缺 69／209 個檔；全新安裝且停留 20 秒則一個都不缺。有網路時正常，缺的頁連網開過會補存。
  - 位置：`sw.js` 的 `install` 用 `Promise.allSettled`，個別檔案失敗也算安裝完成；`activate` 接著刪掉舊快取。
  - 建議修法（還沒做）：全部下載完才換掉舊快取；沒下載完就繼續用舊的離線檔，下次開啟再補缺的。要避免單一檔案一直失敗就永遠不更新。
  - 驗證：`D:/g/claude/tmp/zr-toolbox-preview/off.mjs <瀏覽器資料夾> [停留秒數]` 會列出缺幾個檔並離線開三頁；同目錄的 `upg-profile` 是現成的缺檔狀態。修好後「中途關掉再重開」與「全新安裝」都要缺 0。
  - 測更新時注意：GitHub Pages 有 10 分鐘瀏覽器暫存，發布後馬上重開看到舊畫面是正常的。
  - 發布前要先問使用者（「直接發布」這題還沒回答）。

## 2026-12-23

- **全站改版「存摺」風格**（使用者從四種樣稿選 A；取代 Neo-brutalism）。規則寫在 `css/app.css` 後半「存摺風格」那段開頭：
  - 整頁一個底色，段落用細線分開，不放卡片框、不放陰影。
  - 深藍色塊只給頁首和**第一個答案**（`.result > .explain:first-child`）；其他答案往下一條條列，要注意的數字（warn）用淺金底標出。
  - 金色只給主按鈕、頁首底線、連結底線。線圖第一條線用 `--gold-line`（對比較夠），深色模式第 3 條線改橘色。
  - 頁首滿版用 `border-image` 做，不要改回 `100vmax` 的偽元素，會讓電腦版可以左右捲。
- 新手路線改成直排，內容展開在按的那一步下面。句子裡的連結不再把標點擠到下一行。線圖 x 軸刻度太近時自動略過前一個（`components.js` 的 `xLabels`）。
- **首頁主圖全新重畫**（Codex sol，任務書 `collab/to-codex-hero.md`）；舊圖拿金幣的左手畫成右手。
- `scripts/check-ui.mjs` 改成檢查新風格。驗收：tests 223、smoke 31 全過；33 頁在 390／340／1280 寬、淺色與深色都量過點擊大小與對比。
- 預覽與量測腳本：`D:/g/claude/tmp/zr-toolbox-preview`（`measure.mjs` 量測、`states.mjs` 截算完後的畫面、`upg.mjs` 驗證舊版換新版）。

## 2026-12-22

- **㉛ 第二支短片「你的 100 萬，還剩幾箱？」**：`film/shop.html`（83 秒、2.9 MB，雜貨店版），由 `D:\ok\money-anim\shop` 的 `node build.mjs --zr` 產生；有扣物價，跟頁面圖表同口徑。
- **短片換成「0050 雲霄飛車」**（使用者看過後要求上線）：`film/coaster.html`（103 秒、3.4 MB），由 `D:\ok\money-anim\coaster` 的 `node build.mjs --zr` 產生。金額從 2003-06 起、含息、**沒扣物價**，跟頁面圖表（有扣物價）口徑不同，頁面已註明。首頁按鈕、㉛ 封面圖一起換。舊短片 `film/money.html` 留檔、沒有連結；它有一句字幕「2011 年，終於超過 100 萬」不準（實際 2010-11），要再用得先改。下面寫到舊短片的條目是換之前的紀錄。

- **㉛ 錢放著不動會怎樣（新頁 whyinvest，FRAMEWORK v5.17）**：75 秒 3D 短片「你的 100 萬正在沉下去」＋圖表。放在新手路線第 3 步的第一個（㉛ → ⑦ → ㉙），首頁大圖下面多一顆短片按鈕。
- 短片 `film/money.html`（2.7 MB 單檔）與月資料 `js/data/whyinvest-data.js` 都由 `D:\ok\money-anim` 的 `node build.mjs --zr` 產生，不要手改；短片不進 PRECACHE，看過才存。
- 圖表比現金、定存、台灣房價、黃金、0050（使用者要求加黃金和房價）。整頁只有一張圖「0050 對比其他」，可切換 2000／2003／2008／2020 起點（使用者指定只留這張）；2000 年起點沒有房價。資料：財政部、聯準會、央行、主計總處、FinMind、世界銀行金價（匯率用聯準會 H.10）、信義房價指數；到 2026-10，更新要重抓，沒有自動更新。
- 文字裡的數字由 `tests/whyinvest.test.js` 對資料檢查。
- ㉛ 的四張表用新樣式 `.num-table`（手機也是並排小表，不拆成卡片；使用者嫌直排太空）。首頁大圖改完整顯示，不再裁上下。

## 2026-11-27 下午

- **審查低優先四條全修**（使用者選「4 條都修」；FRAMEWORK v5.16）：
  - ③ 定期配比：`rebalancePlan` 的 `due` 遇週六日延到週一（新增 `nextWeekday`、回傳 `calendarDue`）；頁面「到期了嗎」顯示原日期與延後日；國定假日沒資料不處理，頁尾註明。
  - ⑥ 正二不是兩倍：`simulateDaily` 不再擋單日 >+100%（只擋 ≤−100%），趨勢情境天數少、總漲幅大也能算。
  - ⑪ 舊 `betaPlan`：淨資產 ≤0 只擋淨資產口徑，總資產口徑照算（頁面用的 `balancePlan` 本來就沒問題）。
  - ㉚ 買賣次數：`runBacktest` 每個 series 加 `orders`（第一天之後的成交筆數，配回「不用調整」不算）；`longrun-update.mjs` 改用它，用同一結束日 2026-11-25 重產 `js/data/longrun.js`，其他欄位逐一比對完全相同，只有 532 季配 40→80；頁面表下加一行說明。
- `00-風格與角色.md` 配色改成新配色（不用綠）；舊圖不重生（使用者定）。之後任務書不用再寫「配色覆蓋」。
- ㉑ loans「還查不清楚的地方」17 條改成預設收合（`<details>`），不配圖。
- **補圖第三批完成**（Codex 照 `collab/to-codex-figures3.md` v1 做；Opus 驗收：diff 只有指定插入、PROOF OK、4 張圖逐字核對一致無綠色、tests 218、smoke 30）：㉓ fund 節一張（申購贖回／買權賣權／到期日）、㉓ `leveraged-sign` 詞條前一張（買正2／融資／借券各要多做什麼，新增 `TERM_FIGS`）、㉒「先弄懂再碰」「新手不建議」兩層各一張（新增 `LEVEL_FIGS`）。
- tests 218、smoke 30。**已全部 push**（5711b6d）。
- 其他待辦不變：115 基本生活費、Actions 每月更新按鈕（延後）。「最長無圖段」量測腳本還沒重寫，補圖回來後要量再寫（scratchpad）。

## 2026-11-27

- `img/yearcheck/giveback.svg`（㉘㉚ 共用）改全站配色：報酬＝`--ok` 紅橘、回吐＝`--bad` 藍灰（原琥珀跟紅橘太像）、主線＝`--brand` 深海軍藍，深色模式同步。tests 212。
- 115 年度基本生活費 11/27 查仍未公告（中央社 11/27 報的是 114 年度 21.3 萬；外界估 115 年度約 22 萬），`TAX_YEARS[115]` 不動，之後再查。
- 已確認不必做：「R11 第四節舊壓力測試」只在調研文件，頁面沒有引用。
- **全站審查（terra 13 組一次問答，Opus 逐條核實）**：約 55 條，一半是 Infinity／1e308 極端輸入（不處理）。成立的：
  - Opus 修 core：⑯ 估價——不能用的方法（股利 0、EPS／淨值 ≤0）不再強迫填倍數；⑲ 退休——`needPool` 改逐月缺口折現（其他收入不隨通膨，舊式範例少算 75 萬：8,777,360→9,525,118），加 `lastGap`，頁面「夠不夠」改看 pool vs needPool。
  - ⑨⑮ 證交稅依日期（`taxRate(kind, dayTrade, date)`、`taxExpired`、`today`；使用者同意）：債券 ETF 2027-01-01 起 0.1%、股票當沖 2028-01-01 起 0.3%；政府延長就改 `TAX_UNTIL`。
  - Codex 修頁面 F1–F8（`collab/to-codex-fixes.md`，Opus 驗收 diff＋PROOF）：⑦ 一次投入比較滾到同一年、自動查價兩個競態、㉖ 文案、③⑬ 文案、⑤④ 改用 `called`／融資跌到 0 不印負價、⑧ 無回撤序列、stress-update 逾時。
  - 不修（頁面已寫明的簡化）：1,500 股整筆當零股、股利報稅超過 4 人合併、回測沒算最低手續費。
- **補圖**（`collab/to-codex-figures2.md`，Codex 畫、Opus 逐字核）：㉓ market（含複委託）／match／company、⑳ split；重用 ⑳ two-days.svg、loans/call、㉔ rebalance/comic。⑳ 最長無圖段 2,184→796 字。還偏長：㉓「基金與衍生商品」節沒圖（1,490 字）、㉑「還查不清楚」、㉒ 商品分層。
- ㉓「市場與帳戶」加 5 詞條（使用者要求）：開戶、複委託、買正2 前要簽的文件、信用戶、借券出借；`check-kepu2` 加 `EXTRA` 白名單、百分比溯源加 R5 商品表／R4。
- 審查改用 terra（使用者：luna 快下架）。tests 215、smoke 30。
- 狀態：b4f76f6 之後只有本交接檔，**尚未 push**（下一段開頭先問使用者要不要 push）。
- **下一段接著改（使用者 2026-11-27：「下段繼續改」）**：
  1. 補圖第二批：㉓「基金與衍生商品」（申購／贖回、買權賣權、到期日，fund 節目前無圖）、㉓「市場與帳戶」5 個新詞條擠在一起（可加一張「買正2、融資、借券各要多簽什麼」）、㉑ loans「還查不清楚的地方」（721 字，可能不配圖，改成條列或收合）、㉒ products「先弄懂再碰／新手不建議」兩層。照 `collab/to-codex-figures2.md` 格式寫 `to-codex-figures3.md`（配色覆蓋：不用綠色；圖上字逐字照抄；PROOF 只放 node 檢查＋`npm.cmd test`）。量測腳本：無頭 Chrome 逐頁量「最長無圖段」（預設收合不打開，只算可見文字），上次放在 scratchpad 已清，要重寫可參考 `scripts/smoke.mjs` 的 CDP 寫法。
  2. 審查剩下沒修的低優先（要不要修由使用者定）：③ 配回到期日遇週末沒順延到交易日（頁面說會順延）；⑥ 一路同方向單日 >100% 被擋；⑪ 總資產口徑在淨資產 ≤0 時仍報錯；回測「買賣次數」以事件計、不以筆數計。
  3. `docs/figures/cartoon/00-風格與角色.md` 配色還寫舊藍＋綠，跟使用者 11/26 定的配色（不用綠）衝突；改這份要重生舊圖嗎？先問使用者，不改就繼續在每份任務書寫「配色覆蓋」。
- 其他待辦：115 基本生活費（11/27 仍未公告，查到後改 `js/core/divtax.js` `TAX_YEARS[115]`、`provisional:false`）、Actions 每月更新按鈕（延後）。

## 2026-11-26 深夜：三桶壓力測試框架（Opus）

- **core**：`js/core/stress.js`（v5.14，簽名見檔頭；FRAMEWORK 已加一列）。8 次股災區間＝R8 台美聯集；布局 A/B/C；台幣含息；區間首日買進不再平衡；上市前用代替品接（`spliceProxy`）；回前高區間後每週一筆。
- **資料**：`node scripts/stress-update.mjs` → `js/data/stress.js`（199 KB，資料到 2026-11-26）。FinMind＋Yahoo adjclose＋FRED DEXTAUS。VT 代替品＝VTI 0.51＋VGTSX 0.49（VT 上市後 250 天最小平方）。代替誤差（上市後重疊股災的跌幅最大差）：00713→0056 8.7 點、00631L 6.9、00757 10.2、00646 1.4、AOM 1.3、VT 1.1、00719B 0.1。正2 代替品扣 1%／年。
- 00631L 在 2026-03-31 一拆 22（FinMind 分割表），已換算；00719B 除息欄位值是「除息」。
- **獨立核對**：Python（不共用 js）重算 0050 2022 含息 -33.9、VT 2020 台幣 -33.6、B 50/30/20 2022 組合 -17.9，全吻合；釘進 `tests/stress.test.js`（9 個測試），全站 tests 212。
- 已知限制：0056 從 2007-12-26 才有資料，B／C 的 2008 起點延後（`lateStart`），比 2007-10 高點晚，跌幅偏樂觀（頁面要寫）。
- 範例答案（積極型 20/30/50）：B 2008 組合 -59.8%、68 個月回前高；2020 起最深＝新冠 -36.7%；A -45.3／-32.0；C -66.5／-39.5。
- **頁面完成**（Codex 面板照 `collab/to-codex-stress.md` v1 做）：㉖ 結果頁在三桶例子後加壓力測試（A/B/C 切換、兩層卡片、第 8 題對照、8 次股災卡片表、代替品說明）。Opus 驗收：diff 照規格、tests 212、smoke 30／30、無頭 Chrome 390 寬截圖無橫拉，切 A/B/C 組合跌幅與事先算的一致；補一個空格（「最深是 」）。
- 使用者決定：積極桶維持 00631L，不換沒分割過的 00675L（2015 才有真實資料、跟 0050 同指數）。
- 待辦：決策檔寫的「R11 第四節舊壓力測試」要不要從 ㉗／其他頁移除，未查。

## 2026-11-26 晚：手機寬表全部不用橫拉

- 無頭 Chrome 量 360／390 寬所有頁的 table（表格寬 vs 外框寬）：㉚ 每年報酬兩表 360 寬超出 27px；㉙ 股災、⑳ 定期配比、借錢管道（900／2200px）與 ⑦ 三張表要橫拉。
- 改法：通用 `.card-table`（`css/app.css` 檔尾，≤600px 一列一張卡、`td[data-label]` 當小標、第一格當卡片標題），套到 crash、zr101、loans、dca（`table()` 自動帶 data-label）；電腦版不變。crash／loans 的「表格可以左右滑」改成「電腦上可以左右滑，手機上…一張卡」。㉚ 每年報酬表格子不寫 %（標題加「（%）」）、`#lump/#yearly` 限定縮 padding。
- 結果：360、390 寬全站 0 張表超出；tests 203、smoke 30。
- 前一段待辦 ③ 已完成。
- **三桶壓力測試決策定案**：`docs/decision/決策-2026-11-26-三桶壓力測試.md`（R14 sol＋Sonnet 兩份調研、討論兩輪；兩層並列：2008 標代替品＋2020 起全真實，第 8 題對照用較深者；A/B/C 三布局、預設 B；8 次股災用 R8 區間）。下一步：Opus 定 core＋update 腳本＋測試預期值，再派頁面。

## 2026-11-26 下午進度（最新）

- **theme-color 改深海軍藍 `#1f3a68`**（index、manifest、29 個工具頁；calc-guide.html 本來就沒有這個 meta）。
- **計算機頁面文案白話化**：護欄 `scripts/check-plain-pages.mjs`（Opus 寫：程式骨架不准變、字串內英數字／數字／算式符號不准變、alt／src／id／class 等不准改；支援 `路徑=替代檔` 自我測試）＋任務書 `collab/to-sonnet-plain-pages.md`，3 個 Sonnet 平行改 `js/pages/*.js`，30 檔 5,536 字串改寫 121 個（原文多半已白話，沒硬改）。Opus 抽讀 cost／dividend／pledge／retire／margin／exposure／trigger5050 前後對照無誤。tests 198、smoke 29 全過。
- **App 圖示**：Codex 交 3 款候選（`docs/figures/cartoon/out/icon2-*.png`，out 目錄 gitignore；提示檔 `icon-02-投資成長.md` 未 commit），使用者不滿意，改請 sol 自己構想 → **使用者選定「小孩推雪球」（複利滾雪球）**，已換上：原圖縮 88% 置中、四周補底色 (26,52,101)，讓圖案落在 maskable 安全圓（半徑 40%）內；1024 原檔 `docs/figures/icon-snowball-1024.png`。
- **配色（使用者：不要綠色、溫和上漲帶希望）**：卡片暖象牙 `#fff6e2`、結果卡淡杏、漲／賺＝台股紅橘 `--ok:#c2410c`、跌／虧＝藍灰 `--bad:#3d4f7a`、錯誤提示改琥珀；圖表第 4 條線青綠改玫瑰紅 `#d6336c`。⚠ `img/yearcheck/giveback.svg` 的「報酬」箭頭仍是綠色（舊圖，未改）。
- **㉘ 手機不用橫拉**：全站 `.compare-wrap table{min-width:900px}` 是元兇；㉘ 兩表加 `.yc-table`（欄寬依內容）、成績表手機變卡片（`.yc-stack`＋`data-label`）、每月表轉成「月 × 做法」短欄名（`.yc-month`）。其他頁的寬表（科普比較表等）仍是 900px 橫拉，未動。
- **㉚ 正2 上市以來（新工具 longrun）**：00675L 是 4 檔台股正2 中唯一上市以來沒分割的（00631L 2026-03-31、00663L 2025-06-11、00685L 2026-07-07 都分割過）。兩種算法：上市日 2016-10-05 投入 100 萬放到現在（每年報酬、年化、可勾選線＋等比刻度圖）、每年年初各投入 100 萬（各年獨立，加「贏 0050 的年數」）；比較正2 四種做法＋0050 長抱（配息買回、2025-06-18 1 拆 4 已換算）。Opus：`runBacktest` v5.14（strategies／splits／reinvest／每年季配回／years／cagr）＋5 項測試、`scripts/longrun-update.mjs`→`js/data/longrun.js`（全押 19,881,334、0050 6,876,535、2020 全押 +64.68% 用 Python 獨立重算一致；2026 列＝㉘）、`lineChart` 5 條線／`log`（1-2-5 格線）／`color` 固定色、驗收 `scripts/check-longrun.mjs`；Sonnet 做頁面（`to-sonnet-longrun.md`）；Opus 修手機版（勾選膠囊、長欄整行、年份兩行、圖加高 280＋圖例附現值）。tests 203、smoke 30。**每月底「更新年初 100 萬」時兩支都要跑：`node scripts/backtest-update.mjs` 和 `node scripts/longrun-update.mjs`**，再 gen-precache、test、commit。
- **頁首返回鈕**：`toolHeader` 的「← 工具箱」小字改成跟頁尾同款按鈕「← 回工具箱」（`.tool-header .back`），30 頁一起生效。
- 115 年度基本生活費 2026-11-26 查仍未公告（往年 11/27–28），之後再查。
- 狀態：全部已 push（a836830 之後只有本交接檔），tests 203、smoke 30。
- **下次可做（待使用者挑）**：① 查 115 年度基本生活費 → 改 `js/core/divtax.js` `TAX_YEARS[115]`；② `img/yearcheck/giveback.svg` 綠色箭頭改色（㉘㉚ 共用）；③ 其他頁 900px 寬表（科普比較表、借錢管道表）比照 ㉘ 做手機版；④ 壓力測試照新三桶重算；⑤ GitHub Actions 每月更新按鈕（延後中）。
- 工具：手機截圖可用無頭 Chrome（參考 `scripts/smoke.mjs` 的 CDP 寫法，`Emulation.setDeviceMetricsOverride` 390 寬；`Emulation.setEmulatedMedia` 切深淺色）。暫存腳本放 scratchpad，不進 repo。

## 2026-11-26 進度

- **三桶改版（決策 `docs/decision/決策-2026-11-26-三桶改版.md`）**：保守（先留）＝6 個月生活費＋3 年內要用的錢，不算在 5/3/2；三桶＝穩健／成長／積極（key `steady`/`growth`/`bold`），例子必須台灣買得到，照 R13 v2（`docs/research/R13-三桶商品查證.md`，Codex sol 查證；Opus 否決「跌得比 0050 少就算穩健」，0056 放成長、2886/5880 不列）。core `RESERVE`、`reservePlan`、`BUCKETS`（name＋note）＋測試；㉖ 結果頁先顯示保守（先留）提醒再分三桶；㉗ 頁例子改讀 core；`buckets.svg` 重畫。`ALLOC` 不變。待辦：壓力測試照新三桶重算（要寫「股災跌多少」時）。
- **首頁縮短**：4 區（認識自己／股票常識／計算機＝入門三件事，正2 專區內分入門／做法／加槓桿），`<details>` 預設收合，`#self`/`#science`/`#calc`/`#zr` 自動打開；新手路線改 5 顆按鈕；站名改「股票兩三件事」（33 檔＋manifest）。
- **計算機兩種型態**：`wizard.js` 加「一步一步／一頁看完」切換（存 localStorage `zr-wizard-mode`），19 個計算機自動有；後面步驟要等前面值的頁（trigger5050、rebalance、exposure）用 `.wizard-part.waiting` 保護。smoke 兩種模式都驗。
- **14 張新卡通圖**（Codex sol 畫、Opus 逐字核）放進 10 頁＋zr101 重用 decay/two-days.svg。
- 分工：Sonnet A（首頁＋wizard＋smoke）、Sonnet B（放圖＋三桶頁面）平行在主目錄做；Opus 修 B 的 SVG `&` 未跳脫。tests 198、smoke 29 全過。
- **下一步**：① App 圖示重畫（任務書 `collab/to-codex-icon.md` 已備，3 款候選，使用者挑後 Opus 縮 192/512 換上）；② `index.html`／manifest 的 `theme-color` 仍是舊藍 #2563eb，改深海軍藍。
- ⚠ 教訓：Sonnet 在主目錄工作時，Opus 不可用 `git commit -a`（會把未驗收的改動一起 commit）；兩個 Sonnet 同時跑 smoke 會共用 `.smoke/` profile 而失敗，smoke 由 Opus 最後跑。

## 2026-11-25 進度

- **⚠ 下一階段開頭先做（使用者 2026-11-25 收尾時交代）**：
  1. ✅ **Codex（sol）科普梳理＋㉗ 已細審（2026-11-25）**：㉗ 頁逐項符合 `to-codex-riskprofile.md`、`js/data/riskprofile.js` 未被改；首頁路線、8 頁 pathNav、兩辭典互連、CSS 檔尾皆照任務書。唯一修正：basics 頁有新舊兩段都連辭典（任務書「只加一段」所致），Opus 刪掉舊段。registry 圖片資料夾規則不改，㉗ 用 `img/riskprofile/.gitkeep` 佔位、共用 `img/riskquiz/buckets.svg`。tests 177、smoke 27 全過。
  2. ㉘「年初 100 萬，現在變多少」（Sonnet 做頁、Opus 寫 `js/core/backtest.js`＋`scripts/backtest-update.mjs`＋`tests/backtest.test.js`）：已驗收 tests／smoke、無「回測」字樣、SVG 無數字。頁面用語不准用「回測」（使用者要求）。**每月底使用者說「更新年初 100 萬」→ `node scripts/backtest-update.mjs` → gen-precache → test → commit**。
  3. 使用者問「寫成 py、網頁觸發 ok 嗎？」待答：Opus 建議**不改 Python**（計算邏輯已是 JS 且有測試，再寫一份 py 會兩套不一致）；「網頁觸發」可用 **GitHub Actions `workflow_dispatch`**（repo 的 Actions 頁按 Run workflow，手機也能按；跑 node 更新腳本並 commit，Pages 自動更新）。網站本身放按鈕直接觸發需要 token，靜態網站不能安全保存，不做。**使用者 2026-11-25 決定：不改 py；Actions 按鈕延後，改天再做**，目前維持每月底手動跑。
  4. **㉕ 正2 回本計算機（2026-11-25）**：Opus 已完成 core `js/core/recover.js`（`recoverPlan`、`indexNeed`、`hitProb`、`normCdf`、`VOL_PRESETS`、`DEFAULT_FEE` 1.1%、`SHOCK` 20%、`PROB_YEARS`）＋`tests/recover.test.js`（10 項，預期值用 Python 獨立重算，與 R7 表格一致）；`tools.js` 已註冊 `recover`（status planned，group learn），`PATH` 第 4 步已加，path 測試會隨 status 自動切換。全套 tests 187。三條路：不動／攤平到 target／換 0050，各給大盤要漲、再跌 20% 再虧原投入的比例、選填 mu 時 1／2／3／5／10 年「曾回到成本」機率（不顯示期望年數）。**頁面完成並驗收（Codex sol，2026-11-25）**：`tools/recover.html`、`js/pages/recover.js`（5 步精靈）、`img/recover/need.svg`；Opus 重跑 tests 187、smoke 28 全過，範例數字與任務書第 7 節逐項一致，無禁用字句，SVG 條長比例正確。status ready，新手路線第 4 步已顯示 ㉕。
  5. **持續投入（使用者 2026-11-25 照 Opus 建議：擴充 ⑦，不另開新頁）**：Opus 完成 core（`js/core/dca.js` 檔尾 v5.12：`accumulatePlan` 初始資金池＋最多兩段投入、各段停扣後報酬、通膨；`scenarioPlans` 三情境＝所有報酬率 −2／0／＋2 個百分點；科普用 `growthByDecade`、`dcaPricePath`、`sellAtBottom`、`LESSON_PRICES`）＋`tests/accumulate.test.js`（9 項，預期值 Python 獨立逐月重算）。⑦ 改名「定期定額與持續投入」，`PATH` 第 3 步放 ⑦（path 測試已改）。tests 196、smoke 28。**頁面已上線（Codex sol，2026-11-25；第一次派工 Codex 誤讀 to-codex-recover 重做 ㉕，已還原）**：科普卡四段＋`img/dca/decades.svg`（條長比例已核）、精靈加碼／年齡／通膨、三情境表；Opus 無頭 Chrome 核對科普卡與範例結果頁數字全部對上任務書第 7 節。Opus 改兩處：加碼欄名改「幾年後開始加」、結果寫「第 11–20 年」（core start＝幾年後，原寫第 10–20 年會差一年）；手續費說明沒打折時不顯示「× 10 折」。tests 196、smoke 28 全過。小事：目前持股（initial）整段都用投入期報酬滾，不跟停扣後報酬切換（照 PRD 4.6 獨立資金池）。不做：報酬從測驗帶入（R12 的四型報酬表用的配置不是專案 `ALLOC`，要另算，先不做）。
  6. **㉙ 股災與心態（2026-11-25，已上線）**：Opus 定框架（`tools.js` 註冊＋`PATH` 第 3 步 `['dca','crash']`、`tests/path.test.js`、驗收 `scripts/check-crash.mjs`：名稱照 R8 順序、數字溯源 R8、正2 欄不寫價格、1990 低點不寫日、禁用擇時字眼）＋任務書 `collab/to-sonnet-crash.md`；Sonnet 做 `js/data/crash.js`、`js/pages/crash.js`、`tools/crash.html`、CSS 長條圖、`img/crash/curve.svg`（示意圖無數字；smoke 要求每頁一張圖，任務書漏寫，第二輪補）。Opus 重跑 check-crash（數字 94、參考 12）、tests 196、smoke 29 全過；抽查內容白話、數字對 R8；改一處：1990 教訓改成「買在最高點也可能等很多年，不要同一時間全部押進去」（R8 原句講盤中／收盤口徑，對新手沒意義）。R8 待查已結：2022 台股高點 FinMind 核實 **2022-01-04**（收 18,526.35，Opus 原印象 01-05 是錯的）；1990 低點日證交所 API 只到 1999，頁面寫「1990 年內最低收盤 2,560.47」不寫日。
  7. **文案白話化（使用者 2026-11-25：「改完白話（用人的語氣）」）完成**：任務書 `collab/to-sonnet-plain.md`，4 個 Sonnet 平行改 8 檔（loans、products、basics、glossary、etf101、zr101、riskprofile、crash），共 798 段。護欄 `scripts/check-plain.mjs`（對 HEAD 比結構、每段數字與網址、固定欄位 id/url/term/aka/related/FIGURE_TEXT/*_REFS）。Opus 抽讀各檔前後對照，改回一句（basics「可以買」→「可以成交」）。check-kepu 仍只有既有那條「ETF 主題 27＜34」（科普梳理時刻意精簡造成，非新問題）；tests 196、smoke 29 全過。未改：loans 的 `term`（借款期限欄，被護欄當成術語名擋下）、計算機頁面 `js/pages/*.js` 內的說明文字（不在這輪範圍）。已 push 部署。
  8. **下一步**：待使用者決定。待辦：115 年度基本生活費公告後改 `js/core/divtax.js` 的 `TAX_YEARS[115].basicLiving`、`provisional:false`。

- ㉖ 投資屬性測驗 core 完成（Opus，commit b96f297）：`js/core/riskquiz.js`（`QUESTIONS`、`PROFILES`、`CAPS`、`scoreQuiz`）＋`tests/riskquiz.test.js`（13 項，全套 168 全過）。門檻用 8 個人設校準：保守 10–24／穩健 25–33／成長 34–38／積極 39–50；第 8 題最高級改成「-50% 腰斬也撐得住」；正2 條件＝積極＋收入穩定（Q2≥4）＋備用金 6 個月（Q3≥4）＋能承受腰斬（Q8＝5）。編號用 ㉖（㉕ 留給回本計算機）。
- 使用者追加結果頁「三桶配置」→ R10（機構配置）、R11（5/3/2 分桶）調研完成；決策定案 `docs/decision/決策-2026-11-25-投資屬性配置.md`（三桶內容使用者定義、每型主力桶 50、年齡遞減、成長型看第 8 題、保守型 80/20/0、RR 只當參考、正2 只寫注意）。core 加 `BUCKETS`／`ALLOC`／`allocationPlan`，第 1 題改 10 歲一段（commit 5c6ddd3，tests 170）。頁面 v1（Codex，Opus 驗收：tests 170、smoke 25 全過、SVG 文字逐字核對）已上線。**下一步：使用者目的是「把投資狂熱拉回來：承受力 vs 現有組合」**→ R12 調研（Sonnet）進行中，回來後 Opus 加 core「現有組合 → 三桶比例、實質曝險、股災情境虧損 vs 第 8 題倍數」＋測試，再派 Codex 在結果頁加「輸入你現在的組合 → 對照」步驟。待辦（選做）：新三桶定義下的壓力測試重算。
- **範圍定案（使用者 2026-11-25 晚）**：「能評估投資屬性、照屬性建議，其他計算機照舊，加正2 回本計算機／持續投入計算機」。㉖ 測驗＋建議配置＝完成（不做「輸入現有持股對照」，comparePortfolio 已撤回；R12 報告留作參考）。**科普梳理（使用者 2026-11-25 同意）**：決策 `docs/decision/決策-2026-11-25-科普梳理.md`，新手路線五步（`PATH`／`pathPlace`／`pathNav`，tests 172）；⑳ 正2／借錢兩節已精簡；Codex 任務書 `collab/to-codex-path.md`（含 ㉗ 頁面＋首頁路線＋8 頁 pathNav＋辭典互連）**待使用者派工**，取代單獨的 to-codex-riskprofile。之後新頁做好要加進 `PATH` 並改 `tests/path.test.js`。**下一步（開新對話）**：⓪ ㉗ 投資屬性是什麼（科普頁）：文案 `js/data/riskprofile.js` Opus 已寫（數字對過 R10–R12），任務書 `collab/to-codex-riskprofile.md` 已寫，**待使用者在 Codex 面板派工**（使用者說 Codex 下輪再派）→ 回來 Opus 跑 PROOF_CMD＋smoke（pages 26）。① ㉕ 正2 回本計算機（依 `docs/research/R7-正二回本計算機.md`，4 步精靈）→ ② 持續投入計算機（todo2 `cal/PRD-cal-v1.3.md` 4.6：兩段投入＋初始資金池；設計建議見 R12 第五節：擴充 ⑦ 或新頁、報酬可從測驗帶入、悲觀／中性／樂觀三情境）。**使用者 2026-11-25 加：頁首科普「為什麼要持續投資、複利神奇在哪」**（複利後段加速、早 10 年 vs 晚 10 年、定期定額不用猜高低點、停扣／賣在低點的代價）；文案數字一律用 `dcaPlan` 算，不准估，報酬率標明是假設。每個都是 Opus 先定 core＋測試預期值，再派 Codex 做頁面。

- 首頁：「科普」改名「股票常識」移到第 2 組；首頁卡片不顯示編號（編號＝工具代號，不重排）。
- R7 正二回本計算機調研（Sonnet）：`docs/research/R7-正二回本計算機.md`，核心公式 大盤倍數＝√G·exp((σ²+費用)T/2) Opus 驗算無誤。待做工具 ㉕（4 步精靈），排在 UI v2 之後。
- R8 股災史＋投資心態（Codex）：check-r8 OK（股災 12、心態 16、檢查清單 10、來源 26）。做頁面時注意：① 00631L 價格是分割前原價，頁面只寫跌幅％、不寫價格；② 2022 台股高點日期寫 01-04，做頁前再核一次（Opus 印象是 01-05）；③ 1990 低點日待查。
- 使用者 2026-11-25 拍板：① 站名改「股票兩三件事」、首頁頂端加「入門三件事」（投資屬性測驗／股票常識／計算機），正2 降為其中一區；② 新工具「投資屬性測驗」（保守／穩健／成長／積極，約 10 題）；③ 正2 提醒「適合工作與收入穩定、積極型、能承受腰斬的人」放測驗結果、首頁正二組、㉔ 開頭，要附調研依據；④ 首頁標語（持續投資／感謝過去的自己／日富一日，年富一年…）已寫進 UI 任務書。
- UI v2 上線（Codex，Opus 驗收）：深海軍藍 #1f3a68＋暖金 #f2b134＋米白；首頁每日標語；三張圖 img/home/hero、img/dca/joy、img/retire/joy 逐字核對無誤。check-ui OK、test 155、smoke 24 全過。
- R9 投資屬性測驗調研（Sonnet）完成。使用者選 A：測驗結果頁同時寫「官方定位：槓桿 ETF 是短期商品、不適合長期持有」與「本站的長期做法（正2＋現金定期配回）要接受腰斬、回本可能數年」。「工作與收入穩定」寫成本站建議，不說成法規。分數門檻由 Opus 用人設校準（R9 草案門檻太嚴，穩定 28 歲只到成長型）。
- 順序：UI v2（完成）→ 投資屬性測驗（R9 調研 Sonnet 進行中 → 工具）→ 首頁改版 → ㉕ 回本計算機 → 股災與心態頁。

## ⚠ 方向修正（使用者 2026-11-08 晚，最優先；蓋過下方 Gate 4–7 計畫與 FRAMEWORK 第 7 節）

使用者原話：「正2計算機（原型＋變種＋槓桿）／融資率／還有 sol 調研 77 套內容對應的計算機，我不是要白話，是要一步一步帶投資新手輸入，輸入股票代號＋買入數＋買入價格＋相關金額，倍率及對應參數，輸出結果並解說。感覺你跑偏了。」

**跑偏在哪**：Gate 0–3 做成「一張表單、直接填市值、文案寫白話」。使用者要的是**逐步引導（精靈式）**：新手不需要先懂市值、曝險這些概念，照步驟填自己真實的交易紀錄就好。

**目標樣子（Opus 的理解，下次開工先跟使用者確認）**：
1. 每個計算機都是分步驟的精靈：① 選要算什麼（或從首頁問題進入）→ ② 輸入持股：**股票代號＋買入股數＋買入價格**（現價用代號自動抓 FinMind 最近收盤價，抓不到就手動填）→ ③ 相關金額：現金、借款／質押／融資金額等 → ④ 倍率與參數：目標倍數、再平衡規則、追繳線、利率等，每一步附一句說明＋範例 → ⑤ 結果：數字＋**逐項解說**（這個數字怎麼來的、代表什麼、要做什麼）。
2. 涵蓋範圍：
   - 正二計算機三大類：**原型**（原型＋正二，例 532 股版）、**變種**（50/50 觸發、定期配比 532／442／433、股版／債版，以及 77 筆資料裡的其他策略：一貓人沙威瑪、輕紫琉璃旁支、乘豐大道至簡 V2.3…）、**槓桿**（質押、借錢買 0050 或直接買正二、目標 Beta）。
   - 融資維持率（含融券、整戶）。
   - sol 調研 77 筆資料裡**有計算方法的**（策略規則、配置比例、質押／融資算法、網路計算機），各對應一個計算機。**很多筆是科普文件（證交所／SEC 風險說明、論文、基金資料），跟計算無關，不做計算機，放進科普頁或工具的解說**（使用者 2026-11-08 補充）。來源：`D:\ok\zr-calc\資料蒐集\2026-11-08_正二資料庫\`（`變種策略比較.md`、`計算機比較.md`、`來源筆記/`）。
3. FinMind：因為要用代號抓價，token 要存，**只存在使用者自己的瀏覽器**（localStorage），只送給 FinMind（使用者 2026-11-08 說明）；402／403／400／401 照 `js/core/finmind.js` 的規則處理。這條推翻 FRAMEWORK「工具箱不抓 FinMind、不存 token」。

**現有資產還能用的**：`js/core/` 全部純函式與 51 項測試（公式不變，改的是輸入方式）、術語辭典、14 張圖、PWA、部署。**要重做的**：各工具頁的輸入流程（從單一表單改成精靈）、首頁入口。

**2026-11-09 使用者拍板（照 Opus 建議，第 1 步完成）**：
1. 精靈＝一步一畫面，有進度點、上一步／下一步。
2. 樣板工具＝④ 質押。
3. 持股可「＋再加一檔」，由工具決定哪些代號算擔保品或曝險。
4. 老手捷徑＝結果頁「改參數重算」跳回某一步，不另做一頁式表單。
5. 沒有 FinMind token → 現價手動填，旁邊放 token 教學連結。
6. 使用者追加：研究範圍加「圍繞正二與各類 ETF 的股票常識」；調研改派**訂閱 Codex sol**（面板可上網），取代下方第 2、2b 步的 luna／Opus WebSearch。任務書 `collab/to-codex.md`（研究任務 R v4，產出 `docs/research/R1–R3`；R2／R3 的每個網頁留原文全文於 `docs/research/來源/原文/`〔gitignore，只留本機〕＋sol 用自己理解的轉寫筆記於 `docs/research/來源/`〔會 commit〕），驗收 `node scripts/check-research.mjs`。Codex 回報後 Opus 抽查網址與稅率數字，再合併成清單給使用者挑選排序。

**2026-11-09 進度（Opus）**：
- 研究 R 完成（Codex sol，Opus 驗收：check OK、轉寫筆記與原文 8 字重疊極低、抽查證交稅 0.3%／ETF 0.1%、當沖 0.15% 至 2027-12-31、債券 ETF 免徵至 2026-12-31、二代健保 2.11% 皆與原文一致）。合併清單 [research/候選清單.md](research/候選清單.md)，**使用者照 Opus 建議順序拍板**：④ 樣板 → ⑨ 買賣成本與損益 → ⑩ 股息與除權息 → ⑦ 定期定額 → ⑤ 融資融券 → ⑮ 平均成本 → 其餘 A 類改精靈 → ⑬⑭ → ⑯⑰⑱；歷史回測類不做。
- 框架 **v5** 完成（Opus 自己寫）：`js/ui/wizard.js`、`js/net/price.js`、`js/core/holdings.js`、`js/data/stocks.js`、`pledgePlan`；④ 已改成精靈樣板。tests 60、smoke 9 全過；無頭 Chrome 實測輸入 0050 真的抓到 FinMind 收盤價、四步走完、回第 1 步值還在、390px 無水平捲動。
- 小調整（使用者第 5 點的延伸）：沒有 token 也先匿名抓（每小時 300 次，原計算機就是這樣），抓不到才手動填。
- v5.1（同日，使用者要求）：桌面左計算機、右說明欄，手機說明在下方；④ 三張步驟圖＋兩張格子小圖（成本均價、認列成數），sol 畫、Opus 核對數字。
- **UI 美化延後**（使用者 2026-11-09：「ui 有點醜，程式完成再調」）：計算機都做完後統一改 `css/app.css`＋`components.js`／`wizard.js`；調之前請使用者指出哪裡醜或給參考網站。圖的風格（SVG 內配色字型）若要改要早說，否則整批重畫。
- ④ 樣板使用者 2026-11-09 已點頭。
- **卡通圖（使用者 2026-11-09）**：嫌 SVG 太簡單，改用訂閱 sol 生卡通圖（實測中文與數字正確）。④ 已試做兩張：`img/pledge/comic.webp`（怎麼讀四格）、`img/pledge/step2.webp`（步驟 2），Opus 逐字核對無誤。流程見 FRAMEWORK 第 5 節 v5.2；之後每個工具派工前，Opus 先寫卡通提示請使用者生圖。
- **⑨ 進度（2026-11-09，Opus 自己寫；文案即規格，寫任務書不划算）**：`js/core/cost.js`＋`tests/cost.test.js`（8 項，第 1 組對上研究 R2-02 原頁範例 584 元／100.587→101）、4 個術語（手續費、證交稅、損益兩平價、升降單位）、`js/pages/cost.js`＋`tools/cost.html`、步驟 3 SVG（free sol，已核對）。無頭 Chrome 實測範例與手動（0050 零股、2.8 折）數字全對。**卡通圖已到（使用者 2026-11-09）**：Opus 逐字核對兩張無誤，轉 `img/cost/comic.webp`、`img/cost/step2.webp`，卡片改 ready 並上線（tests 68、smoke 10 全過）。
- **⑩ 進度（2026-11-09）**：Opus 寫好 `js/core/dividend.js`＋`tests/dividend.test.js`（5 項，範例 10,000 股／收盤 50／現金 2.4＋股票 0.5 → 實領 23,388、參考價 45.33、填息 10.29%）、4 個術語（除權息、殖利率、填息、二代健保補充保費）、卡通提示 `docs/figures/cartoon/dividend-01-領股利四格.md`→`out/dividend-comic.png`、`dividend-02-股利公告怎麼看.md`→`out/dividend-step2.png`；頁面＋生兩張卡通圖的任務書 `collab/to-codex.md`（⑩ v2）待 Codex 面板做。**待查證**：股票股利以面額計入補充保費的股利所得（研究原文沒寫，Opus 依健保署規則補）。
  - **已上線（2026-11-09）**：Codex 一輪過（頁面照規格、兩張卡通圖由 Codex 面板 imagegen 生成，step2 自行重生 1 次修引號），Opus 未修改；逐字核對兩張圖無誤，轉 `img/dividend/*.webp`，卡片 ready。tests 73、smoke 11 全過。
  - 發現：Codex 面板可以生圖，之後「頁面＋卡通圖」併成一份任務書、使用者只打一句。
- **⑦ 進度（2026-11-09）**：Opus 寫好 `js/core/dca.js`（`dcaPlan`、`cagr`、`monthlyRate`）＋`tests/dca.test.js`（7 項，預期值用年金公式獨立算：每月 5,000、20 年、6%、月初 → 2,278,229；手續費 1,680；硬算年化 3.26%）、3 個術語（定期定額、複利、年化報酬）、卡通提示 `dca-01`→`out/dca-comic.png`、`dca-02`→`out/dca-step3.png`；任務書 `collab/to-codex.md`（⑦ v1，頁面＋生圖一份）待 Codex 面板做。
  - **已上線（2026-11-09）**：Codex 一輪過（頁面＋兩張圖，0 次重生），Opus 未修改；兩張圖逐字核對無誤，轉 `img/dca/*.webp`，卡片 ready。tests 80、smoke 12 全過。
- **⑤ 進度（2026-11-09）**：Opus 寫好 `js/core/margin.js`（`marginPlan`、`shortSummary`；融資／融券／整戶一個函式）＋`tests/margin.test.js`（7 項，預期值手算對上 R2-06 原頁：60 萬融資、市值 76 萬 → 126.67%；6／5／4 成跌 22／35／48% 碰 130%；融券漲 46.15%；目標 1÷0.6 時補現金 240,000、還融資 144,000；整戶 177.27% 不是平均 178.33%）、3 個術語（融資、融券、整戶維持率）、`holdingsInput` 新增 `side: 'short'`（欄名改融券股數／融券賣出價；向下相容）、卡通提示 `margin-01`→`out/margin-comic.png`、`margin-02`→`out/margin-step1.png`；任務書 `collab/to-codex.md`（⑤ v1，頁面＋生圖一份）待 Codex 面板做。tests 87、smoke 12 全過。
  - 簡化（頁面註明）：不算券商把融資金額／保證金取整數、融券價款不扣費用與借券費、不算假除權息。
  - **已上線（2026-11-09）**：Codex 一輪過（頁面＋兩張圖，0 次重生）；兩張圖逐字核對無誤，轉 `img/margin/*.webp`，卡片 ready。Opus 只改一處文案：已低於追繳線時，參考價說明改成「要漲回／跌回這個價格」。無頭 Chrome 實測範例與「融資＋融券」手動流程數字全對。tests 87、smoke 13 全過。
- **UI 風格已定（使用者 2026-11-09）：第 5 套 Neo-brutalism 粗框硬陰影**。樣板 [ui/style-5-neo-brutalism.html](ui/style-5-neo-brutalism.html)＋截圖 `docs/ui/style-5-*.png`（5 套原 demo 在 `D:\ok\zr-ui-demo\`，不在 repo）。重點：米黃底 `#fff4c9`、白卡片、3px 黑框、`5px 5px 0` 硬陰影、橘紅主按鈕 `#ff5a36`、結果卡依語意填色（藍資訊、綠賺、黃警告、紅錯誤）、表頭橘紅、小圓角 6px；深色模式框線與陰影改淺色。計算機都做完後統一改 `css/app.css`（＋`components.js`／`wizard.js` 需要時），不逐頁改。注意：深色模式 demo 沒截圖驗證過；Sonnet 評「可信感較低」，數字區要保持好讀。
- **⑲ 進度（2026-11-09）**：Opus 寫好 `js/core/retire.js`（`retirePlan`、`annuityFactor`，移植 todo2 PRD 4.7 成長型年金；改正 todo2 在報酬＝通膨時少除 (1＋i)；勞保月退金改「其他每月固定收入」；加月初／月底領、4% 法則對照、想花多少→要存多少）＋`tests/retire.test.js`（7 項，todo2 三個鎖定值 49,768.29／39,875.32＋65,311.81／36,500.69 全對上，另用逐月加總現值獨立驗算）；⑦ `dcaPlan` 加「停扣後再滾」（`holdYears`／`holdReturn`，+1 項測試）；3 個術語（通膨、實質購買力、4% 法則）；tools.js 加 ⑲（status 先 `planned`，圖到了再改 ready）；卡通提示 `retire-01`→`out/retire-comic.png`、`retire-02`→`out/retire-step3.png`；任務書 `collab/to-codex.md`（⑲ v1：⑲ 頁面＋⑦ 加兩格與「帶到退休提領」連結＋生圖）待 Codex 面板做。tests 95 全過。
  - **已上線（2026-11-09）**：Codex 一輪過（頁面＋⑦ 修改＋兩張圖，各重生 1 次修標點／角色一致）；兩張圖逐字核對無誤，轉 `img/retire/*.webp`，卡片 ready。Opus 只改一處：⑦「停扣後再放幾年」、⑲「其他每月固定收入」兩個選填欄留白當 0（原本會跳錯）。無頭 Chrome 實測範例數字全對、⑦→⑲ 帶入 `?pool=2278229`、選填留白可算。tests 95、smoke 14 全過。
- **⑮ 進度（2026-11-09）**：Opus 寫好 `js/core/avgcost.js`（`avgCostPlan`：逐筆手續費、整股／零股各自低消、含費／不含費均價、全部賣出的不虧價、現價損益、再買之後、攤平到目標均價要買幾股）＋`tests/avgcost.test.js`（6 項，R2-11 範例 95.00／95.14 對上；頁面範例手算：95.6→88.1 不虧價、虧損 −30,978→−31,914、攤平到 88 要 1,810 股）；`cost.js` 抽出 `breakEvenPrice`／`sellProceeds`（⑨ 測試不變全過）；`wizard.js` 加 `lotsInput`／`readLots`、`holdingsInput` 的 `side: 'lot'`（＋`css` 兩行）；2 個術語（平均成本、攤平）；tools.js 加 ⑮（`planned`）；卡通提示 `avgcost-01`→`out/avgcost-comic.png`、`avgcost-02`→`out/avgcost-step1.png`；任務書 `collab/to-codex.md`（⑮ v1，頁面＋生圖一份）待 Codex 面板做。tests 101、smoke 14 全過。框架升 v5.4。
  - **已上線（2026-11-09）**：Codex 一輪過（頁面＋兩張圖，0 次重生），Opus 未修改；兩張圖逐字核對無誤，轉 `img/avgcost/*.webp`，卡片 ready。無頭 Chrome 實測範例 8 項與明細 3 列全對；手動（0050 零股 300 股、2.8 折、第 3 步留白）均價 150.06／+2,916／不虧價 150.3 與手算一致。tests 101、smoke 15 全過。小事：結果卡 tone `info` 目前沒有 CSS（顯示預設色），UI 統一美化時補。
- **研究任務 O 完成（2026-11-09，Codex sol，Opus 驗收）**：報告 [research/O-朋友計算機出處.md](research/O-朋友計算機出處.md)。**出處沒找到**：線上版無出處說明、repo 無 README，4 個 commit 全是 Claude Sonnet 協作（`tongxiaooppo-boop/zr-calc` 在使用者自己的帳號）→ 方法要問當初下指令的人。最接近同類 T06 HAMR 指數爆擊流（鼠叔），但它是輸入三類百分比重配，沒有目標 Beta 反解／口徑／借款。A 130 萬、B 192 萬對上。Opus 抽查 C（6,666,667、總 1.4／淨 2.59）、T01 補款疑點（網站 144 萬→0.98，正確外部 360 萬）皆重算一致。
  - **更正出處（使用者 2026-11-09）**：朋友那格是使用者請手機版 Claude 依計算模板 md 做的（`docs/research/來源/O-08_原始規格：正二平衡計算器模板.md`），後來小改。Opus 對照結果寫在 O 報告末節「追加：原始規格」：公式、X<0 設 0（第 3 條＝刻意）、現金不足不自動借款都照規格；借款後分母、多檔正二、完整重配是後來補的；第 4 條是規格缺口。
  - Gate 7 備忘：① 方法標「使用者以手機版 Claude 依計算模板製作，後續小改」；② 「可以執行」≠ 達標（D 組可執行但仍 1.0、目標 0.8）；③ 借款後總資產分母要重算，**不移植 T01 補款公式**；④ Opus 任務書的 C 組標錯：B＝1.4 < 正二 Beta 2，不會觸發 DIFFERENCES 第 4 條，Gate 7 寫比對測試時另加 B ≥ 2 且現金不足的案例。
- **朋友計算機收錄決定（使用者 2026-11-09）**：[decision/決策-2026-11-09-朋友計算機收錄.md](decision/決策-2026-11-09-朋友計算機收錄.md)：⑪ 升級成精靈「正二要買多少」、算法照抄線上版＋比對測試（＝Gate 7＋⑪ 改精靈合併）、七個難懂處都要圖文、網路公開做法不另收（⑪ 說明欄放對照表）、① 保留。原始規格已移到 `docs/research/來源/O-08_原始規格：正二平衡計算器模板.md`。
- **⑪ 正二要買多少 進度（2026-11-09，Opus）**：照決策 2026-11-09 寫好 `js/core/balance.js`（`balancePlan`＝朋友線上版 `calc()` 照抄移植，加判讀 `enough`／`reached`／`capped`／`borrowCantReach`；`checkBalanceRows` 給步驟檢查）＋`tests/balance.test.js`（15 項：O 組 A–D、B≥2 總資產借款組、現金不足、完整重配等鎖定值手算；另有 17 組輸入直接跑線上版原始碼比對，fixture `tests/fixtures/zr-calc-online.src.txt` 由 O-01 原文逐字抽出）。`calcGuide.js` 的「⑪ 對應」改指新精靈步驟、DIFFERENCES 改寫（仍 4 條）；tools.js ⑪ 標題改「正二要買多少」、加首頁捷徑；`wizard.js` 檔頭定 `betaHoldingsInput`／`readBetaHoldings` 簽名；框架 v5.5。卡通提示 `balance-01`→`out/balance-comic.png`、`balance-02`→`out/balance-step3.png`、`balance-03`→`out/balance-step4.png`；任務書 `collab/to-codex.md`（⑪ v1：元件＋頁面＋① 兩句＋三張圖）待 Codex 面板做。tests 116 全過。
  - 舊 `exposure.js`（`exposureNow`、`betaPlan`）與其測試保留，新頁不用。① 的 `img/calc-guide/map.svg` 還寫舊 ⑪ 欄位名，UI 統一美化時重畫。
  - **已上線（2026-11-09）**：Codex 一輪過（元件 `betaHoldingsInput`＋頁面＋① 兩句＋三張圖，step4 重生 1 次修引號），Opus 未修改；三張圖逐字核對無誤，轉 `img/exposure/comic.webp`、`step3.webp`、`step4.webp`。無頭 Chrome 實測範例（130 萬／65,000 股／現金 70 萬／1.40 倍／總資產口徑 340 萬現金不夠）與手動「0050 1,000 萬＋00631L、00685L 各 20 萬、現金 100 萬、借款 300 萬、總資產口徑、允許借款、1.4 倍」（調到 6,666,667、借 5,266,667、淨資產口徑變 2.78 倍）皆與 core 一致。tests 116、smoke 15 全過。
- **其餘 A 類改精靈（使用者 2026-11-09 拍板）**：② ③ ⑥ ⑧ **四個全改精靈**；③ 照 R2 **擴充成任意多檔＋股數取整**（保留 532／442／433 等模板）；② 基準價可**填上次配回日期自動抓那天收盤價**（`fetchCloseOn`）。順序 ② → ③ → ⑥⑧。
  - **② 進度（2026-11-09，Opus）**：`trigger5050Plan`（core）＋`fetchCloseOn`／`priceUrl` 加 `endDate`（net）＋`tests/trigger.test.js`（6 項：範例 5,000 股／基準 20／現價 30.5／現金 10 萬 → +52.5%、賣 861 股、下次 15.25／45.75；跌 51% 買 2,602 股捨去；門檻 30%；疑似分割；依日期抓價遇假日用前一交易日）；卡通提示 `trigger-01`→`out/trigger-comic.png`、`trigger-02`→`out/trigger-step2.png`；任務書 `collab/to-codex.md`（② v1，頁面＋生圖一份）待 Codex 面板做。框架 v5.6。tests 122 全過。
  - **已上線（2026-11-09）**：Codex 一輪過（頁面＋兩張圖，comic 重生 1 次）；兩張圖逐字核對無誤，轉 `img/trigger5050/comic.webp`、`step2.webp`。Opus 改三處：「用買入價」模式每次進第 2 步都跟第 1 步買入價同步；股數加千分位；**疑似分割時只顯示漲跌幅＋警告，不給買賣股數與觸發價**（無頭 Chrome 實測：00631L 填 2026-01-03 → 抓到 01-02 收盤 375.25，現價 26.3，原版會建議「跌到了，買 450 股」）。範例數字全對、回第 2 步值還在、390px 無水平捲動。tests 122、smoke 15 全過。
  - **② v2 股票事件（使用者 2026-11-09：「有股票事件要帶入；也可要求使用者重新輸入券商 App 的股數＋成本」）**：Opus 寫好 `js/core/events.js`＋`fetchEvents`＋`tests/events.test.js`（3 項，用 FinMind 實際資料：00631L 2026-03-31 分割 443.15→20.14，基準 375.25 → 17.0541，現價 26.3 → +54.2% 要配回；0050 有 4 筆除息＋1 筆分割已實查）。除權息也換算（還原價），結果頁提醒現金股利加進策略現金。任務書 `collab/to-codex.md`（② v2，只改頁面）。框架 v5.7。
    - **已上線（2026-11-09）**：Codex 一輪過；Opus 只改一句（買進說明不限跌到時）。無頭 Chrome 實測 00631L 填 2026-01-03 → 01-02 收盤 375.25 × 20.14 ÷ 443.15 ＝ 17.0541，結果頁列出換算過程、+54.2% 要配回。tests 125、smoke 15 全過。
- **③ 進度（2026-11-09，Opus）**：`js/core/rebalance.js` 新增 `WIZARD_TEMPLATES`（8 個含自訂，模板只是預設列）、`guessBeta`（L 2／R −1／B 0／其他 1）、`rebalancePlan`（任意多檔、新投入、零股／整張取整：買捨去、賣四捨五入、整張不超賣、現金變負就從最大買單減）＋`tests/rebalance.test.js`（6 項手算：範例 0050 2,000 股@195.5、00631L 9,000 股@26.3、現金 172,300、新投入 5 萬 → 總額 85 萬、買 173／695 股、現金 170,200、曝險 1.08→1.10；正二漲到 40 → 零股賣 2,075 股、整張賣 2 張；債版建倉 00679B 5,263 股）；`stocks.js` 加 00679B；舊 `TEMPLATES`／`rebalance` 保留。卡通提示 `rebalance-01`→`out/rebalance-comic.png`、`rebalance-02`→`out/rebalance-step1.png`；任務書 `collab/to-codex.md`（③ v1：`betaHoldingsInput` 加 `kind:'mix'`＋頁面＋生圖）待 Codex 面板做。框架 v5.8。tests 131 全過。
  - **已上線（2026-11-09）**：Codex 一輪過（`kind:'mix'`＋頁面＋兩張圖，0 次重生），Opus 未修改；兩張圖逐字核對無誤（step1 老師多了眼鏡，不影響），轉 `img/rebalance/comic.webp`、`step1.webp`。無頭 Chrome 實測範例 8 項全對；手動「532 債版 → 模板代號自動抓價 → 00631L 10,000 股、現金 25 萬 → 比例 90% 被擋 → 整張」00679B 買 5 張、00631L 不動、現金 115,550、曝險 1.03 與手算一致。tests 131、smoke 15 全過。舊 `img/rebalance/532-stock.svg` 頁面已不用，留著。
- **⑥⑧ 進度（2026-11-09，Opus）**：`decayPlan`（decay.js）、`drawdownPlan`（drawdown.js）＋`tests/wizard68.test.js`（7 項，封閉公式：±5% 震盪 20 天、100 萬 → 大盤 975,279、以為 950,559、正二 904,382；每年 1% 費用 250 天；0050 1,000 股 200→150 → 跌 25%、要漲 33.3%、虧 50,000、8% 約 3.7 年；高點 18,000→15,300；紀錄 130→65）。卡通提示四張 `decay-01/02`、`drawdown-01/02`；任務書 `collab/to-codex.md`（⑥⑧ v1：兩頁＋四張圖一份）待 Codex 面板做。框架 v5.9。tests 138 全過。
  - **已上線（2026-11-09）**：Codex 一輪過（兩頁＋四張圖，decay-comic、drawdown-comic 各重生 1 次）；四張圖逐字核對無誤（decay-step1 多了角色名牌，不影響），轉 `img/decay/`、`img/drawdown/` 的 `comic.webp`、`step1.webp`。Opus 改三處小事：⑧ 紀錄欄拿掉「（選填）」、⑧「現在離最高點」公式補「1 −」、⑥ 圖表座標不再出現「-0%」。無頭 Chrome 實測：⑥ 範例（−2.5%／−4.9%／−9.6%、少 46,177）、手動一路跌 30% 250 天＋費用 1% → 正二 −51.5%（手算一致）；⑧ 範例（25%／33.3%／50,000／3.7 年）、貼紀錄 130→65、現在離最高 15.4%、0050 自動抓價。tests 138、smoke 15 全過。Codex 做法：第 2 步標題／提示依第 1 步選擇改 `steps[1]`（wizard 每次 render 讀 steps，可行）。
- **A 類改精靈全部完成**（②③④⑤⑥⑦⑧⑨⑩⑪⑮⑲）。
- **科普範圍追加（使用者 2026-11-09）**：首頁加「科普」分組。① **ETF 入門**（素材現成：[research/R3-ETF常識.md](research/R3-ETF常識.md) 37 條，不用再調研）；② **借錢投資的管道**＝**個人可以借的全部管道**（使用者原話「全部喔，個人可以借的」）：股票質借（銀行／券商不限用途）、融資、融券、借券、個人信貸、房貸增貸／理財型房貸、保單質借，以及其他個人可借管道（例：信用卡預借現金、車貸增貸等，由調研補齊）。要先派 Codex sol 上網調研 **研究 R4**（每種：怎麼借、利率大約、會不會追繳／斷頭、期限、最壞情況、官方來源＋查詢日期），頁面放總比較表並連到 ④⑤⑬；③ 正二教學（FRAMEWORK Gate 6 原規劃）。
  - **順序（使用者定）**：先做 ⑬⑭，科普放後面。⑬ 若需要信貸／房貸數字，先用使用者輸入（利率、月付自己填），不等 R4。
- **⑬⑭ 進度（2026-11-09，Opus）**：`js/core/lifelev.js`（`lifeLeveragePlan`、`loanPayment`、`DEBT_KINDS`；口徑照 HAMR 人生槓桿，不採作者建議倍數）、`js/core/kelly.js`（`kellyPlan`、`leveredGrowth`；每日固定倍數 GBM，借錢段 borrowRate、現金段 cashRate，腰斬機率 0.5^(2ν/(Lσ)²)）＋`tests/lifelev-kelly.test.js`（7 項：房貸 800 萬 2.2% 25 年月付 34,692.69 用逐月攤還驗；⑬ 範例金融淨資產 1,981,000、曝險 1.52、帳面 2.50、總曝險 2.51、結餘 +7,307、現金 5.4 月、生活費 4.1 倍、歸零 65.9%、跌 30% → 1,078,900／1.66；⑭ 範例 8%／20%／3%／1% → 全凱利 1.69（格點搜尋驗）、年化 9.02%、2 倍 8.80%／腰斬 48.1%、1.4 倍 8.84%／22.4%、3.76 倍歸零）；4 個術語（金融淨資產、生活費倍數、波動、凱利倍數）；tools.js 加 ⑬ `lifelev`、⑭ `kelly`（`planned`）；`wizard.js` 檔頭定 `kind:'life'`、`debtsInput`／`readDebts`；卡通提示 `lifelev-01/02`、`kelly-01/02`；任務書 `collab/to-codex.md`（⑬⑭ v1：兩個元件＋兩頁＋四張圖）待 Codex 面板做。框架 v5.10。tests 145 全過。
  - **已上線（2026-11-09）**：Codex 一輪過（`kind:'life'`、`debtsInput`／`readDebts`、兩頁、四張圖 0 次重生）；四張圖逐字核對無誤（四格圖的老師沒戴眼鏡，不影響），轉 `img/lifelev/comic.webp`、`step3.webp`、`img/kelly/comic.webp`、`step1.webp`，兩張卡片 ready。Opus 改三處：沒填收入時每月要付的算式改成「＋」並補總數、沒持股時大跌情境不再以「。」開頭、⑭ 表格「全凱利」去掉重複括號（core label 改「全凱利」）。無頭 Chrome 實測 ⑬⑭ 範例數字全對；手動「沒持股＋質押 100 萬只填利率 3%＋沒收入」：投資金額 placeholder 自動變「留白＝全部」、金融淨資產 −400,000、曝險算不出來、每月要付 52,500。tests 145、smoke 17 全過。
- **⑯⑰⑱ 進度（2026-11-09，Opus）**：`js/core/valuation.js`（`valuationPlan`、`ratiosToBase`、`historyBands`）、`js/core/divtax.js`（`dividendTaxPlan`、`progressiveTax`、`TAX_YEARS`）、`js/core/fx.js`（`fxPlan`、`ratePair`）、`price.js` 加 `fetchDataset`／`fetchRatios`／`fetchFxRate`＋`tests/valuation-divtax-fx.test.js`（10 項：⑯ 範例 580／EPS 32／淨值 140／股利 16 → 480–800、420–700、400–640；⑰ 單身薪資 80 萬股利 30 萬 → 合併 8,120、分開 100,800；高薪 600 萬＋股利 200 萬分開省 160,000；四口之家基本生活費差額 202,000 → 可退 8,500；⑱ 33 萬換 1 萬美元→11,000、33→31.5 → +15,400、拆解 +32,950／−16,500／−500／−550）。5 個術語（每股盈餘、本益比、本淨比、股利合併／分開計稅、匯差）；tools.js 加 ⑯ `valuation`、⑰ `divtax`、⑱ `fx`（`planned`）；卡通提示六張 `valuation-01/02`、`divtax-01/02`、`fx-01/02`；任務書 `collab/to-codex.md`（⑯⑰⑱ v1：三頁＋六張圖）待 Codex 面板做。框架 v5.11。tests 155 全過。
  - 稅率參數（Opus WebSearch 2026-11-09，新聞轉述財政部 2025-11-27 公告；累進差額自行驗算）：115 年度免稅額 101,000（70 歲以上 151,500）、標準 136,000／272,000、薪資 227,000、級距 61／138／277／519 萬；114 年度 97,000／145,500、131,000／262,000、218,000、59／133／266／498 萬、基本生活費 213,000。**115 年度基本生活費未公告（通常 11 月下旬）→ 暫用 213,000，公告後改 `TAX_YEARS[115].basicLiving`、`provisional:false`**。
  - FinMind 實測（匿名可用）：TaiwanStockPER 2330 五年 1,211 筆、分位 16.7／23.4／27.6 倍；0050 無資料（ETF）→ 頁面請使用者自填；TaiwanExchangeRate USD 即期 32.72／32.82、JPY 也有。
  - **已上線（2026-11-09）**：Codex 一輪過（三頁＋六張圖；第一輪 6 次生圖因 PowerShell 把提示序列化成物件字串而畫出無關照片，未交付，修正後各重生 1 次、valuation-step3 2 次）。六張圖逐字核對無誤，轉 `img/valuation/`、`img/divtax/`、`img/fx/` 的 webp，三張卡片 ready。Opus 改一處：⑯ 反推 EPS／淨值／股利改用**證交所比率那天**的收盤價（`fetchCloseOn`；原本用最新收盤價配舊比率，2330 實測 2235 vs 2135 差 4.7%），並取 2 位小數。無頭 Chrome 實測：三頁範例數字全對；2330 → 11-06 收盤 2135 反推 EPS 86.26、五年區間帶入 16.71／23.37／27.61；0050 正確提示自填；⑰ 114 年度四口之家可退 8,500；⑱ 填 2026-01-03 → 抓 01-02 牌告 31.37／31.47、第 3 步自動抓今天 32.72／32.82；390px 無水平捲動。tests 155、smoke 20 全過。
- **下次開工（新 session，從這裡接）**：計算機全部完成（②–⑲）。下一步 → 科普（研究 R4 個人借錢管道 → ETF 入門、借錢管道、正二教學）→ UI 統一美化（Neo-brutalism）。另：**115 年度基本生活費公告後（約 11 月下旬）改 `js/core/divtax.js` 的 `TAX_YEARS[115].basicLiving` 與 `provisional:false`**。
- **研究 R4 完成（2026-11-09）**：任務書 `collab/to-codex.md`（R4 v1：個人可借的全部管道，比較表 11 欄 ≥14 列＋新手常見誤解＋待查與矛盾，原文／轉寫照研究 R 規則），驗收 `node scripts/check-r4.mjs`（Opus 寫）。Codex 一輪過：比較表 28 列（利率待查 14）、誤解 12 條、來源 28 個；Opus 抽查融資 130%／166%、信用卡循環上限 15%、當舖 30%／倉棧費 5%、民法 16% 皆與原文一致。報告 [research/R4-個人借錢管道.md](research/R4-個人借錢管道.md)。
- **全站離線（使用者 2026-11-09：「安裝後就直接全部本地可以跑」，Opus 自己做）**：`sw.js` 安裝時預快取整站 124 個檔（約 6 MB），`VERSION`＝整站內容雜湊，網站一改就重新下載整份；連不上就用手機裡那份，不靠 GitHub。清單與版本由 `node scripts/gen-precache.mjs` 產生，`tests/pwa.test.js` 會擋忘記重跑。**之後每次改網站檔案（含 Codex 任務），commit 前都要跑 `node scripts/gen-precache.mjs`**；任務書 PROOF_CMD 改成 `node scripts/gen-precache.mjs && npm.cmd test`。無頭 Chrome 實測：只開首頁一次 → 關掉伺服器 → ⑭⑱⑨（沒開過）與首頁照常、範例能算、圖片沒破。仍要網路：FinMind 抓價（抓不到改手動填）。
- **UI v1 已上線（2026-11-09）**：Codex 一輪過（app.css 150→183 行、`references(items)`、科普用 `.article`／`.compare-wrap`／`.refs`；淺色橘紅小字對比 3.1 不足 → 連結與編號改黑字，橘紅只用在底色與線條），Opus 未修改。check-ui OK、tests 155、smoke 20 全過；無頭 Chrome 截圖 390 淺／深、1280、首頁、精靈第 1 步皆正常。下一步＝科普（ETF 入門 R3、借錢管道 R4、商品與獲利方式 R5、基本術語 R5、正二教學）。
- **研究 R5 完成（2026-11-09）**：Codex 一輪過：商品 20 列（不建議 9）、獲利方式 7 列、術語 48 列、來源 35 個（全為官方：證交所、櫃買、期交所、集保、財政部、金管會、健保署、投信投顧公會，及券商／銀行官網）。Opus 抽查證交稅 0.3%／ETF 0.1%／當沖 0.15% 至 2027-12-31、期交稅股價類十萬分之 2、選擇權權利金千分之 1、健保 2.11% 皆與原文一致。注意：債券 ETF 證交稅停徵現行到 2026-12-31，延長至 2036 尚是草案（科普頁寫現行並註記）。報告 [research/R5-商品與獲利方式.md](research/R5-商品與獲利方式.md)、[research/R5-基本術語.md](research/R5-基本術語.md)。
- **UI 統一美化任務書（2026-11-09，Opus）**：使用者「懶得看舊 UI」→ Opus 自己對照樣板列 12 個醜點，`collab/to-codex-ui.md`（UI v1：重寫 `css/app.css`＋token 照抄＋結果卡依 tone 填色用 `:has()`＋科普用 `.article`／`.compare-wrap`（寬表第一欄 sticky）／`.refs`＋`components.js` 新增 `references(items)`；不用外部字型以保離線），**R5 做完才派**，回報 `collab/from-codex-ui.md`；驗收 `node scripts/check-ui.mjs && node scripts/gen-precache.mjs && npm.cmd test`＋Opus 跑 smoke、截 390／1280 淺深色給使用者看前後對比。順序（使用者同意）：R5 → UI → 科普。
- **科普分兩份任務書（使用者 2026-11-09 拍板）**：股票基本術語＝**獨立一頁**；分兩份派 Codex，**都要卡通圖**。
  - **科普一**（⑳ ETF 入門 `etf101`、㉑ 借錢投資的管道 `loans`、㉒ 商品與賺錢方式 `products`）：Opus 已在 `tools.js` 加 `science` 分組＋三張卡（`planned`），寫好驗收 `scripts/check-kepu.mjs`（資料檔筆數、百分比與網址必須出自 R3／R4／R5、頁面元件、PNG）、六張卡通提示 `etf101-01/02`、`loans-01/02`、`products-01/02`（→ `out/<id>-comic.png`、`<id>-map.png`），任務書 `collab/to-codex.md`（科普一 v1）待 Codex 面板做。內容放 `js/data/etf101.js`／`loans.js`／`products.js`，頁面只排版。Codex 回報後 Opus：核對圖、轉 `img/<id>/comic.webp`、`map.webp`、改 ready、跑 smoke、抽查數字與白話。
  - **科普一已上線（2026-11-09）**：Codex 一輪過（R3 37 主題不合併、R4 28 列〔比較表 14＋展開 14〕、誤解 12、待查 17、R5 商品 20〔2/9/9〕、賺錢方式 7；六張圖 products-comic 重生 1 次），Opus 未修改內容；六張圖逐字核對無誤，轉 `img/<id>/comic.webp`、`map.webp`，三張卡片 ready。Opus 重跑 check-kepu OK、tests 155、smoke 22 全過；抽查借錢表 14 列利率與非百分比數字（萬分之八、3.5%加150元、15,000 元、加 1.5 個百分點）皆與 R4 一致；CDP 390px 截圖排版正常。注意：表格文字偏專業（例「130% 以上僅暫緩」），使用者若嫌難懂，UI／文案統一修時再白話化。
  - **科普二**（㉓ 股票基本術語〔R5 術語 48 列〕、㉔ 正二教學〔含大仁 50/50 原文結果與限制〕）：科普一驗收後再寫任務書。
  - **科普二任務書（2026-11-09，Opus）**：`tools.js` 加 ㉓ `basics`（科普組）、㉔ `zr101`（放「正二教學」組第一張，`planned`）；Opus 寫 [research/R6-正二教學素材.md](research/R6-正二教學素材.md)（由 zr-calc 正二策略重新調查第一、二、五節＋交接檔大仁數字重寫，數字手算核對）；驗收 `scripts/check-kepu2.mjs`（R5 48 術語一字不差全收、ZR_MIXES／DAJEN／ZR_WAYS／ZR_STEPS 逐字比對、百分比與網址溯源、頁面元件、PNG、⑳ leveraged 節加 ㉔ 連結）；卡通提示四張 `basics-01/02`、`zr101-01/02`（→ `out/<id>-comic.png`、`<id>-map.png`）；任務書 `collab/to-codex.md`（科普二 v1）待 Codex 面板做。Codex 回報後 Opus：核對圖、轉 `img/<id>/comic.webp`、`map.webp`、改 ready、跑 smoke（預期 24 頁）、抽查白話。
  - **科普二已上線（2026-11-09）**：Codex 一輪過（四張圖：zr101-comic、zr101-map 各重生 1 次），Opus 只改兩個 html 的 `<title>`（Codex 照抄樣板沒改成「股票基本術語」「正二教學」）；四張圖逐字核對無誤（basics-comic 手機多一顆裝飾用「買進」鈕，不影響），轉 `img/basics/`、`img/zr101/` 的 `comic.webp`、`map.webp`，兩張卡片 ready。check-kepu2 OK、tests 155、smoke 24 全過。Codex 自行加 `ZR_PERIODIC`（配回例子與近似倍數放資料檔）。術語例子仍偏制度用語，文案統一修時再白話化。
- **網站改名（使用者 2026-11-09）**：「正2工具箱與股市學堂」（主畫面短名「正2工具箱」）；各頁 `<title>` 格式「頁名｜正2工具箱與股市學堂」，新頁照此。
- **現況（2026-11-09）**：計算機 ②–⑲、科普 ⑳–㉔ 全部完成，沒有排定的工作。
- **待考慮（使用者 2026-11-09：先列考慮，不主動做）**：
  1. 115 年度基本生活費（財政部約 11 月下旬公告）→ 改 `js/core/divtax.js` 的 `TAX_YEARS[115].basicLiving` 與 `provisional:false`。使用者說要做再做。
  2. 文案統一白話化（術語例子、科普表格偏制度用語）：使用者看過覺得要改再做。
- **① 移除（使用者 2026-11-09：「工具箱本身就有，就連到那裡；舊版那個不同專案留著」）**：首頁拿掉 ① 卡片與捷徑；⑪ 副標加「朋友那格『正二平衡計算器』的新版」；`tools/calc-guide.html` 改成轉址（`#token` → `token.html`，其他 → `exposure.html`）；FinMind token 教學搬到 `tools/token.html`＋`js/data/token.js`（文案改成工具箱用法，不是首頁卡片），各計算機 token 欄連到這裡；刪 `js/pages/calc-guide.js`、`js/data/calcGuide.js`、`img/calc-guide/`。舊專案 `zr-calc` 不動。同時修 ⑪ 對照表 ⑬⑭ 還寫「製作中」→ 改成連結。smoke 19 頁（少了 ①）。
- **引用規則（使用者 2026-11-09）**：外部網站內容預設**完全 AI 重寫**（原文最多引一句加引號，做法出處寫「做法出自 某某」＋連結）；要照抄文字或圖必須網站同意並標「引用自」，目前無同意 → 不照抄。UI 美化時每頁底部加「參考資料」（名稱＋連結），科普頁照此格式。
- **科普範圍再追加（使用者 2026-11-09）**：④ **股票基本術語**（補辭典沒有的最基本詞：上市櫃、集保、交割、委託單、漲跌停、T+2…）；⑤ **個人（非專業投資人）可交易的股票相關商品與獲利方式圖文詳解**（股票、零股、興櫃、ETF、ETN、權證、期貨、選擇權、可轉債、債券、基金、複委託、TDR、REITs、借券出借、當沖；價差、股利、利息等）。研究 **R5** 任務書 `collab/to-codex-r5.md`（R4 做完才做，回報 `collab/from-codex-r5.md`），驗收 `node scripts/check-r5.mjs`。科普頁共五頁：ETF 入門（R3）、借錢管道（R4）、商品與獲利方式（R5）、股票基本術語（R5，併入辭典或獨立頁待定）、正二教學。
- （舊）⑥ ⑧ 改精靈（無持股，輸入少，步驟可以短）。全部 A 類做完 → ⑬⑭ → ⑯⑰⑱ → UI 統一美化（Neo-brutalism）。
  - 注意：股票事件換算（`core/events.js`）其他工具目前用不到（都用券商 App 現在的股數／成本）；之後若有工具要比歷史價格，直接用 `fetchEvents`＋`adjustBasePrice`。
- **再下一步（舊）**：⑪ 完成（Gate 7 併入）。之後「其餘 A 類改精靈」（先列清單給使用者看）。原文：⑮ 平均成本（加碼／攤平後均價），照 ⑦ 格式「core＋測試由 Opus 寫，頁面＋生圖一份任務書」。（原文：⑤ 融資融券（core 由 Opus 寫：研究 R2-06 RSI20 融資融券試算＋R2-01 證交所指南；併融券、整戶維持率；任務書照 ⑦ 格式「頁面＋生圖一份」）→ ⑲ 退休提領（使用者 2026-11-09 定：todo2 財務計算機只納入退休提領，⑦ 之後加「停扣後再滾」選項；詳見 [research/候選清單.md](research/候選清單.md) 末節）。）

**下次開工順序（Opus）**：
1. 先跟使用者確認上面「目標樣子」，用 1–2 個畫面草圖（ASCII 或 artifact）對齊，**沒對齊不寫程式**。
2. 派 luna／DeepSeek Flash 讀 77 筆資料，**先分兩類**：(a) 有計算方法 → 整理成「方法 → 需要的輸入 → 輸出 → 對應現有 core 函式或缺什麼」；(b) 純科普 → 只記可用在哪個科普頁或解說。Opus 核對後，把 (a) 交給使用者挑選與排序。
2b. **Opus 自己調研（使用者 2026-11-08 要求）：投資新手和老手實際會用到的計算機**，不限於 77 筆資料。做法：上網查台灣常見的投資計算機網站與 App、券商工具、PTT／Dcard 常被問的計算問題，整理成「計算機 → 誰會用 → 輸入 → 輸出 → 有多常被問」，和第 2 步的 (a) 合併去重後，交給使用者挑選與排序。（GPT／DeepSeek 不能上網，這一步由 Opus 用 WebSearch，或照 deep-research 流程做。）
   初步清單（Opus 憑印象列的起點，調研時要驗證、補齊）：
   - 交易基本：買賣損益與報酬率（含手續費、證交稅、ETF 稅率較低、零股、券商折扣）、加碼／攤平後的平均成本、損益兩平價、停損停利價。
   - 股息：殖利率、除權息參考價、填息、股票股利配股、二代健保補充保費、股利所得合併／分開計稅。
   - 長期：定期定額（含每月扣款日、手續費下限）、單筆 vs 定期定額、複利與年化報酬（CAGR）、存股達到目標要幾年、退休提領 4% 法則。
   - 信用交易：融資維持率與追繳價、融券、整戶維持率、當沖損益（證交稅減半）。
   - 槓桿與借貸：質押（已有 ④）、借錢投資的利息成本 vs 預期報酬、信貸／房貸增貸投資。
   - 估價：本益比、本淨比、殖利率估價法（便宜價／合理價／昂貴價）。
   - 正二相關：已有 ②③④⑥⑧⑪，以及 77 筆資料裡的變種策略。
   - 其他：ETF 折溢價、外幣／美股換匯成本、資產配置再平衡（任意比例）。
3. Opus 定精靈框架：`components.js` 新增精靈元件（步驟、上一步／下一步、進度、每步驗證）、持股輸入元件（代號＋股數＋買入價，現價自動抓），以及 FinMind 抓價與 token 儲存的模組；升框架 v5。先拿一個工具（建議 ⑪ 目標倍數或 ④ 質押）做成樣板，給使用者看過再照抄。
4. 之後才分批派 Codex 改各工具、做新工具。


- 現行版本：決策 2026-11-08（[decision/決策-2026-11-08.md](decision/決策-2026-11-08.md)）；框架 **2026-11-09 v5.11**（core 另有 2026-11-25 v5.12 dca 擴充）（[FRAMEWORK.md](FRAMEWORK.md)）
- 狀態：**Gate 3a 完成**（2026-11-08，① 逐欄教程＋token 教學，Codex sol 一輪過、Opus 未修改）。PROOF_CMD 實測：tests 51 全過；smoke pages 9 全過。Gate 0–2 同日完成。
- 手機實機：使用者 2026-11-08 回報線上版可以打開。尚未確認：加到主畫面、離線開啟。
- （以下 Gate 4–7 計畫已被上方「方向修正」取代，待重排；內容與大仁數字仍可用）
- **使用者 2026-11-08 晚追加三件事**（順序：計算機 → 科普 → 朋友計算機；細節見 FRAMEWORK 第 7 節 Gate 5–7）：
  1. 計算機：Gate 4 四個之外，加 ⑬ 人生槓桿體檢、⑭ 幾倍槓桿最划算（凱利）。歷史回測不做。
  2. 科普：「正二教學」組加圖文頁，含**大仁 50/50 對比 0050**——只顯示原文結果：2014/10/31–2022/05/26、起始 100 萬（正二 50 萬＋現金 50 萬）、漲跌超過 50% 配回、共 4 次（2017/06/03、2019/10/22、2020/11/09、2021/01/19）；50/50 期末 255.3 萬（+155.37%）、0050 期末 237.5 萬（+137.58%）。原文無年化與最大回撤、未說明費用與 0050 是否含息、第三次配回後現金前後寫 99.5 萬與 99.9 萬不一致 → 頁面標「原作者回測，工具箱未重算」並列這些限制。來源：letf.com.tw「50正2槓桿ETF搭配再平衡，輕鬆打敗0050」（資料庫 C01）。
  3. 朋友計算機：工具箱內做帶指導版（推翻 FRAMEWORK 第 8 節），算法照抄線上版、原頁不動。
- 下一步＝**Gate 4**（⑤ 融資維持率〔併融券、整戶維持率〕、⑦ 定期定額／CAGR、⑨ 交易成本、⑩ 股息殖利率）。新對話開工順序：
  1. Opus 在 `js/core/` 新增 `margin.js`、`dca.js`、`cost.js`、`dividend.js` 純函式＋測試（含每頁範例數字的鎖定測試，照 Gate 2b 的 `pledge ④ page example` 寫法），更新 FRAMEWORK 第 3 節表格並升版 v5。
  2. 每個工具一張圖：寫 `docs/figures/<id>-<名>.md`，用 `batch` 派免費 sol（`--sol --effort high`），無頭 Chrome 淺／深色截圖核對數字。
  3. 四個工具量大，建議拆 4a（⑤⑨）、4b（⑦⑩）兩份任務書，各派一次 Codex 面板。
  4. 驗收：`npm test` 數字、`npm run smoke`、讀頁面程式，過了 commit＋push。
- Gate 7 備忘：線上版 `calc()` 原始碼直接抓 https://tongxiaooppo-boop.github.io/zr-calc/ （只讀）；與 ⑪ 的 4 處差異已寫在 `js/data/calcGuide.js` 的 `DIFFERENCES`，移植時要讓新版與線上版同輸入同輸出（寫比對測試），不是照 ⑪ 的行為。
- 今天（2026-11-08）結束時：master＝origin/master，工作目錄乾淨；tests 51、smoke pages 9 全過；Codex 面板沒有進行中的任務（`collab/to-codex.md` 是已完成的 3a）。
- **已部署**（2026-11-08，使用者同意公開）：https://tongxiaooppo-boop.github.io/zr-toolbox/ （GitHub `tongxiaooppo-boop/zr-toolbox`，public，Pages 來源 `master` 根目錄，MIT）。之後每個 Gate 驗收完 `git push` 就會更新（Pages 約 1 分鐘生效）。
- **Codex 面板環境限制**（Gate 1 發現）：PowerShell 擋 `npm.ps1`，要用 `npm.cmd`；沙箱裡 `npm run smoke` 開不了無頭 Chrome 會卡住。任務書的 PROOF_CMD 改成：Codex 只跑 `npm.cmd test`，smoke 由 Opus 跑。
- 驗收指令：`npm test && npm run smoke`（現行預期：tests 196 全過、smoke pages 28 全過）。
- 使用者 2026-11-08 補充：工具箱分四大類（正二教學／正二變種／正二槓桿／其他股票計算機，含融資等原 v2 項目），**每個工具都要圖文解說，圖由 sol 畫**（流程見 FRAMEWORK.md 第 5 節）。（「⑪ 擔任白話版、不另做」已被 Gate 7 推翻，見上方追加三件事。）

## 這是什麼

「正二與股市計算機工具箱」：手機優先的靜態 PWA，首頁是卡片，術語教學藏在工具裡面。由 `D:\ok\zr-calc` 的研究頁與 77 筆資料重新定義而來（使用者 2026-11-08）。

## 可沿用的舊資產（不在本 repo，要用時複製並註明出處）

| 路徑 | 內容 | 用在 |
|---|---|---|
| `D:\ok\zr-calc\research-model.js`＋`tests\research.test.cjs` | 50/50 觸發、時間制再平衡、質押壓測、目標 Beta 純函式，20 項測試 | 工具 ②③④⑪ |
| `D:\ok\zr-calc\index.html` | 原計算機（本機副本；與線上版不同，見下方） | 工具 ① 導覽 |
| `D:\ok\zr-calc2\` | P0 重構版（core/strategies/storage，31 項測試，3 commits，未上線） | 參考，決策已擱置 P0 |
| `D:\ok\zr-calc\docs\正二策略重新調查-2026-11-08.md` | 策略規則、公式推導、來源 | 各工具的教學文案 |
| `D:\ok\zr-calc\資料蒐集\2026-11-08_正二資料庫\` | 77 筆來源（含 25 個網路計算機比較） | 辭典、出處 |
| `D:\ok\zr-calc\資料蒐集\正2serial.pdf` | AI 科普；錯誤清單見 decision/brief.md 第 4 點 | 股版／債版、迷思澄清 |

## 使用者已定（2026-11-08）

1. 原計算機線上版：https://tongxiaooppo-boop.github.io/zr-calc/ （GitHub `tongxiaooppo-boop/zr-calc`，public，main，最後 push 2026-11-04）。
2. 部署：工具箱**獨立部署**（新 repo／新 Pages）。
3. **舊案完全不改**（使用者 2026-11-08）：不改 `tongxiaooppo-boop/zr-calc` repo、不在原頁加入口或導覽。原決策 D3（原頁加導覽、ⓘ、副標）與原頁的 token 402 處理、PWA 更新提示**作廢**。
   - 工具 ① 改為在工具箱內做：(a) 原計算機逐欄教程（對照線上版欄位：持股、正二、現金與負債、目標 Beta、口徑、允許借款、FinMind token），工具箱可以單向連到原頁；(b) 是否另做同公式的白話版計算機（含 token 402 教學）→ Gate 0 時由 Opus 提案、使用者拍板。
   - 教程以**線上版**欄位為準（本機 `D:\ok\zr-calc\index.html`、`D:\ok\zr-calc2\index.html` 都和線上不同，不能當依據）。
   - FinMind token 申請教學（免費會員每小時 600 次）放在工具箱內。

## 派工方式（使用者 2026-11-08 指定）

- Gate 1 起寫程式一律派**訂閱 Codex sol**，走 VS Code 右側 Codex 面板＋md（命令列沙箱壞，`codex-stage.sh` 暫不能用）：
  1. Opus 寫 `collab/to-codex.md`（任務書：要讀的檔案、要改的檔案、照抄的樣板 `js/pages/trigger5050.js`、PROOF_CMD 與預期輸出、回報欄位），commit 到 master。
  2. 請使用者在面板打：「讀 collab/to-codex.md 照做，完成寫 collab/from-codex.md」。
  3. 使用者說做完 → Opus 讀回報、看 `git diff`、自己重跑 `npm test && npm run smoke`，修正最多 2 輪。
- 直接在本專案目錄做，不複製 repo。面板不能用或使用者不在 → 改派 Sonnet 子代理。
- 圖解不在任務書裡：Opus 派免費 sol 一次問答畫好、核對完放進 `img/<id>/`，Codex 只用 `figure()` 放進頁面。
- 一次一個 Gate，每輪約 3 步；Codex 不得改 `js/core`、測試預期值、`components.js` 介面，覺得要改就停下寫進回報。

## Gate 規劃（定稿見 FRAMEWORK.md 第 7 節）

- Gate 0 ✅（Opus）：core 全部純函式已實作（research-model 移植＋新寫），40 項單元測試＋4 項資料一致性測試；共用 UI 元件；首頁；工具 ② 已完成並當樣板；冒煙測試 `scripts/smoke.mjs`。
- Gate 1（Codex sol）：⑫ 術語辭典（18 個必備詞）＋ ③ 定期配比再平衡。
- Gate 2：④⑥⑧⑪（開工前 Opus 補 `lineChart` 簽名）。
- Gate 3：①、FinMind token 教學、PWA 與更新提示、部署（新 repo；免費 GitHub Pages 需 public repo，公開前照全域規則檢查）。
- Gate 4：⑤ 融資維持率、⑦ 定期定額／CAGR、⑨ 交易成本、⑩ 股息殖利率（原決策列 v2，使用者 2026-11-08 納入）。
