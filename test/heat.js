/* 발열 재기 — 게임 화면 층을 하나씩 빼고 넣기를 섞어 가며, 이 기기에서 한 장 그리는 값을 잰다. 저장 · 서버는 안 건드린다 (heat.html 이 막음) */
(async () => {
  const wait = ms => new Promise(z => setTimeout(z, ms)), until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (f()) return true; } catch (e) { } await wait(150); } return false; };
  const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:2147483647;background:rgba(10,8,6,.86);color:#ffd87a;font:700 15px/1.5 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:8px 14px;text-align:center;pointer-events:none'; const say = s => { box.textContent = s; if (!box.isConnected && document.body) document.body.appendChild(box); };
  const fail = s => { say('멈춤: ' + s + ' — 이 화면을 찍어 보내 주세요'); };
  try {
    await until(() => document.body, 20000); say('게임 여는 중…');
    if (!await until(() => document.getElementById('tNew') && typeof G !== 'undefined', 90000)) return fail('게임이 안 열림');
    await wait(1500); document.getElementById('tName').value = '재기'; document.getElementById('tNew').click();
    await until(() => { const s = document.getElementById('dr735skip'); if (s) s.click(); return G.player && !G.player.dream735 && G.mapId === 'buyeo'; }, 60000); if (!G.player) return fail('캐릭터가 안 만들어짐');
    await wait(2000); const P = G.player; P.tut466 = { off: 1 }; P.lv = 60; chooseJob(P, 'warrior');
    for (const s of ['weapon', 'armor', 'helmet']) for (const [id] of Object.entries(ITEMS).filter(([id, d]) => isGear(d) && d.slot === s && (d.lv || 1) <= 60 && !d.noDrop && !d.retired618 && !d.retired845).sort((a, b) => (b[1].lv || 1) - (a[1].lv || 1))) { const it = makeItem(id); if (it.id === id && !canEquip(P, it)) { P.eq[s] = it; break; } }
    calcStats(P); P.hp = P.s.maxHp; closeModal();
    /* 재는 동안 그래픽 단계가 저절로 바뀌지 않게 못박는다: 「높음」 · 가벼운 모드 끔 → 마지막에 가벼운 모드도 한 번 */
    const mine = LIGHT549.on, light = on => { light549(on); LIGHT549.user = on; if (!on) gfx535(0); resize(); };
    light(false);
    /* 재는 도구 */
    const f0 = ctx.fillRect, ws0 = waterShimmer, sd0 = skyDraw, cut = {}, full = (x, y, w, h) => x === 0 && y === 0 && w >= cv.width && h >= cv.height;
    ctx.fillRect = function (x, y, w, h) { if (cut.vig && full(x, y, w, h) && typeof this.fillStyle !== 'string') return; return f0.apply(this, arguments); };
    waterShimmer = function () { if (cut.water) return; return ws0.apply(this, arguments); }; skyDraw = function () { if (cut.sky) return; return sd0.apply(this, arguments); };
    const tiny = document.createElement('canvas'); tiny.width = tiny.height = 4; const tg = tiny.getContext('2d', { willReadFrequently: true }), flush = () => { tg.drawImage(cv, 0, 0, 4, 4); return tg.getImageData(0, 0, 1, 1).data[0]; };
    const V = { 지금: {}, 하늘: { sky: 1 }, 물결: { water: 1 }, 가장자리: { vig: 1 }, 셋다: { sky: 1, water: 1, vig: 1 } }, VC = { 지금: {}, 불빛: { cave: 1 } }, med = a => { a = a.slice().sort((x, y) => x - y); return a.length % 2 ? a[a.length >> 1] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2; };
    const one = (o, n) => { cut.sky = cut.water = cut.vig = cut.cave = 0; Object.assign(cut, o); if (P.settings) P.settings.cavelight = !cut.cave; flush(); const t0 = performance.now(); for (let i = 0; i < n; i++) draw(); const t1 = performance.now(); flush(); const t2 = performance.now(); return [(t1 - t0) / n, (t2 - t0) / n]; };
    const bench = async (nm, rounds, V1 = V) => { const ks = Object.keys(V1); one({}, 6); let n = Math.max(4, Math.min(40, Math.round(70 / Math.max(1, one({}, 6)[1])))); const R = {}; for (const k of ks) R[k] = [[], []];
      for (let r = 0; r < rounds; r++) { say(`${nm} 재는 중 ${r + 1}/${rounds} — 화면을 만지지 마세요`); await wait(40); for (const k of ks.slice().sort(() => Math.random() - .5)) { const [a, b] = one(V1[k], n); R[k][0].push(a); R[k][1].push(b); } P.hp = P.s.maxHp; }
      one({}, 1); const o = { nm, n, ks: ks.slice(1), js: med(R.지금[0]), all: med(R.지금[1]) }; for (const k of ks.slice(1)) { const d = R[k][1].map((v, i) => R.지금[1][i] - v); o[k] = [med(d), d.filter(x => x > 0).length, d.length]; } return o; };
    /* 실제로 돌려 보기: 몇 장 나오나 · 메인이 한 장에 쓰는 시간 */
    const play = async (nm, mode, sec) => { say(`${nm} — ${sec}초 돌려 보는 중`); const m0 = PWR843.mode; PWR843.mode = mode; const d0 = draw, u0 = update; let n = 0, t = 0, u = 0; draw = function () { const a = performance.now(); try { return d0.apply(this, arguments); } finally { t += performance.now() - a; n++; } }; update = function () { const a = performance.now(); try { return u0.apply(this, arguments); } finally { u += performance.now() - a; } }; const s = performance.now(); for (let i = 0; i < sec; i++) { await wait(1000); P.hp = P.s.maxHp; PWR843.lastIn = performance.now(); } const w = (performance.now() - s) / 1000; draw = d0; update = u0; PWR843.mode = m0; return { nm, fps: n / w, 명령: t / w, 셈: u / w }; };
    const go = async (m, t) => { closeModal(); Sky.force.t = t; Sky.force.wx = 'clear'; if (G.mapId !== m) enterMap(m); P.auto = !MAPS[m].safe; await until(() => !G.map.wait1382 || !G.map.wait1382.size, 20000); await wait(3500); closeModal(); };
    say('그림 받는 중…'); await until(() => { TOWN1170.pre('buyeo_s'); return TOWN1170.pre('buyeo') && TOWN1170.pre('buyeo_s'); }, 60000); await until(() => !LAZY703.q.some(i => i.__f703), 40000); await wait(3000);
    const B = [], Q = []; await go('buyeo', .3); B.push(await bench('마을 · 낮', 14)); await go('buyeo_s', .3); B.push(await bench('사냥터 · 낮', 14)); Q.push(await play('사냥터 60장', 'off', 6)); Q.push(await play('사냥터 30장', 'on', 6));
    /* 1/2 perf0102(덜 뜨겁게) 켬 · 끔을 번갈아, 그리고 「화면을 거의 멈추면」(1초에 4장만 그림 — 자동사냥 절전 화면을 만들면 얼마나 줄지) */
    const AB = { off: [[], []], on: [[], []] }, work = q => q.명령 + q.셈, avg = l => l.reduce((a, v) => a + v, 0) / Math.max(1, l.length); let still = 0;
    if (window.perf0102) { for (const on of [0, 1, 1, 0, 0, 1]) for (const mode of ['off', 'on']) { perf0102(!!on); AB[mode][on].push(await play(`덜 뜨겁게 ${on ? '켬' : '끔'} · ${mode === 'on' ? 30 : 60}장`, mode, 4)); } perf0102(true); }
    { const d1 = draw; let lt = 0; draw = function () { const n = performance.now(); if (n - lt < 250) return; lt = n; return d1.apply(this, arguments); }; try { still = work(await play('화면을 거의 멈춤', 'on', 5)); } finally { draw = d1; } } await go('buyeo_s', .75); B.push(await bench('사냥터 · 밤', 14)); await go('tiger_cave2', .3); B.push(await bench('굴(흑호암굴 2층)', 16, VC)); Q.push(await play('굴 60장 · 불빛 켬', 'off', 5)); P.settings.cavelight = false; Q.push(await play('굴 60장 · 불빛 끔', 'off', 5)); P.settings.cavelight = true; const size = cv.width + '×' + cv.height; light(true); await wait(1500); B.push(await bench('굴 · 가벼운 모드', 10, VC)); await go('buyeo_s', .75); B.push(await bench('사냥터 · 밤 · 가벼운 모드', 10));
    /* 결과 */
    P.auto = false; const f1 = x => x.toFixed(1), L = []; const ua = navigator.userAgent, dev = /iPhone|iPad/.test(ua) ? (/iPad/.test(ua) ? 'iPad' : 'iPhone') + ' iOS ' + ((/OS (\d+[_\d]*)/.exec(ua) || [])[1] || '').replace(/_/g, '.') : /Android/.test(ua) ? 'Android ' + ((/Android [^;]*; ([^;)]+)/.exec(ua) || [])[1] || '') : (/Mac|Windows|Linux/.exec(ua) || ['PC'])[0];
    L.push(`기기 ${dev} · 캔버스 ${size} · 이 기기의 가벼운 모드 ${mine ? '켬' : '끔'} · ${typeof GAME_VER !== 'undefined' ? GAME_VER : ''}`);
    if (AB.off[0].length) L.push('', '■ 덜 뜨겁게(끔 → 켬) 1초에 일한 시간', ...['off', 'on'].map(m => `  ${m === 'on' ? 30 : 60}장: ${Math.round(avg(AB[m][0].map(work)))} → ${Math.round(avg(AB[m][1].map(work)))}ms · 실제 ${avg(AB[m][0].map(q => q.fps)).toFixed(0)} → ${avg(AB[m][1].map(q => q.fps)).toFixed(0)}장`));
    L.push(`■ 화면을 거의 멈추면(1초에 4장): ${Math.round(still)}ms`);
    for (const b of B) L.push('', `■ ${b.nm}: 한 장 ${f1(b.all)}ms = 명령 ${f1(b.js)} + 칠하기 ${f1(Math.max(0, b.all - b.js))} (60장이면 1초에 ${(b.all * .06).toFixed(2)}초)`, '  빼면 줄어드는 값: ' + b.ks.map(k => `${k} ${f1(b[k][0])}ms(${b[k][1]}/${b[k][2]})`).join(' · '));
    const BN = n => B.find(b => b.nm === n), g0 = BN('굴(흑호암굴 2층)'), h0 = BN('사냥터 · 낮'); if (g0 && h0) L.splice(1, 0, '', `■ 굴 불빛: 한 장에 ${f1(g0.불빛[0])}ms 더 듦(${Math.round(g0.불빛[0] / Math.max(.1, g0.all - g0.불빛[0]) * 100)}%) · 불빛 켠 굴은 낮 사냥터의 ${Math.round(g0.all / Math.max(.1, h0.all) * 100)}%`);
    L.push(''); for (const q of Q) L.push(`■ ${q.nm}: 실제 ${q.fps.toFixed(0)}장/초 · 명령 ${Math.round(q.명령)}ms/초 · 게임 셈 ${Math.round(q.셈)}ms/초`);
    const txt = L.join('\n'); window.__HEATOUT = { B, Q, txt }; draw = function () { }; update = function () { }; box.remove();
    const o = document.createElement('div'); o.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#14100c;color:#f0e6d2;overflow:auto;padding:14px 18px;font:13px/1.55 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;-webkit-user-select:text;user-select:text'; const h = document.createElement('b'); h.textContent = '다 쟀습니다 — 이 화면을 찍어 보내 주세요'; h.style.cssText = 'font-size:16px;color:#ffd87a'; const pre = document.createElement('div'); pre.style.cssText = 'white-space:pre-wrap;margin:8px 0'; pre.textContent = txt;
    const bt = document.createElement('button'); bt.textContent = '글로 복사'; bt.style.cssText = 'padding:10px 18px;font-size:15px;font-weight:700;border:0;border-radius:8px;background:#d9a441;color:#1a120c'; bt.onclick = () => { const ok = () => { bt.textContent = '복사됨'; }; try { navigator.clipboard.writeText(txt).then(ok, () => { bt.textContent = '복사 안 됨 — 화면을 찍어 주세요'; }); } catch (e) { bt.textContent = '복사 안 됨 — 화면을 찍어 주세요'; } }; o.append(h, pre, bt); document.body.appendChild(o);
  } catch (e) { fail(String(e && e.message || e).slice(0, 160)); }
})();
