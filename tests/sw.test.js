// sw.js 的離線下載：沒到齊不換版、接著下載、404 不卡住、缺檔會補（用假的 caches／fetch 跑真的 sw.js）。
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const BASE = 'https://example.test/zr-toolbox/';
const abs = f => new URL(f, BASE).href;
function boot({ active = true, respond }) {
  const stores = new Map(), on = {}, fetched = [];
  const caches = {
    keys: async () => [...stores.keys()],
    delete: async k => stores.delete(k),
    open: async k => {
      if (!stores.has(k)) stores.set(k, new Map());
      const m = stores.get(k);
      return { keys: async () => [...m.keys()].map(url => ({ url })), put: async (f, r) => { m.set(abs(f), r); } };
    },
  };
  const self = {
    location: new URL(BASE + 'sw.js'), registration: { active: active ? {} : null, installing: null },
    skipWaiting() {}, clients: { claim: async () => {} }, addEventListener: (t, f) => { on[t] = f; },
  };
  class Request { constructor(f) { this.url = abs(f); } }
  const fetch = async r => { fetched.push(r.url); return respond(r.url); };
  const ctx = vm.createContext({ self, caches, fetch, Request, URL });
  vm.runInContext(readFileSync('sw.js', 'utf8') + ';self.CACHE = CACHE; self.PRECACHE = PRECACHE;', ctx);
  const fire = async (type, extra) => { let job; on[type]({ ...extra, waitUntil: p => { job = p; } }); await job; };
  return { self, stores, fetched, fire, have: () => stores.get(self.CACHE)?.size ?? 0 };
}
const ok = { ok: true, status: 200 };

test('sw: an interrupted update fails the install, keeps the old cache, and resumes later', async () => {
  let down = true;
  const w = boot({ respond: u => { if (down && u.includes('/tools/')) throw new Error('offline'); return ok; } });
  w.stores.set('zr-toolbox-old', new Map([[abs('./'), ok]]));
  await assert.rejects(w.fire('install'));
  assert.ok(w.stores.has('zr-toolbox-old'));
  const missing = w.self.PRECACHE.length - w.have();
  assert.ok(missing > 0);
  down = false; w.fetched.length = 0;
  await w.fire('install');
  assert.equal(w.fetched.length, missing);
  assert.equal(w.have(), w.self.PRECACHE.length);
});
test('sw: a 404 does not block the update, a 503 does', async () => {
  const one = status => boot({ respond: u => (u.endsWith('icon-512.png') ? { ok: false, status } : ok) });
  await one(404).fire('install');
  await assert.rejects(one(503).fire('install'));
});
test('sw: first install goes through with gaps; the fill message repairs them, but not while an update installs', async () => {
  let down = true;
  const w = boot({ active: false, respond: u => { if (down && u.includes('/js/')) throw new Error('offline'); return ok; } });
  await w.fire('install');
  assert.ok(w.have() < w.self.PRECACHE.length);
  down = false; w.self.registration.installing = {};
  await w.fire('message', { data: 'fill' });
  assert.ok(w.have() < w.self.PRECACHE.length);
  w.self.registration.installing = null;
  await w.fire('message', { data: 'fill' });
  assert.equal(w.have(), w.self.PRECACHE.length);
});
test('sw: activate removes only this site\'s old caches', async () => {
  const w = boot({ respond: () => ok });
  await w.fire('install');
  for (const k of ['zr-toolbox-old', 'lighten2-shell-v1', 'ef-1']) w.stores.set(k, new Map());
  await w.fire('activate');
  assert.deepEqual([...w.stores.keys()].sort(), ['ef-1', 'lighten2-shell-v1', w.self.CACHE].sort());
});
