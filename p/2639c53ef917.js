style.transform="none",k.style.zIndex=4}else k.style.left=y+"px",k.style.top=b+"px",k.style.height=O+"px";const z=c.querySelector(".gl");if(z){z.parentElement!==c&&c.appendChild(z);const f=Math.min(S*1.3,72*E);z.style.left=y-f/2+"px",z.style.top=b-f*.19+"px",z.style.width=f+"px",z.style.height=f*.38+"px"}const gt=Math.max(1,E-1),Q=[[-.62,-.26],[.62,-.26],[-1.25,.04],[1.25,.04]];c.querySelectorAll(".of").forEach((f,H)=>{f.parentElement!==c&&c.appendChild(f);const q=Q[H]||Q[Q.length-1];$(f,gt,y+q[0]*S,b+q[1]*S),f.style.zIndex=q[1]>-.1?3:q[1]<-.3?1:2,f.classList.toggle("up",n&&q[1]<-.1)}),c.classList.add("bgon")}catch{}};addEventListener("resize",()=>requestAnimationFrame(rt));const X=t=>{const n=v("cs780m");n&&(n.textContent=t,n.classList.add("err"))},J=()=>{const t=v("cs780n"),n=(t&&t.value||"").trim();if(!n){X("\uc774\ub984 \uc801\uae30"),t&&t.focus();return}try{if(window.NAMES631&&NAMES631.on&&NAMES631.banned(n)){X("\ud83d\udeab "+NAMES631.MSG);return}}catch{}const o=v("cs780n").dataset.sure;if(hasSave(SAVE_SLOT)&&!o){v("cs780n").dataset.sure=1,X("\ud55c \ubc88 \ub354 \ub204\ub974\uba74 \ub36e\uc5b4\uc500");const a=M.querySelector("[data-csgo]");a&&(a.textContent="\ub36e\uc5b4\uc4f0\uae30");return}try{Sfx.unlock()}catch{}try{v("tGo639")&&typeof Cloud<"u"&&!Cloud.user&&(Cloud.guest=!0,showTitle())}catch{}const i=v("tName"),s=v("tNew");!i||!s||(i.value=n,e.form=!1,s.click(),s.dataset.sure&&s.isConnected&&!M.hidden&&s.click())};M.addEventListener("click",t=>{const n=t.target&&t.target.closest&&t.target.closest("#cs780 button");if(!(!n||!D())){try{Sfx.unlock(),Sfx.click()}catch{}if(n.dataset.cs){const o=+n.dataset.cs;e.form=!1,o!==SAVE_SLOT?(setSlot(o),showTitle()):T();return}if(n.dataset.csnew){const o=K();e.form=!0,e.auto=0,o&&o!==SAVE_SLOT?(setSlot(o),showTitle()):T(),setTimeout(()=>{const i=v("cs780n");if(i){i.focus({preventScroll:!0});const s=i.closest(".fm");s&&s.scrollIntoView({block:"nearest"})}},60);return}if(n.dataset.csx){e.form=!1;const o=_();o.length&&!hasSave(SAVE_SLOT)?(setSlot(o[0][0]),showTitle()):T();return}if(n.dataset.csgo){J();return}if(n.dataset.cscont){e.going=Date.now(),st(n);return}if(n.dataset.csp){const o=v(n.dataset.csp);o&&(o.click(),o.dataset.sure&&o.isConnected&&(n.textContent=o.textContent.trim()));return}}});let U=0;const P=()=>{U||(U=requestAnimationFrame(()=>{U=0;try{T()}catch(t){reportError(t)}}))};if(I&&new MutationObserver(P).observe(I,{childList:!0,subtree:!0,characterData:!0}),new MutationObserver(P).observe(M,{attributes:!0,attributeFilter:["hidden"]}),typeof showTitle=="function"){const t=showTitle;showTitle=function(){const n=t.apply(this,arguments);return P(),n}}document.addEventListener("focusin",t=>{if(t.target&&t.target.id==="tName"&&M.classList.contains("cs780")){t.target.blur();const n=v("cs780n");n&&n.focus()}});const ct=document.createElement("style");if(ct.textContent=`
#title.cs780{display:block!important;padding:0!important}
#title.cs780>h1,#title.cs780>.sub{display:none!important}
#title.cs780 #tMusic{left:auto!important;right:12px!important;top:max(10px,env(safe-area-inset-top))!important;z-index:6!important}
#title.cs780 #titleBox{position:absolute!important;left:-9999px!important;top:0!important;width:300px!important;visibility:hidden!important}
#title.cs780 #titleHint{position:absolute;z-index:4;top:10px;left:calc(min(40%,380px) + 16px);right:130px;text-align:center;font-size:12.5px}
#cs780{position:absolute;inset:0;display:grid;grid-template-columns:minmax(250px,min(40%,380px)) 1fr;color:#f3e6c8;text-align:left;font-family:var(--fb,inherit)}
#cs780[hidden]{display:none}
#cs780 .bg780{position:absolute;left:0;top:0;width:100%;height:100%;background-repeat:no-repeat;z-index:0;pointer-events:none}
#cs780 .L,#cs780 .R{position:relative;z-index:1}
#cs780.bgon .stg{position:static}
#cs780.bgon .fig{position:absolute;margin:0;width:auto;max-height:none;transform:translate(-50%,-100%) translateY(5%);z-index:1;filter:drop-shadow(0 0 10px rgba(255,214,140,.22))}
#cs780.bgon .emp{position:absolute;margin:0;transform:translate(-50%,-60%);z-index:1;text-shadow:0 2px 0 #000}
#title.cs780{background:#120d09!important}
#cs780 .L{display:flex;flex-direction:column;min-height:0;padding:max(12px,env(safe-area-inset-top)) 14px 10px max(14px,env(safe-area-inset-left));background:linear-gradient(90deg,rgba(18,12,8,.96),rgba(18,12,8,.9) 88%,rgba(18,12,8,.75));box-shadow:4px 0 0 rgba(0,0,0,.25)}
#cs780 .hd{flex:none;margin-bottom:8px}
#cs780 .logo{display:flex;align-items:flex-start;gap:6px}
#cs780 .logo b{font-family:var(--fs);font-size:clamp(28px,5.2vw,46px);line-height:1.05;color:#efe0bf;letter-spacing:2px;text-shadow:0 3px 0 #3a2410}
#cs780 .seal,#cs780 .sl{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;background:#b5452f;color:#2a1208;font:900 14px var(--fs,serif);border-radius:2px;box-shadow:inset 0 0 0 2px #8d2f1d;flex:none}
#cs780 .seal{margin-top:6px}
#cs780 .sb{display:flex;align-items:baseline;gap:8px;margin-top:4px;font-size:15px;color:#e6d4ae}
#cs780 .sb i{display:inline-block;width:3px;height:14px;background:#d9b25f;align-self:center}
#cs780 .sb small{font-size:10.5px;opacity:.55;margin-left:auto}
#cs780 .list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:7px;padding:2px 2px 6px 0;scrollbar-width:thin}
#cs780 .cd{position:relative;flex:none;display:flex;align-items:center;gap:0;width:100%;min-height:62px;padding:5px 10px 5px 6px;text-align:left;color:inherit;background:rgba(40,30,22,.82);border:2px solid #6b5236;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.4);cursor:pointer;font:inherit}
#cs780 .cd{flex-direction:row!important;justify-content:flex-start!important}#cs780 .cd .th{order:0!important}#cs780 .cd .tx{order:1!important;align-items:flex-start!important}
#cs780 .cd.on{border-color:#d9b25f;background:rgba(58,42,26,.92);box-shadow:inset 0 0 0 1px #8a6a32,0 0 0 1px rgba(217,178,95,.35)}
#cs780 .cd .th{--u780:.72px;position:relative;overflow:hidden;flex:none;width:58px;height:50px;display:flex;align-items:center;justify-content:center;border-right:1px solid rgba(217,178,95,.35);margin-right:10px}
#cs780 .cd .th img{position:absolute;left:50%;top:calc(100% - 4px);max-width:none;width:auto;image-rendering:pixelated}
#cs780 .cd .th.pl{font-size:30px;font-weight:300;color:#efe0bf}
#cs780 .cd .tx{display:flex;flex-direction:column;min-width:0}
#cs780 .cd .tx b{font-size:16px;line-height:1.25;color:#f6ead0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cs780 .cd .tx em{font-style:normal;font-size:12px;line-height:1.35;opacity:.82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cs780 .cd .sl{position:absolute;top:6px;right:8px;width:18px;height:18px;font-size:11px}
#cs780 .fm{flex:none;padding:8px;border:1px dashed rgba(217,178,95,.5);border-radius:4px;background:rgba(30,22,16,.85)}
#cs780 .fm input{display:block;width:100%;height:40px;box-sizing:border-box;margin:0;padding:0 10px;font-size:16px;text-align:left;letter-spacing:0;border-radius:4px;border:1px solid #b08a4a;background:#15100b;color:#f3e6c8}
#cs780 .fm .ms{min-height:16px;margin:5px 2px;font-size:12px;opacity:.8}#cs780 .fm .ms.err{color:#ff9a7a;opacity:1}
#cs780 .fm .fb{display:flex;gap:6px}#cs780 .b780{flex:1;padding:9px 0;border:2px solid #6b5236;border-radius:4px;background:rgba(40,30,22,.9);color:#e9d6ac;font:700 14px inherit;cursor:pointer}#cs780 .b780.go2{flex:2;border-color:#6e4d1c;background:linear-gradient(#e7c272,#c99a45);box-shadow:inset 0 0 0 1px #f4dd9c;color:#2a1a0a;font-weight:900;letter-spacing:2px}
#cs780 .ac{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding-top:7px;border-top:1px solid rgba(217,178,95,.2);font-size:12px}
#cs780 .ac .who{opacity:.85}#cs780 .ac .who i{font-style:normal;opacity:.7}
#cs780 .lk{padding:5px 10px;border:1px solid rgba(217,178,95,.45);border-radius:4px;background:rgba(40,30,22,.7);color:#e9d6ac;font:inherit;font-size:12px;cursor:pointer}
#cs780 .lk.acc{border-color:#d9b25f;color:#f3d68a}
#cs780 .R{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:44px 18px max(14px,env(safe-area-inset-bottom)) 18px;min-width:0;pointer-events:none}
#cs780 .R>*{pointer-events:auto}
#cs780 .stg{position:relative;flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;min-height:0}
#cs780 .ped{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(52%,300px);aspect-ratio:96/26;background-size:100% 100%;image-rendering:pixelated;filter:drop-shadow(0 6px 10px rgba(0,0,0,.55))}
#cs780 .fig{position:relative;height:min(82%,250px);max-height:46vh;width:auto;margin-bottom:max(6px,2.2vh);image-rendering:pixelated;filter:drop-shadow(0 0 12px rgba(255,220,150,.18))}
#cs780 .emp{position:relative;margin-bottom:28px;padding:4px 12px;font:15px var(--fs,serif);color:#e6d4ae;opacity:.7}
#cs780 .of{position:absolute;margin:0;padding:0;border:0;background:none;cursor:pointer;z-index:2;-webkit-tap-highlight-color:transparent}
#cs780 .of img{display:block;width:100%;height:100%;image-rendering:pixelated;filter:brightness(.58) saturate(.8);transition:filter .2s}
#cs780 .of:hover img,#cs780 .of:focus-visible img{filter:brightness(.85) saturate(.95)}
#cs780 .of.up .ot{top:auto;bottom:100%;transform:translate(-50%,-1px)}
#cs780 .of .ot{position:absolute;left:50%;top:100%;transform:translate(-50%,1px);white-space:nowrap;font-size:11px;line-height:16px;padding:0 7px;border-radius:8px;background:rgba(20,14,8,.72);color:#d8caa8;pointer-events:none}
#cs780 img.fig.me{image-rendering:pixelated;pointer-events:none}
#cs780 .gl{position:absolute;z-index:1;pointer-events:none;border-radius:50%;mix-blend-mode:screen;background:radial-gradient(ellipse at center,rgba(255,214,140,.62),rgba(255,180,90,.26) 50%,rgba(255,170,80,0) 72%);animation:gl1148 2.6s ease-in-out infinite}
@keyframes gl1148{0%,100%{opacity:.7}50%{opacity:1}}
#cs780 .np{display:flex;align-items:center;gap:14px;margin:12px 0 10px;padding:7px 22px;background:rgba(24,17,11,.92);border:2px solid #b8924a;border-radius:4px;box-shadow:inset 0 0 0 1px #4a3417,0 3px 0 rgba(0,0,0,.35);font-size:15px;white-space:nowrap;max-width:100%}
#cs780 .np b{font-size:20px;color:#f6ead0}#cs780 .np i{width:1px;align-self:stretch;background:rgba(217,178,95,.5)}
#cs780 .go{align-self:flex-end;min-width:min(340px,80%);padding:12px 26px;border:3px solid #6e4d1c;border-radius:4px;background:linear-gradient(#e7c272,#c99a45);box-shadow:inset 0 0 0 2px #f4dd9c,0 4px 0 #3a2410;color:#2a1a0a;font:900 clamp(18px,3vw,26px) var(--fs,serif);letter-spacing:3px;cursor:pointer}
#cs780 .go b{margin-left:10px}
#cs780 .go:active{transform:translateY(2px);box-shadow:inset 0 0 0 2px #f4dd9c,0 2px 0 #3a2410}
@media (max-height:430px){#cs780 .cd{min-height:54px;padding:3px 8px 3px 4px}#cs780 .cd .th{height:44px;width:50px;--u780:.63px}#cs780 .cd .tx b{font-size:14.5px}#cs780 .cd .tx em{font-size:11px;line-height:1.25}#cs780 .logo b{font-size:28px}#cs780 .sb{font-size:13px;margin-top:2px}#cs780 .hd{margin-bottom:6px}#cs780 .np{margin:8px 0 8px;padding:5px 16px;font-size:13px}#cs780 .np b{font-size:16px}#cs780 .go{padding:9px 22px;font-size:19px}#cs780 .R{padding-top:40px}}
@media (orientation:portrait),(max-aspect-ratio:1/1){
  #cs780{display:flex;flex-direction:column;overflow-y:auto}
  #cs780 .L,#cs780 .R{display:contents}
  #cs780 .hd,#cs780 .np,#cs780 .list,#cs780 .ac{position:relative;z-index:1}#cs780 .go{z-index:2}
  #cs780 .hd{order:1;padding:max(14px,env(safe-area-inset-top)) 16px 4px;margin:0;background:linear-gradient(rgba(18,12,8,.92),rgba(18,12,8,.0))}
  #cs780 .stg{order:2;flex:none;height:clamp(200px,36vh,330px);margin-top:4px}
  #cs780 .fig{max-height:none;height:84%}
  #cs780 .ped{width:min(64%,300px)}
  #cs780 .np{order:3;align-self:center;margin:10px 16px 8px;padding:6px 18px;font-size:14px}
  #cs780 .list{order:4;flex:none;overflow:visible;padding:8px 16px 4px;background:rgba(18,12,8,.9)}
  #cs780 .go{order:5;align-self:stretch;margin:6px 16px 6px;min-width:0;position:sticky;bottom:max(8px,env(safe-area-inset-bottom));z-index:2}
  #cs780 .ac{order:6;padding:8px 16px max(14px,env(safe-area-inset-bottom));background:rgba(18,12,8,.9);border-top:0}
  #title.cs780 #titleHint{left:16px;right:16px;top:auto;bottom:80px}
}`,document.head.appendChild(ct),e.BG){const t=document.createElement("style");t.textContent=`#cs780 .bg780{background-image:url(${e.BG})}`,document.head.appendChild(t)}e.api={figs:W,slots:_,firstEmpty:K,enter:st,place:B,rankN:F,mode:D,start:J,later:P,probe:et,want:tt,bake:t=>{e.hero=t,at()},now:()=>{try{T()}catch(t){reportError(t)}}},window.csel780Test=t=>(e.on=t!==!1,e.on?P():(M.classList.remove("cs780"),c&&(c.hidden=!0)),e.on),P()})();
window.SIZE782={on:!0,cleaned:0,SC:{brawler1_fist:{n:.92},c_gold_fist:{e:.88},c_moon_staff:{e:1.16},c_night_fan:{e:.85,n:.91},c_redtiger_gun:{s:.91},c_redtiger_spear:{s:.91},c_redtiger_staff:{s:.91,n:.92},c_redtiger_sword:{e:.91},gunner2_gun:{n:1.12},gunner3_gun:{s:.85},none0_dagger:{s:1.16,e:1.16,n:1.09},none0_spear:{s:1.16,e:1.12},none0_staff:{s:1.18,e:1.16},none0_sword:{s:1.21,e:1.21,n:1.12},shaman0_fan:{s:1.12,e:1.12},shaman0_staff:{e:1.12},shaman1_fan:{s:1.12,n:1.09},shaman1_staff:{s:1.21,e:1.12},shaman2_fan:{e:1.3,n:1.29},shaman2_staff:{e:1.12,n:1.3},shaman3_staff:{s:.88,e:.91},taoist0_staff:{n:1.16},taoist1_fan:{n:1.12},taoist1_staff:{n:.88},taoist2_fan:{e:1.14,n:1.12},taoist2_staff:{n:1.09},thief1_dagger:{n:1.12},thief2_dagger:{s:1.14,e:1.12,n:1.23},thief2_sword:{s:1.14,e:1.12,n:1.12},warrior0_spear:{e:1.16,n:1.12},warrior0_sword:{s:1.21,e:1.12,n:1.16},warrior1_spear:{s:1.21,n:1.16},warrior2_spear:{s:1.12,e:1.12,n:1.12},warrior2_sword:{s:1.21,n:1.16},warrior3_spear:{e:.88}},DY:{taoist0_fan:{idle_s:10,walk_s:9,atk2_s:10,atk3_s:10,hit_s:10},thief0_sword:{idle_s:8,hit_s:8},thief1_sword:{idle_s:6,hit_s:6},thief3_dagger:{idle_e:5,walk_e:7,atk2_e:6,hit_e:6},none0_spear:{idle_s:[11,11,11,11,20,11,11,11],walk_s:9,hit_s:11}}},(function(){const i=window.SIZE782,a=window.HM16,h=typeof HM16_META<"u"?HM16_META:null;if(a&&h){const s=h.cw,_=h.ch,v=a.sc,C=a.DY710||{},H=()=>{if(!i.on)a.sc=v,a.DY710=C;else{a.sc=i.SC;const t={};for(const e in C)t[e]=C[e];for(const e in i.DY){t[e]=Object.assign({},t[e]);for(const n in i.DY