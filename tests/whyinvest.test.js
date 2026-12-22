// ㉛ 錢放著不動會怎樣：文字裡的數字要和資料一致，短片檔要在、連得回來。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { MONEY as D } from '../js/data/whyinvest-data.js';
import { WHY_INTRO, CLAIMS, BEFORE, ROLL_NOTE } from '../js/data/whyinvest.js';
import { TOOLS } from '../js/data/tools.js';

const at = (k, m) => D[k][D.m.indexOf(m)], end = k => D[k].at(-1);
test('whyinvest: series are aligned and start at 100', () => {
  for (const k of ['cash', 'dep', 'eq', 'usm2', 'twm2', 'cpi', 'debt', 'gold', 'house']) assert.equal(D[k].length, D.m.length, k);
  assert.equal(D.m[0], '2007-12'); assert.equal(D.m.at(-1), '2026-10');
  for (const k of ['cash', 'dep', 'eq', 'gold', 'house']) assert.equal(D[k][0], 100);
});
test('whyinvest: numbers in the text match the data', () => {
  const s = WHY_INTRO.join('') + CLAIMS.map(c => c.fact).join('');
  for (const [text, v] of [[' 78 萬', end('cash').toFixed(0)], [' 964 萬', end('eq').toFixed(0)], [' 237 萬', end('house').toFixed(0)], [' 398 萬', end('gold').toFixed(0)], [' 52 萬', Math.min(...D.eq).toFixed(0)],
    ['9.2 兆', at('debt', '2007-12').toFixed(1)], ['40.5 兆', end('debt').toFixed(1)], ['4.4 倍', (end('debt') / D.debt[0]).toFixed(1)],
    ['3.1 倍', end('usm2').toFixed(1)], ['2.8 倍', end('twm2').toFixed(1)], ['1.28 倍', end('cpi').toFixed(2)], ['22%', (100 - end('cash')).toFixed(0)]]) {
    assert.ok(s.includes(text), text); assert.ok(text.includes(v), `${text} 應為 ${v}`);
  }
  assert.equal(D.eq.indexOf(Math.min(...D.eq)), 13);                          // 第 13 個月最低
  assert.equal(D.m[D.eq.findLastIndex(v => v < 100)], '2012-12');            // 2013 年起沒再低於 100 萬
  assert.ok(Math.abs(end('dep') - 100) < 1);                                  // 定存整段勉強打平
  const dep21 = end('dep') / at('dep', '2020-12') - 1, yrs = (D.m.length - 1 - D.m.indexOf('2020-12')) / 12;
  assert.ok(dep21 < -0.045 && dep21 > -0.06, `2021 年起定存 ${dep21}`);         // 少了約 5%
  const cpi = (end('cpi') / at('cpi', '2020-12')) ** (1 / yrs) - 1;
  assert.ok(Math.abs(cpi - 0.024) < 0.001);                                   // 物價一年約 2.4%
  assert.ok(Math.abs((1 + cpi) * (1 + dep21) ** (1 / yrs) - 1 - 0.014) < 0.001); // 定存一年約 1.4%
});
test('whyinvest: house and gold wording matches the data', () => {
  assert.ok(Math.abs(end('cash') / end('house') - 1 / 3) < 0.01);             // 三分之一
  assert.ok(end('dep') / end('house') > 0.4 && end('dep') / end('house') < 0.45); // 四成多
  const A = D.all, at0 = A.m.indexOf('2007-12');                               // 切換起點用的原始數列要和主數列一致
  assert.equal(A.m.length, A.house.length); assert.ok(A.house[A.m.indexOf('2003-06')] > 0 && A.house[0] === null);
  for (const k of ['dep', 'eq', 'gold', 'house']) assert.ok(Math.abs(A[k].at(-1) / A[k][at0] * A.cpi[at0] / A.cpi.at(-1) * 100 - end(k)) < 0.3, k);
  assert.ok(end('gold') > end('house') && end('eq') > end('house'));
  assert.ok(Math.abs(at('gold', '2015-07') / at('gold', '2011-09') - 0.65) < 0.02); // 跌約三成五
  assert.equal(D.m.find((m, i) => m > '2015-07' && D.gold[i] >= at('gold', '2011-09')), '2020-08');
});
test('whyinvest: rolling table backs the wording', () => {
  const by = Object.fromEntries(D.roll.map(r => [r[0], r]));
  assert.ok(ROLL_NOTE[1].includes('每 4 次約有 1 次') && Math.abs(by[1][2] - 25) < 3);
  assert.equal(by[10][2], 0); assert.equal(by[15][2], 0);
});
test('whyinvest: film exists, links back, no external requests', () => {
  assert.ok(existsSync('img/whyinvest/film.webp') && existsSync('img/whyinvest/shop.webp'));
  for (const name of ['coaster', 'shop']) {
    assert.ok(readFileSync('js/pages/whyinvest.js', 'utf8').includes(`'../film/${name}.html'`));
    const f = readFileSync(`film/${name}.html`, 'utf8');
  assert.ok(f.includes('href="../tools/whyinvest.html"') && f.includes('href="../tools/whyinvest.html#numbers"'));
  assert.ok(!/<(script|link|img|audio)[^>]+(src|href)="https?:/.test(f));
  }
  for (const b of BEFORE) for (const id of b.tools) assert.ok(TOOLS.some(t => t.id === id), id);
});
