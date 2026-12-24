// Service worker：安裝時把整站存進手機（全部離線可用、不靠 GitHub）；平常先連網、連不上才用快取（network-first）。
// VERSION 與 PRECACHE 由 scripts/gen-precache.mjs 產生，改了網站任何檔案後要重跑（tests/pwa.test.js 會檢查）。
// 網站一改 VERSION 就變 → 手機下次連網時裝新版 service worker、重新下載整份；連不上就繼續用手機裡那份。
const VERSION = 'ea8e5f9021b8';
const CACHE = 'zr-toolbox-' + VERSION;
const PRECACHE = ["./",
  "css/app.css",
  "icon-192.png",
  "icon-512.png",
  "img/avgcost/comic.webp",
  "img/avgcost/step1.webp",
  "img/basics/comic.webp",
  "img/basics/company.webp",
  "img/basics/fund.webp",
  "img/basics/map.webp",
  "img/basics/market.webp",
  "img/basics/match.webp",
  "img/basics/settle.webp",
  "img/basics/sign.webp",
  "img/common/help-avg-cost.svg",
  "img/common/step-holdings.svg",
  "img/cost/comic.webp",
  "img/cost/step2.webp",
  "img/cost/step3-break-even.svg",
  "img/crash/check.webp",
  "img/crash/curve.svg",
  "img/crash/mind.webp",
  "img/crash/zr.webp",
  "img/dca/comic.webp",
  "img/dca/decades.svg",
  "img/dca/joy.webp",
  "img/dca/step3.webp",
  "img/decay/comic.webp",
  "img/decay/step1.webp",
  "img/decay/two-days.svg",
  "img/dividend/comic.webp",
  "img/dividend/step2.webp",
  "img/divtax/comic.webp",
  "img/divtax/step3.webp",
  "img/drawdown/comic.webp",
  "img/drawdown/recovery.svg",
  "img/drawdown/step1.webp",
  "img/etf101/comic.webp",
  "img/etf101/cost.webp",
  "img/etf101/dividend.webp",
  "img/etf101/map.webp",
  "img/etf101/split.webp",
  "img/exposure/buy-to-1.4.svg",
  "img/exposure/comic.webp",
  "img/exposure/step3.webp",
  "img/exposure/step4.webp",
  "img/fx/comic.webp",
  "img/fx/step1.webp",
  "img/glossary/exposure-basis.svg",
  "img/home/hero.webp",
  "img/kelly/comic.webp",
  "img/kelly/step1.webp",
  "img/lifelev/comic.webp",
  "img/lifelev/step3.webp",
  "img/loans/call.webp",
  "img/loans/comic.webp",
  "img/loans/map.webp",
  "img/loans/worst.webp",
  "img/longrun/.gitkeep",
  "img/margin/comic.webp",
  "img/margin/step1.webp",
  "img/pledge/call-line.svg",
  "img/pledge/comic.webp",
  "img/pledge/help-haircut.svg",
  "img/pledge/step2-debt.svg",
  "img/pledge/step2.webp",
  "img/pledge/step3-ratio-scale.svg",
  "img/products/careful.webp",
  "img/products/comic.webp",
  "img/products/map.webp",
  "img/products/no.webp",
  "img/rebalance/532-stock.svg",
  "img/rebalance/comic.webp",
  "img/rebalance/step1.webp",
  "img/recover/comic.webp",
  "img/recover/need.svg",
  "img/retire/comic.webp",
  "img/retire/joy.webp",
  "img/retire/step3.webp",
  "img/riskprofile/.gitkeep",
  "img/riskprofile/match.webp",
  "img/riskprofile/rr.webp",
  "img/riskquiz/buckets.svg",
  "img/riskquiz/comic.webp",
  "img/trigger5050/comic.webp",
  "img/trigger5050/split-5050.svg",
  "img/trigger5050/step2.webp",
  "img/valuation/comic.webp",
  "img/valuation/step3.webp",
  "img/whyinvest/film.webp",
  "img/whyinvest/shop.webp",
  "img/yearcheck/comic.webp",
  "img/yearcheck/giveback.svg",
  "img/zr101/comic.webp",
  "img/zr101/map.webp",
  "img/zr101/risks.webp",
  "index.html",
  "js/core/avgcost.js",
  "js/core/backtest.js",
  "js/core/balance.js",
  "js/core/cost.js",
  "js/core/dca.js",
  "js/core/decay.js",
  "js/core/dividend.js",
  "js/core/divtax.js",
  "js/core/drawdown.js",
  "js/core/events.js",
  "js/core/exposure.js",
  "js/core/finmind.js",
  "js/core/format.js",
  "js/core/fx.js",
  "js/core/holdings.js",
  "js/core/kelly.js",
  "js/core/lifelev.js",
  "js/core/margin.js",
  "js/core/pledge.js",
  "js/core/rebalance.js",
  "js/core/recover.js",
  "js/core/retire.js",
  "js/core/riskquiz.js",
  "js/core/stress.js",
  "js/core/trigger.js",
  "js/core/validate.js",
  "js/core/valuation.js",
  "js/data/backtest2026.js",
  "js/data/basics.js",
  "js/data/crash.js",
  "js/data/etf101.js",
  "js/data/glossary.js",
  "js/data/loans.js",
  "js/data/longrun.js",
  "js/data/products.js",
  "js/data/riskprofile.js",
  "js/data/stocks.js",
  "js/data/stress.js",
  "js/data/token.js",
  "js/data/tools.js",
  "js/data/whyinvest-data.js",
  "js/data/whyinvest.js",
  "js/data/zr101.js",
  "js/net/price.js",
  "js/pages/avgcost.js",
  "js/pages/basics.js",
  "js/pages/cost.js",
  "js/pages/crash.js",
  "js/pages/dca.js",
  "js/pages/decay.js",
  "js/pages/dividend.js",
  "js/pages/divtax.js",
  "js/pages/drawdown.js",
  "js/pages/etf101.js",
  "js/pages/exposure.js",
  "js/pages/fx.js",
  "js/pages/glossary.js",
  "js/pages/home.js",
  "js/pages/kelly.js",
  "js/pages/lifelev.js",
  "js/pages/loans.js",
  "js/pages/longrun.js",
  "js/pages/margin.js",
  "js/pages/pledge.js",
  "js/pages/products.js",
  "js/pages/rebalance.js",
  "js/pages/recover.js",
  "js/pages/retire.js",
  "js/pages/riskprofile.js",
  "js/pages/riskquiz.js",
  "js/pages/token.js",
  "js/pages/trigger5050.js",
  "js/pages/valuation.js",
  "js/pages/whyinvest.js",
  "js/pages/yearcheck.js",
  "js/pages/zr101.js",
  "js/pwa.js",
  "js/ui/components.js",
  "js/ui/wizard.js",
  "manifest.webmanifest",
  "tools/avgcost.html",
  "tools/basics.html",
  "tools/calc-guide.html",
  "tools/cost.html",
  "tools/crash.html",
  "tools/dca.html",
  "tools/decay.html",
  "tools/dividend.html",
  "tools/divtax.html",
  "tools/drawdown.html",
  "tools/etf101.html",
  "tools/exposure.html",
  "tools/fx.html",
  "tools/glossary.html",
  "tools/kelly.html",
  "tools/lifelev.html",
  "tools/loans.html",
  "tools/longrun.html",
  "tools/margin.html",
  "tools/pledge.html",
  "tools/products.html",
  "tools/rebalance.html",
  "tools/recover.html",
  "tools/retire.html",
  "tools/riskprofile.html",
  "tools/riskquiz.html",
  "tools/token.html",
  "tools/trigger5050.html",
  "tools/valuation.html",
  "tools/whyinvest.html",
  "tools/yearcheck.html",
  "tools/zr101.html"];

// 下載快取裡還沒有的檔，回傳沒抓到的檔數。上次中斷前抓好的不重抓。
// 404／410＝網站上真的沒有這個檔，不算失敗，免得一個檔讓手機永遠換不了新版。
async function fill() {
  const c = await caches.open(CACHE), have = new Set((await c.keys()).map(r => r.url));
  const todo = PRECACHE.filter(f => !have.has(new URL(f, self.location.href).href));
  let failed = 0;
  const worker = async () => {
    for (let f; (f = todo.shift());) {
      try {
        const r = await fetch(new Request(f, { cache: 'reload' }));
        if (r.ok) await c.put(f, r); else if (r.status !== 404 && r.status !== 410) failed++;
      } catch { failed++; }
    }
  };
  await Promise.all(Array.from({ length: 8 }, worker));
  return failed;
}

// 更新：全部到齊才換版；沒到齊就讓安裝失敗，舊版和舊快取照常使用，下次開啟時接著下載。
// 第一次安裝沒有舊版可用，先裝起來，缺的由下面的 'fill' 補。
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(fill().then(failed => {
    if (failed && self.registration.active) throw new Error(`離線檔還缺 ${failed} 個，下次再試`);
  }));
});
// 每次開頁面 js/pwa.js 會送 'fill'：補回缺的檔（同網址的其他網站可能把快取刪掉）。正在換新版時不補舊的。
self.addEventListener('message', e => {
  if (e.data === 'fill' && !self.registration.installing) e.waitUntil(fill());
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('zr-toolbox') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(async () => (await caches.match(req, { ignoreSearch: true }))
    || (req.mode === 'navigate' && await caches.match('index.html')) || Response.error()));
});
