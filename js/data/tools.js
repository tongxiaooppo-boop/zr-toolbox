// 首頁卡片與捷徑清單。status 'ready' 才會在首頁可點；新工具做完時把 status 改成 'ready'。
// group：首頁大區（使用者 2026-11-26：縮短首頁，分 4 區、預設收合；前 3 區＝入門三件事，正2 降為第 4 區）。
// sub：只有 group 'zr' 用，對應 ZR_SUBS 的小標。
// terms：這個工具頁會用到的術語 id（必須存在於 glossary.js，測試會檢查）。
export const GROUPS = Object.freeze([
  { id: 'self', title: '認識自己', line: '先測出你能承受多少漲跌，再看適合什麼商品' },
  { id: 'science', title: '股票常識', line: '下單、商品、ETF、通膨、股災、借錢……先懂再買' },
  { id: 'calc', title: '計算機', line: '定期定額、成本、股息、報稅、退休，一步一步算' },
  { id: 'zr', title: '正2 專區', line: '正2 是什麼、怎麼配、加槓桿前先算風險' }
]);
export const ZR_SUBS = Object.freeze([
  { id: 'learn', title: '入門' },
  { id: 'variants', title: '做法' },
  { id: 'leverage', title: '加槓桿' }
]);
// 2026-11-25 使用者：編號 no 是工具代號（照做出來的先後），不代表排列順序，首頁不顯示。

export const TOOLS = Object.freeze([
  { id: 'zr101', no: '㉔', group: 'zr', sub: 'learn', title: '正二教學', oneLine: '正二是什麼、為什麼不是整段 2 倍、常見做法與大仁 50/50 原文結果，照順序帶你用工具', href: 'tools/zr101.html', gate: 6, status: 'ready', terms: ['daily-2x', 'volatility-decay', 'rebalance', 'exposure'] },
  { id: 'yearcheck', no: '㉘', group: 'zr', sub: 'learn', title: '年初 100 萬，現在變多少', oneLine: '今年年初投入 100 萬，正2 四種做法和 0050、0056、00981A 長抱，到現在各變多少、中間怎麼起伏', href: 'tools/yearcheck.html', gate: 6, status: 'ready', terms: [] },
  { id: 'longrun', no: '㉚', group: 'zr', sub: 'learn', title: '正2 上市以來，每年變多少', oneLine: '00675L 上市那天投入 100 萬放到現在，和每年年初各投入 100 萬，正2 四種做法對比 0050', href: 'tools/longrun.html', gate: 6, status: 'ready', terms: [] },
  { id: 'recover', no: '㉕', group: 'zr', sub: 'learn', title: '正2 虧了，要漲多少才回本', oneLine: '正2 虧 X%，自己要漲多少、大盤要漲多少；不動、攤平、換 0050 三條路並排比較', href: 'tools/recover.html', gate: 6, status: 'ready', terms: ['daily-2x', 'volatility-decay', 'recovery-gain'] },
  { id: 'decay', no: '⑥', group: 'zr', sub: 'learn', title: '正二不是兩倍？', oneLine: '每日 2 倍的複利偏離與波動耗損', href: 'tools/decay.html', gate: 2, status: 'ready', terms: ['daily-2x', 'volatility-decay', 'tracking-error'] },
  { id: 'glossary', no: '⑫', group: 'science', title: '術語辭典', oneLine: 'Beta、維持率、口徑、再平衡……一句白話', href: 'tools/glossary.html', gate: 1, status: 'ready', terms: [] },
  { id: 'trigger5050', no: '②', group: 'zr', sub: 'variants', title: '50/50 觸發提醒', oneLine: '正二漲跌一半時，配回正二、現金各半', href: 'tools/trigger5050.html', gate: 0, status: 'ready', terms: ['daily-2x', 'rebalance', 'base-price'] },
  { id: 'rebalance', no: '③', group: 'zr', sub: 'variants', title: '定期配比再平衡', oneLine: '多檔照比例配回，算出每檔要買賣幾股', href: 'tools/rebalance.html', gate: 1, status: 'ready', terms: ['rebalance', 'beta', 'exposure'] },
  { id: 'exposure', no: '⑪', group: 'zr', sub: 'leverage', title: '正二要買多少', oneLine: '朋友那格「正二平衡計算器」的新版：想要整體等於幾倍大盤？算出正二要買賣多少、錢夠不夠', href: 'tools/exposure.html', gate: 7, status: 'ready', terms: ['exposure', 'beta', 'net-assets', 'basis', 'leverage-ratio', 'daily-2x'] },
  { id: 'pledge', no: '④', group: 'zr', sub: 'leverage', title: '質押壓力測試', oneLine: '大盤跌多少會被追繳？還款與補擔保分開算', href: 'tools/pledge.html', gate: 2, status: 'ready', terms: ['pledge', 'maintenance-ratio', 'margin-call'] },
  { id: 'lifelev', no: '⑬', group: 'zr', sub: 'leverage', title: '人生槓桿體檢', oneLine: '房貸、信貸、質押一起算：你其實開了幾倍槓桿？', href: 'tools/lifelev.html', gate: 5, status: 'ready', terms: ['financial-net', 'life-multiple', 'exposure', 'leverage-ratio'] },
  { id: 'kelly', no: '⑭', group: 'zr', sub: 'leverage', title: '幾倍槓桿最划算', oneLine: '凱利倍數：倍數對長期報酬，過頭反而賺更少', href: 'tools/kelly.html', gate: 5, status: 'ready', terms: ['kelly', 'volatility', 'leverage-ratio', 'daily-2x'] },
  { id: 'drawdown', no: '⑧', group: 'calc', title: '跌多少要漲多少才回本', oneLine: '最大回撤與回本所需漲幅', href: 'tools/drawdown.html', gate: 2, status: 'ready', terms: ['drawdown', 'recovery-gain'] },
  { id: 'margin', no: '⑤', group: 'calc', title: '融資融券維持率', oneLine: '融資、融券、整戶維持率：跌多少被追繳、要補多少', href: 'tools/margin.html', gate: 4, status: 'ready', terms: ['margin-trading', 'short-selling', 'account-ratio', 'margin-call'] },
  { id: 'dca', no: '⑦', group: 'calc', title: '定期定額與持續投入', oneLine: '每月扣款滾出多少、為什麼要持續投入', href: 'tools/dca.html', gate: 4, status: 'ready', terms: ['dca', 'compound-interest', 'cagr'] },
  { id: 'cost', no: '⑨', group: 'calc', title: '買賣成本與損益', oneLine: '手續費、證交稅、零股、當沖，賣多少才不虧', href: 'tools/cost.html', gate: 4, status: 'ready', terms: ['broker-fee', 'transaction-tax', 'break-even-price', 'tick-size'] },
  { id: 'avgcost', no: '⑮', group: 'calc', title: '平均成本與攤平', oneLine: '分好幾次買，平均每股多少錢？再買多少能攤到目標價', href: 'tools/avgcost.html', gate: 4, status: 'ready', terms: ['average-cost', 'averaging-down', 'broker-fee', 'break-even-price'] },
  { id: 'dividend', no: '⑩', group: 'calc', title: '股息與除權息', oneLine: '領多少股利、扣多少健保費、除息後股價、填息', href: 'tools/dividend.html', gate: 4, status: 'ready', terms: ['ex-dividend', 'dividend-yield', 'fill-dividend', 'nhi-premium'] },
  { id: 'valuation', no: '⑯', group: 'calc', title: '股價估價', oneLine: '用本益比、本淨比、殖利率算便宜價、合理價、昂貴價', href: 'tools/valuation.html', gate: 4, status: 'ready', terms: ['eps', 'pe-ratio', 'pb-ratio', 'dividend-yield'] },
  { id: 'divtax', no: '⑰', group: 'calc', title: '股利要怎麼報稅', oneLine: '股利合併計稅還是分開計稅，哪一種繳比較少', href: 'tools/divtax.html', gate: 4, status: 'ready', terms: ['dividend-tax', 'dividend-yield', 'nhi-premium'] },
  { id: 'fx', no: '⑱', group: 'calc', title: '換匯成本與海外損益', oneLine: '換外幣的價差、匯率變動，換回台幣到底賺多少', href: 'tools/fx.html', gate: 4, status: 'ready', terms: ['fx-spread'] },
  { id: 'retire', no: '⑲', group: 'calc', title: '退休提領', oneLine: '退休存的錢每月能領多少、要存多少才夠', href: 'tools/retire.html', gate: 4, status: 'ready', terms: ['four-percent-rule', 'inflation', 'real-value', 'compound-interest'] },
  { id: 'riskquiz', no: '㉖', group: 'self', title: '投資屬性測驗', oneLine: '10 題測出你是保守、穩健、成長還是積極型，以及三桶資金怎麼分', href: 'tools/riskquiz.html', gate: 6, status: 'ready', terms: [] },
  { id: 'riskprofile', no: '㉗', group: 'self', title: '投資屬性是什麼', oneLine: '保守、穩健、成長、積極差在哪？各自對應什麼商品、為什麼', href: 'tools/riskprofile.html', gate: 6, status: 'ready', terms: [] },
  { id: 'basics', no: '㉓', group: 'science', title: '股票基本術語', oneLine: '上市櫃、集保、交割、委託單、漲跌停、T+2……下單前要懂的 48 個詞', href: 'tools/basics.html', gate: 6, status: 'ready', terms: [] },
  { id: 'etf101', no: '⑳', group: 'science', title: 'ETF 入門', oneLine: 'ETF 是什麼、費用怎麼算、配息與正二要注意什麼', href: 'tools/etf101.html', gate: 6, status: 'ready', terms: [] },
  { id: 'products', no: '㉒', group: 'science', title: '商品與賺錢方式', oneLine: '股票、ETF、債券、權證、期貨……怎麼賺、怎麼虧、適不適合新手', href: 'tools/products.html', gate: 6, status: 'ready', terms: [] },
  { id: 'whyinvest', no: '㉛', group: 'science', title: '錢放著不動會怎樣', oneLine: '75 秒短片加圖表：2008 年的 100 萬，放現金、定存、黃金、0050，跟物價和房價比，現在各剩多少', href: 'tools/whyinvest.html', gate: 6, status: 'ready', terms: ['inflation', 'real-value'] },
  { id: 'crash', no: '㉙', group: 'science', title: '股災與心態', oneLine: '台股跌過幾次大的、花多久回來、正2 當時跌多少，跌的時候先檢查什麼', href: 'tools/crash.html', gate: 6, status: 'ready', terms: [] },
  { id: 'loans', no: '㉑', group: 'science', title: '借錢投資的管道', oneLine: '質借、融資、信貸、房貸、保單……利息、追繳、最壞情況一次比', href: 'tools/loans.html', gate: 6, status: 'ready', terms: [] }
]);

export const SHORTCUTS = Object.freeze([
  { label: '我的正二要買多少？', toolId: 'exposure' },
  { label: '我的正二要不要再平衡？', toolId: 'trigger5050' },
  { label: '質押買正二，跌多少會被追繳？', toolId: 'pledge' }
]);

// 新手路線（使用者 2026-11-25 同意，決策 docs/decision/決策-2026-11-25-科普梳理.md）。
// 首頁頂端照這個順序列出；每頁用 components.js 的 pathNav(id) 顯示「你在第幾步、下一步」。
// ids 只放已存在 TOOLS 的 id；㉙ crash 已列入第 3 步；㉛ whyinvest 是第 3 步開頭（2026-12-22）；㉕ recover 已列入，planned 時 pathPlace 會跳過。
export const PATH = Object.freeze([
  { step: 1, title: '認識自己', question: '我能承受多少漲跌？', ids: ['riskquiz', 'riskprofile'] },
  { step: 2, title: '認識市場', question: '股票怎麼買？有哪些商品？', ids: ['basics', 'products', 'etf101'] },
  { step: 3, title: '為什麼長期投資', question: '錢放著不動會怎樣？為什麼要持續投入？跌了怎麼辦？', ids: ['whyinvest', 'dca', 'crash'] },
  { step: 4, title: '正2 進階', question: '正2 是什麼、怎麼用？', ids: ['zr101', 'decay', 'recover'] },
  { step: 5, title: '借錢投資（最進階）', question: '要不要借錢買？', ids: ['loans'] }
]);

// pathPlace(id) → { step, title, question, next } | null；next＝路線上下一個 ready 的工具（跳過還沒做好的），沒有就 null
export function pathPlace(id) {
  const order = PATH.flatMap(p => p.ids.map(i => ({ id: i, p })));
  const at = order.findIndex(o => o.id === id);
  if (at < 0) return null;
  const { step, title, question } = order[at].p;
  const next = order.slice(at + 1).map(o => TOOLS.find(t => t.id === o.id)).find(t => t && t.status === 'ready') || null;
  return { step, title, question, next };
}
