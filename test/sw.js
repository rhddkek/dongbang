/* 동방전기 — 홈 화면 설치용 서비스 워커 (v347 · 2027-01-01 · 01-02 손봄)
   · 게임 페이지: 항상 인터넷에서 먼저 받는다 (새 버전이 바로 보이게). 인터넷이 안 될 때만 지난번에 받아 둔 것을 쓴다
   · 그림·음악·아이콘·게임 코드: 이름에 내용 지문이 들어 있어 바뀌면 이름도 바뀐다 → 한 번 받은 것은 그대로 쓴다
   · 창고는 둘: dbj-1 = 그림 · 소리(몇천 개) · dbj-code = 게임 코드와 쪽지 몇 장. 아이폰은 창고를 처음 열 때 든 것을 모두 살펴서, 그림 4천 장과 같이 두면 켤 때마다 그만큼 기다렸다
   · 새 게임 코드(통째로 6MB): 폰에 있는 앞 판에서 같은 조각을 떼어 쓰고 바뀐 조각만 받아 이어 붙인다(join · 조각과 이름표는 tools/parts/cut.py 가 만듦)
     — 지문(SHA-256)이 맞을 때만 쓰고, 이름표가 없거나 · 조각 하나라도 못 받거나 · 오래 걸리면 예전처럼 통째로 받는다
   · 다른 곳(로그인·클라우드 저장·글꼴)으로 가는 요청은 건드리지 않는다
   ★ 창고에서 꺼낼 때 { ignoreSearch: true } 를 쓰지 않는다 — 그걸 켜면 크롬이 그림 하나를 찾을 때마다 창고를 처음부터 끝까지 훑는다.
     오래 한 사람(그림 4천 장)은 「모험 계속」을 누르고 내 캐릭터가 나오기까지 9초가 걸렸다(이름으로 바로 찾으면 1초). 그림 창고의 keys() 도 같은 까닭으로 늘 도는 길에서는 쓰지 않는다 */
const V = { ignoreVary: true }, GAME = /\/game\.[0-9a-f]+\.js$/, KIND = { headers: { 'content-type': 'text/javascript; charset=utf-8' } };
let H = {}; const lost = () => { H = {}; }, open = n => H[n] || (H[n] = caches.open(n).catch(e => { H[n] = null; throw e; })), pics = () => open('dbj-1'), code = () => open('dbj-code');   /* 창고 손잡이는 한 번만 연다 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== 'dbj-1' && k !== 'dbj-code') await caches.delete(k);
  await self.clients.claim();
})()));
/* 본편(/img/)과 시험판(/test/img/)은 이름이 같으면 내용도 같다 → 한쪽에 있으면 다시 안 받는다 */
const twin = u => !/\/(img|audio)\/[^/]+$|\/sfx\.[^/]+$/.test(u) ? '' : /\/test\/((img|audio)\/)?[^/]+$/.test(u) ? u.replace(/\/test\/(?=((img|audio)\/)?[^/]+$)/, '/') : u.replace(/\/(?=((img|audio)\/)?[^/]+$)/, '/test/');
const dirOf = u => u.replace(/[^/]+$/, ''), tab = u => u.replace(/js$/, 'json'), text = async (c, u) => { const r = await c.match(u, V); return r ? r.text() : ''; };
const want = u => fetch(u).then(r => { if (!r.ok || r.status !== 200) throw new Error(r.status + ' ' + u); return r; });
/* 이름표: 코드가 어느 조각(이름 열두 글자 + 길이)을 차례로 이은 것인지 · 모두의 길이 n · 지문 h */
const read = t => { const M = JSON.parse(t); let o = 0; M.a = M.p.split(' ').map(x => { const n = parseInt(x.slice(12), 36), r = [x.slice(0, 12), o, n]; o += n; return r; }); if (o !== M.n) throw new Error('이름표'); return M; };
/* 바뀐 조각만 받아 새 게임 코드를 만든다 → [글자 그대로의 덩이, 이름표] (못 하면 null)
   본 = 같은 폴더에 미리 마련해 둔 판(game.warm) · 쓰던 판(game.last). 그것이 없으면 본편 ↔ 시험판의 쓰던 판 */
const join = async (c, u) => {
  const dir = dirOf(u), root = dir.replace(/\/test\/$/, '/'), side = dir === root ? root + 'test/' : root, fresh = want(tab(u)).then(r => r.text()); fresh.catch(() => { });
  let p = ''; for (const q of await Promise.all([dir + 'game.warm', dir + 'game.last', side + 'game.last'].map(n => text(c, n)))) if (q && q !== u) { p = q; break; } if (!p) return null;
  const body = c.match(p, V).then(r => r ? r.arrayBuffer() : null); body.catch(() => { }); const t = await text(c, tab(p)); if (!t) return null;
  const T = await fresh, M = read(T), at = new Map(read(t).a.map(x => [x[0], x])), miss = new Map(); let n = 0; for (const [h, , k] of M.a) { const q = at.get(h); if ((!q || q[2] !== k) && !miss.has(h)) { miss.set(h, k); n += k; } }
  if (n > M.n * .4 || miss.size > 400) return null;   /* 많이 바뀌었으면 통째가 빠르다 */
  const K = [...miss.keys()], got = Promise.all(K.map(h => want(root + 'p/' + h + '.js').then(r => r.arrayBuffer()))); got.catch(() => { }); const old = await body; if (!old) return null;
  const O = new Uint8Array(old), G = new Map((await got).map((b, i) => [K[i], new Uint8Array(b)])), out = new Uint8Array(M.n);
  for (const [h, o, k] of M.a) { const g = G.get(h); if (g) { if (g.length !== k) return null; out.set(g, o); } else { const q = at.get(h); out.set(O.subarray(q[1], q[1] + k), o); } }
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', out)); if ([...d].map(x => x.toString(16).padStart(2, '0')).join('') !== M.h) return null;
  return [out, T];
};
/* 쓰기 시작한 게임 코드만 남긴다(버전마다 20MB씩 쌓이지 않게) · 이름표 챙김(있어야 다음 판을 조각으로 받는다). 이 창고에는 든 것이 몇 안 되므로 keys() 를 써도 된다 */
const tidy = async (c, u) => {
  const dir = dirOf(u), note = dir + 'game.last', wn = dir + 'game.warm', p = await text(c, note), w = await text(c, wn); if (p !== u) await c.put(note, new Response(u)); if (w) await c.delete(wn, V);
  if (p !== u || w) for (const k of await c.keys()) if (k.url !== u && k.url !== tab(u) && k.url.startsWith(dir) && /^game\.[0-9a-f]+\.js(on)?$/.test(k.url.slice(dir.length))) await c.delete(k, V);
  if (!await c.match(tab(u), V)) try { const t = await (await want(tab(u))).text(); read(t); await c.put(tab(u), new Response(t)); } catch (e) { }
  if (await c.match(dir + 'moved', V)) return;   /* 1/2 앞의 판은 게임 코드를 그림 창고에 두었다 → 들어간 뒤(20초) 한 번만 훑어 치운다 */
  await new Promise(r => setTimeout(r, 20000)); const o = await pics(); for (const k of await o.keys()) if (k.url.startsWith(dir) && /^(game\.([0-9a-f]+\.js(on)?|last|warm|swept))?$/.test(k.url.slice(dir.length))) await o.delete(k, V); await c.put(dir + 'moved', new Response('1'));
};
const keep = (e, c, u, res, T) => e.waitUntil(c.put(u, res).then(() => T && c.put(tab(u), new Response(T))).then(() => tidy(c, u)).catch(lost));
/* 게임 코드: 창고에 있으면 그것 · 없으면 바뀐 조각만 받아 이음 · 안 되면 통째로 */
const game = async (e, u) => {
  let c = null, r = null; try { c = await code(); const hit = await c.match(u, V); if (hit) { e.waitUntil(tidy(c, u).catch(() => { })); return hit; } } catch (er) { lost(); }
  if (!c) return fetch(e.request);
  try { r = await Promise.race([join(c, u), new Promise(k => setTimeout(k, 15000, null))]); } catch (er) { }
  if (r) { keep(e, c, u, new Response(r[0], KIND), r[1]); return new Response(r[0], KIND); }
  try { const o = await (await pics()).match(u, V); if (o) { keep(e, c, u, o.clone()); return o; } } catch (er) { lost(); }   /* 그림 창고에 있던 것을 옮김 */
  const res = await fetch(e.request); if (res.ok && res.status === 200) keep(e, c, u, res.clone()); return res;
};
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== self.location.origin) return; const u = url.origin + url.pathname;
  if (GAME.test(u)) { const g = game(e, u); e.respondWith(g); e.waitUntil(g.then(pics).catch(() => { })); return; }   /* 코드를 꺼낸 바로 뒤에 그림 창고를 열어 둔다 — 단추가 뜬 뒤 첫 그림이 안 기다리게(먼저 열면 코드가 그 뒤에 줄을 선다) */
  if (/\/audio\/[^/]+\.mp3$|\/img\/[^/]+$|\/sfx\.[0-9a-f]+\.bin$|\/icon-\d+\.png$/.test(url.pathname)) {   /* v513: 그림 · 효과음 묶음도 지문 이름 → 한 번 받으면 그대로 */
    e.respondWith((async () => {
      let c = null; try { c = await pics(); const t = twin(u), hit = await c.match(u, V) || (t && await c.match(t, V)); if (hit) return hit; } catch (er) { lost(); }
      const res = await fetch(req); if (c && res.ok && res.status === 200) e.waitUntil(c.put(u, res.clone()).catch(lost));
      return res;
    })());
    return;
  }
  if (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname)) {
    code().catch(() => { });   /* 글을 받는 사이 코드 창고를 열어 둔다 */
    e.respondWith((async () => {
      try { const res = await fetch(req, { cache: 'no-cache' }); if (res.ok && res.status === 200) { const k = res.clone(); e.waitUntil(code().then(c => c.put('./', k)).catch(lost)); } return res; }
      catch (err) { const hit = await (await code()).match('./', V) || await (await pics()).match('./', V); if (hit) return hit; throw err; }
    })());
  }
});
/* 켜 둔 창이 새 판을 알아챘을 때(newver0101) 새 게임 코드를 미리 마련해 둔다 → 다시 열면 받을 것이 없다. 옛것은 새 판을 실제로 열 때 치운다 */
let busy = 0;
self.addEventListener('message', e => { if (!e.data || e.data.dbj !== 'warm' || busy) return; busy = 1; e.waitUntil((async () => {
  const dir = new URL('./', self.registration.scope).href, g = /game\.[0-9a-f]+\.js/.exec(await (await fetch(dir, { cache: 'no-cache' })).text()); if (!g) return; const c = await code(), u = dir + g[0]; if (await c.match(u, V)) return;
  const r = await join(c, u); if (!r) return; const w = await text(c, dir + 'game.warm'); if (w && w !== u) { await c.delete(w, V); await c.delete(tab(w), V); } await c.put(dir + 'game.warm', new Response(u)); await c.put(u, new Response(r[0], KIND)); await c.put(tab(u), new Response(r[1]));
})().catch(() => { }).finally(() => { busy = 0; })); });
