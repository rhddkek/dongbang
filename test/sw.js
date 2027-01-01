/* 동방전기 — 홈 화면 설치용 서비스 워커 (v347 · 2027-01-01 손봄)
   · 게임 페이지: 항상 인터넷에서 먼저 받는다 (새 버전이 바로 보이게). 인터넷이 안 될 때만 지난번에 받아 둔 것을 쓴다
   · 그림·음악·아이콘·게임 코드: 이름에 내용 지문이 들어 있어 바뀌면 이름도 바뀐다 → 한 번 받은 것은 그대로 쓴다
   · 다른 곳(로그인·클라우드 저장·글꼴)으로 가는 요청은 건드리지 않는다
   ★ 창고에서 꺼낼 때 { ignoreSearch: true } 를 쓰지 않는다 — 그걸 켜면 크롬이 그림 하나를 찾을 때마다 창고를 처음부터 끝까지 훑는다.
     오래 한 사람(그림 4천 장)은 「모험 계속」을 누르고 내 캐릭터가 나오기까지 9초가 걸렸다(이름으로 바로 찾으면 1초). keys() 도 같은 까닭으로 여기서는 쓰지 않는다 */
const CACHE = 'dbj-1', V = { ignoreVary: true };
let CP = null; const store = () => CP || (CP = caches.open(CACHE).catch(e => { CP = null; throw e; }));   /* 창고 손잡이는 한 번만 연다 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
/* 본편(/img/)과 시험판(/test/img/)은 이름이 같으면 내용도 같다 → 한쪽에 있으면 다시 안 받는다 */
const twin = u => !/\/(img|audio)\/[^/]+$|\/sfx\.[^/]+$/.test(u) ? '' : /\/test\/((img|audio)\/)?[^/]+$/.test(u) ? u.replace(/\/test\/(?=((img|audio)\/)?[^/]+$)/, '/') : u.replace(/\/(?=((img|audio)\/)?[^/]+$)/, '/test/');
/* 새 게임 코드를 받으면 같은 폴더의 옛것을 지운다(버전마다 20MB씩 쌓이지 않게). 마지막 이름을 적어 두었다가 그것만 지운다 — 적은 것이 없는 첫 번만 창고를 훑되 들어간 뒤(20초)에 */
const tidy = async (c, u) => {
  const dir = u.replace(/[^/]+$/, ''), note = dir + 'game.last', o = await c.match(note, V);
  if (o) { const p = await o.text(); if (p && p !== u) await c.delete(p, V); }
  else { await new Promise(r => setTimeout(r, 20000)); for (const k of await c.keys()) if (k.url !== u && k.url.startsWith(dir) && /^game\.[0-9a-f]+\.js$/.test(k.url.slice(dir.length))) await c.delete(k, V); }
  await c.put(note, new Response(u));
};
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== self.location.origin) return;
  const page = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  const fixed = /\/audio\/[^/]+\.mp3$|\/img\/[^/]+$|\/sfx\.[0-9a-f]+\.bin$|\/icon-\d+\.png$|\/game\.[0-9a-f]+\.js$/.test(url.pathname);   /* v513: 그림 · 효과음 묶음도 지문 이름 → 한 번 받으면 그대로 */
  if (fixed) {
    const u = url.origin + url.pathname;
    e.respondWith((async () => {
      let c = null; try { c = await store(); const t = twin(u), hit = await c.match(u, V) || (t && await c.match(t, V)); if (hit) return hit; } catch (er) { CP = null; }
      const res = await fetch(req); if (c && res.ok && res.status === 200) {
        const put = c.put(u, res.clone()).catch(() => { CP = null; });
        e.waitUntil(/\/game\.[0-9a-f]+\.js$/.test(u) ? put.then(() => tidy(c, u)).catch(() => { }) : put);
      }
      return res;
    })());
    return;
  }
  if (page) {
    e.respondWith((async () => {
      try { const res = await fetch(req, { cache: 'no-cache' }); if (res.ok && res.status === 200) { const k = res.clone(); e.waitUntil(store().then(c => c.put('./', k)).catch(() => { CP = null; })); } return res; }
      catch (err) { const c = await store(), hit = await c.match('./', V); if (hit) return hit; throw err; }
    })());
  }
});
