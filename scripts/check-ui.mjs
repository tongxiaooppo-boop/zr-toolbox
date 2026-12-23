// 驗收「存摺」風格（2026-12-23 使用者選定，取代 Neo-brutalism）的機械條件（Opus 寫，Codex 不准改）。用法：node scripts/check-ui.mjs
import { readFileSync, readdirSync } from 'node:fs';

const css = readFileSync('css/app.css', 'utf8');
const comp = readFileSync('js/ui/components.js', 'utf8');
let bad = 0;
const fail = m => { console.log('FAIL ' + m); bad++; };
const need = (re, m) => { if (!re.test(css)) fail(m); };

need(/--bg:\s*#eef2f6/i, '淺色 --bg 要是 #eef2f6（存摺淡藍）');
need(/--accent:\s*#d99a1c/i, '淺色 --accent 要是 #d99a1c（金）');
need(/--brand:\s*#1f3a68/i, '淺色 --brand 要是 #1f3a68（深海軍藍）');
need(/--brand:\s*#a9c4f5/i, '深色 --brand 要是 #a9c4f5');
if (/--festive|#d62839/i.test(css)) fail('不要過年紅金（--festive／#d62839）');
need(/\.hero\b/, '要有 .hero（首頁主圖）樣式');
if (/#ff5a36|#ff7a59/i.test(css)) fail('還留著舊橘紅 accent #ff5a36／#ff7a59');
if (/--shadow|\d+px \d+px 0 var\(--line\)/.test(css)) fail('不要硬陰影（存摺風格沒有陰影）');
need(/\.result > \.explain:first-child\{background:var\(--res\)/, '只有第一個答案是深藍色塊');
need(/prefers-color-scheme:\s*dark/, '要有深色模式');
need(/:root\[data-theme="?dark"?\]/, '要有 :root[data-theme=dark]');
need(/\.explain:has\(\.metric\.ok\)/, '結果卡要依 tone 填色（.explain:has(.metric.ok)）');
need(/\.explain:has\(\.metric\.info\)/, 'tone info 要有樣式');
need(/\.refs\b/, '要有 .refs（參考資料）樣式');
need(/\.compare-wrap\b/, '要有 .compare-wrap（寬比較表）樣式');
need(/\.article\b/, '要有 .article（科普長文）樣式');
need(/prefers-reduced-motion/, '按鈕位移動畫要尊重 prefers-reduced-motion');
if (/https?:\/\//.test(css)) fail('app.css 不准引用外部網址（含 Google Fonts），離線要能用');
if (/#2563eb|#6ea0ff/i.test(css)) fail('還留著舊藍色 accent');
const home = readFileSync('js/pages/home.js', 'utf8');
if (!home.includes('img/home/hero.webp')) fail('首頁要放 img/home/hero.webp');
if (/class: 'no'/.test(home)) fail('首頁卡片不顯示編號');
for (const w of ['持續投資', '感謝過去的自己', '日富一日，年富一年']) if (!home.includes(w)) fail('首頁標語缺「' + w + '」');
if (!/\.slogan\b/.test(css)) fail('要有 .slogan 樣式');
for (const [p, f] of [['js/pages/dca.js', 'img/dca/joy.webp'], ['js/pages/retire.js', 'img/retire/joy.webp']]) {
  if (!readFileSync(p, 'utf8').includes(f)) fail(p + ' 要放 ' + f);
}
if (!/export function references\(/.test(comp)) fail('components.js 要有 export function references(');
for (const f of ['index.html', ...readdirSafe()]) {
  const s = readFileSync(f, 'utf8');
  if (/fonts\.googleapis|fonts\.gstatic/.test(s)) fail(`${f} 不准載入 Google Fonts`);
}
function readdirSafe() {
  return readdirSync('tools').filter(f => f.endsWith('.html')).map(f => 'tools/' + f);
}

console.log(bad ? `NG ${bad}` : 'OK');
process.exit(bad ? 1 : 0);
