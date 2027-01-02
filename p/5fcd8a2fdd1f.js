or(".bk-box");if(!n)return;const[t,i,l,a]=bt(),c=innerWidth-a-i,o=innerHeight-t-l,r=o>c*1.1;if(e.classList.contains("pt")!==r&&(e.classList.toggle("pt",r),u.pt!==r)){u.pt=r;try{modalCtx&&modalCtx.bk&&(modalCtx.bk.page={},rerender())}catch{}}const d=r?Math.min(c/430,o/806,1.7):Math.min(c/844,o/390,1.7);n.style.left=a+c/2+"px",n.style.top=t+o/2+"px",n.style.transform=`translate(-50%,-50%) scale(${d})`};window.addEventListener("resize",j),window.addEventListener("orientationchange",()=>{setTimeout(j,120),setTimeout(j,500)}),Object.assign(u,{LISTS:Z,detail:at,fieldImg:J,sprOf:q,petImg:Q,lmImg:nt,fake:B,home:V,silhouette,BANDS:R,LEVELED:it,FCHIP:tt,TABS:z,TB:w,GYI:L,fishCup:rt,old:e=>T?T.call(MENU,e):["",""]}),typeof MENU<"u"&&typeof MENU.codex=="function"&&(T=MENU.codex,MENU.codex=function(e){if(!u.on)return T.apply(this,arguments);try{return["\ub3c4\uac10",mt(e||{})]}catch(n){return reportError(n),T.apply(this,arguments)}}),typeof navGoal=="function"&&NAVGOAL.add("book848",function(e){if(typeof e=="string"&&e.startsWith("bk848:")){const n=e.slice(6);return NAVGOAL.stop(MAPS[n]?{maps:[n],label:guideMapName(n)}:null)}}),document.addEventListener("click",e=>{const n=e.target&&e.target.closest&&e.target.closest("#bk848 [data-bk]");if(!n||!modalCtx)return;e.preventDefault(),e.stopPropagation();const t=modalCtx.bk=modalCtx.bk||{tab:"mob",page:{},sel:{}},i=n.dataset.bk,l=n.dataset.v;if(i==="x"){closeModal();return}if(i==="go"){try{closeModal(),navStart(l)}catch(a){reportError(a)}return}t.lv=t.lv||{},i==="fk"?(t.fk=l,delete t.page.fish,delete t.sel.fish):i==="kd"?(t.kd=l,delete t.page[t.tab],delete t.sel[t.tab]):i==="lv"?(t.lv[t.tab]=+l,delete t.page[t.tab],delete t.sel[t.tab]):i==="tab"?t.tab=l:i==="sel"?t.sel[t.tab]=l:i==="pg"&&(t.page[t.tab]=(t.page[t.tab]||0)+ +l);try{Sfx.click()}catch{}rerender()},!0);const dt=document.createElement("style");dt.textContent=`
#modal:has(#bk848){background:rgba(8,6,4,.8)!important}
#bk848{position:fixed;inset:0;z-index:60;background:rgba(10,8,6,.86);font-family:var(--ff,sans-serif);color:#2a1c12;word-break:keep-all}
#bk848 .bk-box{position:absolute;left:50%;top:50%;width:844px;height:390px;transform:translate(-50%,-50%);transform-origin:center}
#bk848 .bk-book{position:absolute;left:96px;top:3px;width:682px;height:384px;background:url(${window.BOOK848_IMG||""}) 0 0/682px 384px no-repeat;image-rendering:pixelated}
#bk848 .bk-pg{position:absolute;top:45px;height:286px;width:228px}#bk848 .bk-l{left:75px}#bk848 .bk-r{left:382px;width:226px}
#bk848 .bk-hd{display:flex;align-items:baseline;gap:8px;height:27px;border-bottom:2px solid #2a1c12;margin-bottom:6px}
#bk848 .bk-hd b{font:700 18px "Gowun Batang","Nanum Myeongjo",serif;letter-spacing:2px}#bk848 .bk-hd span{font-size:11.5px;color:#5e4329;margin-left:auto;white-space:nowrap}
#bk848 .bk-grid{display:grid;grid-template-columns:repeat(5,44px);justify-content:space-between;row-gap:6px}
#bk848 .bk-c{width:44px;height:48px;padding:0;position:relative;box-sizing:border-box;border:2px solid #8a6f48;border-radius:0;background:#cdbd92;box-shadow:inset 0 0 0 1px #ddd0a8;cursor:pointer;-webkit-tap-highlight-color:transparent}
#bk848 .bk-c canvas{position:absolute;left:1px;top:1px;width:38px;height:38px;image-rendering:pixelated}
#bk848 .bk-c .bk-i{position:absolute;left:4px;top:3px;width:32px;height:32px;image-rendering:pixelated}
#bk848 .bk-c .bk-e{position:absolute;left:0;right:0;top:6px;font-size:22px;line-height:28px;text-align:center}
#bk848 .bk-c.no{background:#bfae84;border-color:#a08a62}#bk848 .bk-c.no canvas{opacity:.5}#bk848 .bk-c.no .bk-i,#bk848 .bk-c.no .bk-e,#bk848 .sil{filter:brightness(0);opacity:.42}
#bk848 .bk-c .bk-lv{position:absolute;left:0;right:0;bottom:-1px;font:700 9.5px var(--ff,sans-serif);text-align:center;color:#2f2013;text-shadow:0 0 2px #ddd0a8,0 0 2px #ddd0a8}
#bk848 .bk-c .bk-s{position:absolute;right:-4px;top:-4px;width:13px;height:13px;background:#9e2a22;color:#f3e3cf;font:900 8.5px/13px serif;font-style:normal;text-align:center;border-radius:2px;transform:rotate(-6deg);box-shadow:0 0 0 1px #5e120e}
#bk848 .bk-c.on{outline:3px solid #9e2a22;outline-offset:2px}
#bk848 .bk-c.w957{border-width:2px;border-color:var(--rc);background:linear-gradient(180deg,#d8c99c,#cdbd92)}
#bk848 .bk-c.w957:not(.no){box-shadow:inset 0 0 0 1px #e6dab5,inset 0 -10px 12px -8px var(--rc)}
#bk848 .bk-c.w957.no{background:#c4b48a;border-color:#a8946a;border-color:color-mix(in srgb,var(--rc) 55%,#b5a277);box-shadow:inset 0 0 0 1px #cfc097}
#bk848 .bk-c.w957.no .bk-i{filter:saturate(.75) brightness(.8);opacity:.5}
#bk848 .bk-c.w957.no .bk-lv{opacity:.7}
#bk848 .bk-lt{display:flex;gap:2px;margin:-2px 0 4px}
#bk848 .bk-lt button{flex:1;min-width:0;height:19px;padding:0;box-sizing:border-box;border:1.5px solid #2a1c12;border-bottom-width:3px;border-radius:3px 3px 0 0;background:#cdbd92;font:700 10px/14px var(--ff,sans-serif);color:#3f2a19!important;-webkit-text-fill-color:#3f2a19!important;white-space:nowrap;cursor:pointer}
#bk848 .bk-lt button.on{background:#2a1c12;color:#f0e4c6!important;-webkit-text-fill-color:#f0e4c6!important}
#bk848 .bk-lt button:disabled{opacity:.3}
#bk848 .bk-grid.lv{row-gap:3px}
#bk848 .bk-r{overflow:hidden}
#bk848 .bk-fk button{flex:1 1 auto;padding:0 3px;font-size:10.5px}
#bk848 .bk-c.fi .bk-lv{font-size:7.5px;letter-spacing:-.5px;bottom:0;color:#8a4a12}#bk848 .bk-c.fi.no .bk-lv{color:#6b5236}
#bk848 .bk-ft{display:inline-block;margin-right:4px;padding:0 6px;border:1px solid #6a86a0;border-radius:8px;font:700 11px/16px var(--ff,sans-serif);color:#2f4a66}#bk848 .bk-ft.only{border-color:#a8622a;color:#8a4312}
#bk848 .bk-bar{height:8px;border:1.5px solid #2a1c12;background:#bfae84;margin:1px 0 6px}#bk848 .bk-bar i{display:block;height:100%;background:#9e6a22}
#bk848 .bk-pk{font-size:12px;line-height:1.5}#bk848 .bk-pk em{display:inline-block;width:30px}#bk848 .bk-pk.no{opacity:.48}
#bk848 .bk-cup{display:flex;gap:8px;align-items:center;margin-bottom:3px}#bk848 .bk-cup>img{width:56px;height:56px;flex:none;image-rendering:pixelated;background:#d3c397;border:2px solid #2a1c12;box-sizing:border-box}#bk848 .bk-cup>div{flex:1;min-width:0}
#bk848 .bk-h2{margin-top:7px}
#bk848 .bk-bt{display:flex;gap:4px 10px;flex-wrap:wrap;font:600 12px var(--ff,sans-serif);color:#3f2a19}#bk848 .bk-bt img{width:18px;height:18px;vertical-align:-4px;margin-right:2px;image-rendering:pixelated}
#bk848 .bk-bb{display:flex;gap:6px;margin:6px 0 3px}#bk848 .bk-bb .bk-go{margin:0;flex:1}#bk848 .bk-bb .bk-go:disabled{opacity:.4}
#bk848 .bk-big.sm{height:80px;margin-bottom:9px}#bk848 .bk-big.md{height:82px;margin-bottom:9px}#bk848 .bk-big.sm .bk-bi{width:64px;height:64px;margin:-32px 0 0 -32px}#bk848 .bk-bi.gy{width:64px;height:64px;margin:-32px 0 0 -32px}
#bk848 .bk-ln small{font-size:11px;color:#6b5236;font-weight:600}
#bk848 .bk-fl{font:600 11.5px/1.4 "Gowun Batang","Nanum Myeongjo",serif;color:#5e4329;margin-top:2px;padding-top:2px;border-top:1px solid #8a6f48;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#bk848 .bk-pn{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;align-items:center;gap:14px;font:700 13px "Gowun Batang",serif;color:#4a3220}
#bk848 .bk-pn button{width:40px;height:26px;border:0;background:none;font-size:16px;color:#4a3220;cursor:pointer}#bk848 .bk-pn button:disabled{opacity:.25}
#bk848 .bk-tabs{position:absolute;left:2px;top:24px;display:flex;flex-direction:column;gap:4px;align-items:flex-end;width:106px}
#bk848 .bk-tb{width:94px;height:32px;box-sizing:border-box;padding:0 4px 1px 17px;display:flex;align-items:center;gap:4px;white-space:nowrap;font:700 12px var(--ff,sans-serif);color:#efe4c8!important;-webkit-text-fill-color:#efe4c8!important;text-shadow:0 1px 0 rgba(0,0,0,.6);background:var(--c) 0 0/139.5px 33px no-repeat;image-rendering:pixelated;border:0;border-radius:0;box-shadow:none;filter:brightness(.86);cursor:pointer;-webkit-tap-highlight-color:transparent}
#bk848 .bk-tb[style*="background-image"]{background-color:transparent}
#bk848 .bk-tb img{width:18px;height:18px;flex:none;image-rendering:auto;filter:drop-shadow(0 1px 0 rgba(0,0,0,.45))}
#bk848 .bk-tb.on{width:106px;color:#fff6dd!important;-webkit-text-fill-color:#fff6dd!important;filter:brightness(1.12) drop-shadow(0 0 0 #cfae62) drop-shadow(0 0 2px #e8c878)}
#bk848 .bk-big{height:96px;border:2px solid #2a1c12;outline:1px solid #2a1c12;outline-offset:3px;margin:4px 4px 11px;position:relative;background:#d3c397}
#bk848 .bk-big canvas{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);image-rendering:pixelated}
#bk848 .bk-bi{position:absolute;left:50%;top:50%;width:80px;height:80px;margin:-40px 0 0 -40px;image-rendering:pixelated}
#bk848 .bk-be{position:absolute;left:0;right:0;top:50%;margin-top:-30px;font-size:44px;line-height:60px;text-align:center}
#bk848 .bk-seal{position:absolute;right:7px;top:7px;width:36px;height:36px;background:#9e2a22;color:#f3e3cf;font:900 13.5px/17px "Gowun Batang",serif;text-align:center;border-radius:3px;transform:rotate(-5deg);box-shadow:0 0 0 2px #5e120e,inset 0 0 0 2px rgba(255,255,255,.2);padding-top:1px;box-sizing:border-box;opacity:.9}
#bk848 .bk-nm{display:flex;align-items:baseline;gap:7px;min-height:28px}#bk848 .bk-nm b{font:700 20px "Gowun Batang","Nanum Myeongjo",serif;letter-spacing:.5px}#bk848 .bk-nm i{font:700 11.5px var(--ff,sans-serif);font-style:normal;color:#9e2a22;white-space:nowrap}
#bk848 .bk-t{font:600 13px "Gowun Batang",serif;color:#5e4329;margin:-1px 0 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#bk848 .bk-ln{font:600 12.5px/1.42 var(--ff,sans-serif);color:#3f2a19}#bk848 .bk-ln em{font-style:normal;color:#7d6140;margin-right:6px}
#bk848 .bk-dr{display:flex;gap:4px;margin-top:3px;flex-wrap:wrap}#bk848 .bk-dr img{width:26px;height:26px;image-rendering:pixelated;border:2px solid #8a6f48;background:#cdbd92;box-sizing:border-box}
#bk848 .bk-ld{display:flex;align-items:center;gap:3px;margin:2px 0;font:600 12px var(--ff,sans-serif)}#bk848 .bk-ld em{font-style:normal;color:#7d6140;margin-right:4px}#bk848 .bk-ld i{width:14px;height:7px;border:1px solid;border-radius:1px;box-sizing:border-box}#bk848 .bk-ld b{margin-left:3px;filter:brightness(.45) saturate(1.6)}#bk848 .bk-ld span{color:#7d6140;font-size:11px}
#bk848 .bk-go{margin-left:auto;align-self:center;white-space:nowrap;font:800 12px var(--ff,sans-serif);color:#eadfc4!important;-webkit-text-fill-color:#eadfc4!important;background:#2f4a66;border:2px solid #14233c;border-radius:2px;padding:4px 9px;cursor:pointer}
#bk848 .bk-x{position:absolute;right:16px;top:8px;width:36px;height:36px;border:2px solid #1c120b;background:#6e1c16;color:#f3e3cf!important;-webkit-text-fill-color:#f3e3cf!important;font:900 17px/30px sans-serif;text-align:center;border-radius:3px;padding:0;cursor:pointer}
#bk848 .bk-old{position:absolute;left:75px;top:45px;width:533px;height:288px}
#bk848 .bk-oldin{height:253px;overflow-y:auto;background:rgba(28,20,14,.94);border:2px solid #2a1c12;padding:6px 8px;color:#e9dcc0;-webkit-overflow-scrolling:touch}
#bk848.pt .bk-box{width:430px;height:806px}
#bk848.pt .bk-book{left:46px;top:4px;width:384px;height:798px;background:url(${window.BOOK848_IMG_PT||""}) 0 0/384px 798px no-repeat}
#bk848.pt .bk-pg{left:58px;width:268px}#bk848.pt .bk-l{top:76px;height:284px}#bk848.pt .bk-r{top:440px;height:286px}
#bk848.pt .bk-grid{grid-template-columns:repeat(6,44px)}
#bk848.pt .bk-tabs{left:0;top:64px;width:56px}
#bk848.pt .bk-tb{width:46px;padding-left:17px}#bk848.pt .bk-tb.on{width:56px}#bk848.pt .bk-tb span{display:none}
#bk848.pt .bk-x{right:8px;top:12px;width:34px;height:34px}
#bk848.pt .bk-old{left:58px;top:76px;width:268px;height:650px}#bk848.pt .bk-oldin{height:615px}
#bk848 .bk-big.un canvas,#bk848 .bk-big.un .bk-bi,#bk848 .bk-big.un .bk-be{opacity:.42;filter:grayscale(.55)}
#bk848 .bk-unl{position:absolute;left:6px;top:6px;padding:1px 6px;border:1.5px solid #cdbd92;border-radius:2px;font:700 10.5px/1.5 "Gowun Batang",serif;color:#cdbd92;letter-spacing:1px;transform:rotate(-3deg);opacity:.85}
#bk848 .bk-r.un .bk-nm b,#bk848 .bk-r.un .bk-nm i,#bk848 .bk-r.un .bk-t,#bk848 .bk-r.un .bk-ln,#bk848 .bk-r.un .bk-ld,#bk848 .bk-r.un .bk-dr,#bk848 .bk-r.un .bk-fl{opacity:.56}`,document.head.appendChild(dt),window.book848Test=e=>{u.on=e!==!1;try{modalCtx&&modalCtx.menu==="codex"&&rerender()}catch{}return u.on}})();
window.FERRY852={on:!0,after:null},(function(){const a=window.FERRY852,g="ferry852|",b=()=>{const i=[];for(const[r,n]of Object.entries(MAPS))for(const o of n.npcs||[]){const t=NPCS[o];if(t&&t.kind==="boat")for(const p of t.routes||[])MAPS[p]&&i.push([r,p,o])}return i},y=i=>{const r=guideAdj(),n={};for(const[e,c,m]of b())(n[e]||(n[e]={}))[c]=m;const o=G.mapId,t={[o]:null},p=[o];let l=null;for(let e=0;e<p.length&&!l;e++){const c=p[e],m=(r[c]||[]).map(f=>[f,0]).concat(Object.keys(n[c]||{}).map(f=>[f,1]));for(const[f,x]of m)if(!(f in t)){if(t[f]=[c,x],guideIn(i,f)){l=f;break}p.push(f)}}if(!l)return null;const s=[l];let u=l;for(;t[u];)s.unshift(t[u][0]),u=t[u][0];for(let e=0;e<s.length-1;e++)if(t[s[e+1]][1])return{port:s[e],to:s[e+1],npc:n[s[e]][s[e+1]]};return null};if(a.plan=y,typeof navGoal=="function"&&typeof navStart=="function"){NAVGOAL.add("ferry852",function(r){if(typeof r=="string"&&r.startsWith(g)){const n=r.split("|"),o=n[1],t=n[2],p=n[3],l=n.slice(4).join("|");return!NAVGOAL.below("ferry852")(l)||!MAPS[o]||!NPCS[t]?NAVGOAL.stop(null):NAVGOAL.stop({maps:[o],npc:t,label:`${guideMapName(p)}\ud589 \ubc30 \u2014 ${guideMapName(o)} ${NPCS[t].n}`})}});const i=navStart;navStart=function(r){try{if(a.on&&typeof r=="string"&&!r.startsWith(g)){a.after=null;const n=navGoal(r);if(n&&n.maps&&n.maps.length&&!guideIn(n.maps,G.mapId)&&!guideRoute(G.mapId,o=>guideIn(n.maps,o))){const o=y(n.maps);if(o&&o.npc){const t=i.call(this,`${g}${o.port}|${o.npc}|${o.to}|${r}`);return t&&(a.after={ref:r,t:Date.now(),sailed:!1}),t}}}}catch(n){reportError(n)}return i.apply(this,arguments)},TICK.add("ferry852",function(r){let n=r[0];return function(o){try{const t=a.after;t&&(Date.now()-t.t>6e5?a.after=null:G.voyage?t.sailed=!0:t.sailed&&!NAV.cur&&!modalOpen()&&G.player&&G.player.hp>0&&(a.after=null,navGoal(t.ref)&&navStart(t.ref)))}catch{a.after=null}return o}})}const h=document.createElement("style"),d="body:not(.clean):not(.f852off) #tracker .qt.g637";h.textContent=`${d}{flex-direction:row!important;flex-wrap:wrap;align-items:center;column-gap:8px}
${d}>.qt-o{order:1;flex:1 1 auto;min-width:0;margin-right:0!important;padding-right:0!important}
${d}>.g637go{order:2;flex:none;position:static!important;float:none!important;transform:none!important;margin:0!important}
${d}>.qt-t,${d}>.qt-p776,${d}>.qt-g{order:3;flex:0 0 100%;margin-right:0!important}
body:not(.f852off) #tracker .g637go:not([data-st798]):not(.on):not(.ok){padding:3px 11px!important;min-height:26px!important;font-size:12px!important;border-radius:13px!important;letter-spacing:.5px}
body.clean:not(.f852off) #trRow{display:flex;align-items:center;gap:2px}
body.clean:not(.f852off) #trRow>#tracker{flex:1 1 auto;min-width:0}
body.clean:not(.f852off) #trFold{display:inline-grid!important;place-items:center;flex:none;min-width:20px;height:22px;padding:0 4px;border-radius:12px;border:1px solid rgba(217,178,95,.4);background:rgba(0,0,0,.28);color:#d9b25f;font:800 12px var(--ff,sans-serif);position:static;margin:0}
body.clean:not(.f852off) #trFold[hidden]{display:none!important}
body:not(.f852off) #trRow.folded>#tracker{display:none!important}
body.clean:not(.f852off) #trRow.folded{justify-content:flex-start}
body.clean:not(.f852off) #tracker .qt.g637:has(.g637go:not([data-st798]):not(.on):not(.ok)){padding-right:52px!important}`,document.head.appendChild(h),window.ferry852Test=i=>(a.on=i!==!1,document.body.classList.toggle("f852off",!a.on),a.on)})();
window.MW853_IMG="img/65032babf0.webp";
window.MW853={on:!0},(function(){const i=window.MW853,m=window.MW853_IMG||"",t="body:not(.mw853off) #mw653#mw653",a=document.createElement("style");a.id="mw853css",a.textContent=`
${t}{width:305px;height:88px;box-sizing:border-box;padding:13px 28px 13px 76px!important;display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start;gap:0;
  background:url(${m}) 0 0/100% 100% no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;image-rendering:pixelated;font-family:var(--ff,sans-serif);text-align:left;white-space:nowrap}
${t}::before{content:'\u6b66';position:absolute;left:27px;top:50%;width:34px;height:34px;margin-top:-17px;display:grid;place-items:center;background:#a3211a;color:#fbe7c0;border:2px solid #5a0f0a;box-shadow:inset 0 0 0 1px rgba(255,220,180,.35),1px 1px 0 rgba(0,0,0,.6);font:900 19px/1 var(--fs,serif);border-radius:2px}
${t}.dn::before{background:#3a3430;color:#d9c8b0;border-color:#1a1410}
${t} .b{font:800 19px/1.15 var(--ff,sans-serif)!important;letter-spacing:.5px;color:#f3e3c0!important;text-shadow:0 1px 0 #000!important;margin:0!important}
${t} .b em{font-style:normal;color:#ffd36a}
${t}.dn .b em{color:#ff8a7a}
${t} .s{font:700 12.5px/1.3 var(--ff,sans-serif)!important;color:#cdb894!important;text-shadow:0 1px 0 #000!important;margin:0!important;font-variant-numeric:tabular-nums}
${t} .s i{color:#ffe9a8!important;font-style:normal}
${t} .s2{font:700 11.5px/1.3 var(--ff,sans-serif)!important;color:#cdb894!important;text-shadow:0 1px 0 #000!important;margin:0!important;font-variant-numeric:tabular-nums}
${t} .s2 .u{color:#9fe0a0}${t} .s2 .d{color:#ff9a8a}
${t} .b,${t} .s,${t} .s2{max-width:100%;overflow:hidden}
/* \ucc3d \uba38\ub9ac: \ub3c8 \ub760\ub294 \uadf8\ub9bc \ubcf8\ub514 \ube44\uc728(160\u00d740 \uc758 0.9\ubc30 144\u00d736)\ub85c \u00b7 \uc22b\uc790\ub294 \uc5fd\uc804 \uc624\ub978\ucabd \ube48 \uce78 \uac00\uc6b4\ub370 / \uc81c\ubaa9 \ud310\uc740 \uc88c\uc6b0 \uc5ec\ubc31 \uac19\uac8c */
body.tr681:not(.mw853off) #