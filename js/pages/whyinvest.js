// ㉛ 錢放著不動會怎樣：短片入口＋圖表＋三個常見說法。文字在 data/whyinvest.js，月資料在 data/whyinvest-data.js（自動產生）。
import { h, toolHeader, lineChart, references, disclaimer, pathNav, infoChip } from '../ui/components.js';
import { TOOLS } from '../data/tools.js';
import { MONEY as D } from '../data/whyinvest-data.js';
import { WHY_INTRO, CLAIMS, HOUSE_NOTE, HOUSE_AFTER, GOLD_NOTE, ROLL_NOTE, BEFORE, WHY_LIMITS, WHY_REFS } from '../data/whyinvest.js';

const FILM = '../film/coaster.html', SHOP = '../film/shop.html';
const tool = TOOLS.find(t => t.id === 'whyinvest');
const sections = [['film', '兩支短片'], ['numbers', '0050 對比其他：100 萬放到現在'], ['claims', '三個常見說法，對不對'], ['house', '換成房價來看，再加上黃金'], ['years', '放越久，輸的機會越小'], ['before', '投入之前先想這 4 件事'], ['limits', '這頁的限制']];
const toolLinks = ids => ids.map((id, i) => { const { no, title, href } = TOOLS.find(t => t.id === id); return [i ? '、' : '', h('a', { href: href.replace(/^tools\//, '') }, no + ' ' + title)]; });
const ym = m => m.slice(0, 4) + '/' + +m.slice(5);
const wan = v => Math.round(v) + ' 萬';
// 數字並排的小表（手機也是一張表，不拆成卡片）。第一格可給 [標題, 小字]；第一格以外可給 { v, low } ，low＝輸給通膨
const table = (caption, head, rows) => h('div', { class: 'compare-wrap fit', tabindex: '0', role: 'region', 'aria-label': caption },
  h('table', { class: 'num-table' }, h('caption', {}, caption),
    h('thead', {}, h('tr', {}, head.map(t => h('th', { scope: 'col' }, t)))),
    h('tbody', {}, rows.map(([first, ...rest]) => h('tr', {}, h('th', { scope: 'row' }, Array.isArray(first) ? [first[0], h('small', {}, first[1])] : first), rest.map(c => c?.v != null ? h('td', { class: c.low ? 'low' : 'up' }, c.v) : h('td', {}, c)))))));

// 0050 對比其他：可換起點，全部扣掉物價、起點＝100 萬
const STARTS = [['2000-01', '2000 年初'], ['2003-06', '2003 年中'], ['2007-12', '2008 年初'], ['2019-12', '2020 年初']];
const LINES = [['eq', '0050（股息再投入）'], ['cash', '現金'], ['dep', '一年期定存'], ['gold', '黃金（換成新台幣）'], ['house', '台灣房價（只算價格）']];
const chartBox = h('div', { 'aria-live': 'polite' });
const startBtns = STARTS.map(([m, name]) => h('button', { type: 'button', class: 'secondary', onclick: () => showFrom(m, name) }, name));
function showFrom(m, name) {
  const A = D.all, s = A.m.indexOf(m), months = A.m.slice(s);
  const series = LINES.map(([k, text], color) => ({ name: text, color, short: text.replace(/（.*/, ''), values: months.map((_, i) => (k === 'cash' ? 1 : A[k][s + i] / A[k][s]) * A.cpi[s] / A.cpi[s + i] * 100), ok: k === 'cash' || A[k][s] !== null })).filter(x => x.ok);
  const years = months.map((x, index) => ({ index, text: x.slice(0, 4), jan: x.endsWith('-01') })).filter(x => x.jan), step = Math.ceil(years.length / 5);
  const ends = series.map(x => `${x.short} ${wan(x.values.at(-1))}`).join('、'), low = Math.min(...series[0].values);
  startBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(STARTS[i][0] === m)));
  chartBox.replaceChildren(
    lineChart({ series, label: `扣掉物價後，${name}的 100 萬到 2026 年 10 月：${ends}。`, yFormat: v => Math.round(v) + '萬', baseline: 100, height: 300, log: true,
      xTicks: years.filter((_, i) => i % step === 0) }),
    h('p', {}, `從 ${name}放到 2026 年 10 月：${ends}。0050 中間最低剩 ${wan(low)}。`),
    m === '2000-01' ? h('p', { class: 'muted' }, '這個起點沒有房價（指數 2001 年才開始），0050 上市前用台股大盤代替、沒算股息，所以比實際低一些。') : '');
}
showFrom('2007-12', '2008 年初');
const moments = [['2009-01', '金融海嘯最低點'], ['2012-12', '0050 最後一次低於 100（99.7）'], ['2020-03', '疫情大跌'], ['2021-12', '2022 大跌之前'], ['2022-10', '2022 大跌之後'], [D.m.at(-1), '資料最後一個月']];

document.getElementById('app').append(
  toolHeader(tool),
  h('section', { class: 'card article' }, h('h2', {}, '先講結論'), WHY_INTRO.map(t => h('p', {}, t)),
    h('div', { class: 'field' }, h('strong', {}, '通膨是什麼'), infoChip('inflation')),
    h('div', { class: 'field' }, h('strong', {}, '購買力是什麼'), infoChip('real-value'))),
  h('section', { class: 'card article', id: 'film' }, h('h2', {}, '兩支短片'),
    h('h3', {}, '0050 雲霄飛車'),
    h('figure', { class: 'figure' },
      h('a', { href: FILM }, h('img', { src: '../img/whyinvest/film.webp', alt: '短片畫面：暴風雨裡，寫著 0050 的紅色雲霄飛車往下俯衝，旁邊捲起一道巨浪。點圖看短片。', width: 1280, height: 720 })),
      h('figcaption', {}, '軌道的高低，就是 2003 年 6 月放進 100 萬之後的漲跌。這一段是 2008 年金融海嘯。')),
    h('p', {}, h('a', { class: 'button-link', href: FILM }, '▶ 坐一趟（103 秒，有聲音）')),
    h('p', { class: 'muted' }, '短片裡的金額含股息再投入，沒有扣掉物價和稅費；下面的圖表有扣掉物價，所以數字會比較小。畫面會晃，怕暈的人看下面的圖就好。短片約 3.4 MB，看過一次才會存進手機。'),
    h('h3', {}, '你的 100 萬，還剩幾箱？'),
    h('figure', { class: 'figure' },
      h('a', { href: SHOP }, h('img', { src: '../img/whyinvest/shop.webp', alt: '短片畫面：晚上的雜貨店，現金的貨架空了一些，0050 的貨堆到店外、比屋頂還高。點圖看短片。', width: 1280, height: 720, loading: 'lazy' })),
      h('figcaption', {}, '一箱貨＝2008 年 1 萬元買得到的東西。架上剩幾箱，就是錢還買得到多少。')),
    h('p', {}, h('a', { class: 'button-link', href: SHOP }, '▶ 進雜貨店看看（83 秒，有聲音）')),
    h('p', { class: 'muted' }, '把 100 萬分別放現金、定存、0050，從 2008 年走到 2026 年。這支有扣掉物價，跟下面的圖表是同一套數字。約 2.9 MB。')),
  h('nav', { class: 'card article', 'aria-label': '本頁目錄' }, h('h2', {}, '這頁有什麼'),
    h('ol', {}, sections.map(([id, title]) => h('li', {}, h('a', { href: '#' + id }, title))))),
  h('section', { class: 'card article', id: 'numbers' }, h('h2', {}, '0050 對比其他：100 萬放到現在'),
    h('p', {}, '把 100 萬放在不同地方，扣掉物價之後相當於起點時的幾萬。100 萬那條橫線就是通膨，在線下面就是輸給通膨。換個起點，輸贏會不一樣。'),
    h('div', { class: 'field' }, h('strong', {}, '從哪時開始'), h('div', { class: 'example-starts' }, startBtns)), chartBox,
    h('p', { class: 'muted' }, '左邊的刻度每一格是倍數，不是固定金額，這樣前面的大跌才看得清楚。'),
    table('幾個關鍵時間點：2008 年初的 100 萬，扣掉物價後剩幾萬', ['時間', '現金', '定存', '房價', '黃金', '0050'],
      moments.map(([m, what]) => { const i = D.m.indexOf(m); return [[ym(m), what], ...['cash', 'dep', 'house', 'gold', 'eq'].map(k => ({ v: String(Math.round(D[k][i])), low: D[k][i] < 99.5 }))]; })),
    h('p', { class: 'muted' }, '藍灰色的數字低於 100，表示輸給通膨。')),
  h('section', { class: 'card article', id: 'claims' }, h('h2', {}, '三個常見說法，對不對'),
    CLAIMS.map(c => [h('h3', {}, `「${c.claim}」：${c.tag}`), h('p', {}, c.fact), h('p', { class: 'muted' }, c.note)]),
    table('美國國債、市場上的錢（M2）、台灣物價各變成幾倍（2007 年底＝1）', ['時間', '美債', '美國M2', '台灣M2', '物價'],
      ['2007-12', '2012-12', '2017-12', '2020-12', D.m.at(-1)].map(m => { const i = D.m.indexOf(m); return [ym(m), (D.debt[i] / D.debt[0]).toFixed(1), D.usm2[i].toFixed(1), D.twm2[i].toFixed(1), D.cpi[i].toFixed(2)]; }))),
  h('section', { class: 'card article', id: 'house' }, h('h2', {}, '換成房價來看，再加上黃金'),
    HOUSE_NOTE.map(t => h('p', {}, t)),
    table('2008 年初買得到一間的錢，現在買得到幾間', ['放在哪裡', '現在買得到'],
      [['現金', 'cash'], ['一年期定存', 'dep'], ['黃金', 'gold'], ['0050（股息再投入）', 'eq']].map(([name, k]) => [name, (D[k].at(-1) / D.house.at(-1)).toFixed(2) + ' 間'])),
    h('p', {}, HOUSE_AFTER), GOLD_NOTE.map(t => h('p', {}, t))),
  h('section', { class: 'card article', id: 'years' }, h('h2', {}, '放越久，輸的機會越小'),
    ROLL_NOTE.map(t => h('p', {}, t)),
    table('放幾年後輸給通膨的比例（最差＝扣掉物價後的漲跌）', ['放多久', '0050 輸', '定存輸', '0050 最差'],
      D.roll.map(([y, n, eq, dep, worst]) => [[y + ' 年', n + ' 個起點'], eq ? eq + '%' : '沒輸過', dep + '%', (worst < 0 ? '−' : '＋') + Math.abs(worst) + '%']))),
  h('section', { class: 'card article', id: 'before' }, h('h2', {}, '投入之前先想這 4 件事'),
    h('ol', {}, BEFORE.map(b => h('li', {}, b.text, ' （', toolLinks(b.tools), '）')))),
  h('section', { class: 'card article', id: 'limits' }, h('h2', {}, '這頁的限制'), WHY_LIMITS.map(t => h('p', {}, t))),
  pathNav('whyinvest'),
  references(WHY_REFS), disclaimer('general'));
