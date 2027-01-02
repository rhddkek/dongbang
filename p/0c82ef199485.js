ited&&!n.visited[e]);return function(o){try{const s=MAPS[e];if(a&&s&&s.kind==="town"&&G.mapId===e&&(n.playTime||0)>60){const i=typeof REGION<"u"&&REGION[e]||null;setTimeout(()=>centerMsg(`\ud83c\udfef ${s.n}`,i&&i.tag||"\ucc98\uc74c \uc624\ub294 \uace0\uc744","legend",2.8),700)}}catch{}return o}});const k=grantTitle;grantTitle=function(t){const e=G.player,n=!!(e&&t&&e.titles&&!e.titles.includes(t)),a=k.apply(this,arguments);try{n&&typeof titleTier=="function"&&titleTier(t)>=5&&centerMsg(`\ud83c\udf96\ufe0f \uce6d\ud638 \u300c${t}\u300d`,"\uce90\ub9ad\ud130 \ucc3d\uc5d0\uc11c \uc7a5\ucc29","legend",2.8)}catch{}return a};const S=enhMulAt414;enhMulAt414=function(t,e,n){return S.apply(this,arguments)*(1+.05*Math.max(0,(e|0)-9))};const M=awakenNeeds;awakenNeeds=function(t){const e=M.apply(this,arguments);try{const n=ITEMS[t.id]&&ITEMS[t.id].lv||1;e.gold=Math.max(AWAKEN_GOLD,Math.round(goldRate(Math.min(150,n))*30/1e3)*1e3)}catch{}return e};const T=()=>{try{return(G.npcs||[]).find(t=>t.def&&t.def.kind==="smith")}catch{return null}},E=MENU.bag;MENU.bag=function(t){const e=E.apply(this,arguments);try{if(!Array.isArray(e)||!t||!t.sel)return e;const n=G.player,a=n.inv.find(p=>p.uid===t.sel)||t.selEq&&n.eq[t.selEq]&&n.eq[t.selEq].uid===t.sel&&n.eq[t.selEq];if(!a||!isGear(ITEMS[a.id]))return e;const o=`<button class="btn" data-a="enh527" data-u="${a.uid}">\ud83d\udd28 \uac15\ud654 ${a.plus?`(+${a.plus})`:""}</button>`,s=e[1].lastIndexOf('<button class="btn red" data-a="drop"'),i=e[1].lastIndexOf('<button class="btn" data-a="unequip"'),r=Math.max(s,i);r>=0&&(e[1]=e[1].slice(0,r)+o+e[1].slice(r))}catch{}return e};try{$("mBody").addEventListener("click",t=>{const e=t.target.closest&&t.target.closest('[data-a="enh527"]');if(!e)return;t.stopPropagation(),t.preventDefault();const n=T();if(!n){toast("\ud83d\udd28 \ub300\uc7a5\uac04 \uc788\ub294 \ub9c8\uc744\uc5d0\uc11c \uac15\ud654","blue");return}openNPC(n);try{modalCtx.tab="enh",modalCtx.sel=e.dataset.u,openNPC(n,!0)}catch{}},!0)}catch{}})();
const RULES541=`{
  "rules": {
    ".read": false,
    ".write": false,
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        "$slot": {
          ".write": "auth != null && auth.uid === $uid && $slot.matches(/^s[1-6]$/)",
          ".validate": "newData.hasChildren(['d', 't'])",
          "d": {
            ".validate": "newData.isString() && newData.val().length <= 1000000 && (newData.val().beginsWith('DBJ1-') || newData.val().beginsWith('DBJ0-'))"
          },
          "t": {
            ".validate": "newData.isNumber() && newData.val() > 0"
          },
          "lv": {
            ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 999"
          },
          "nm": {
            ".validate": "newData.isString() && newData.val().length <= 12"
          },
          "jb": {
            ".validate": "newData.isString() && newData.val().length <= 20"
          },
          "g": {
            ".validate": "newData.isNumber()"
          },
          "v": {
            ".validate": "newData.isString() && newData.val().length <= 16"
          },
          "$other": {
            ".validate": "newData.isNumber() || newData.isBoolean() || (newData.isString() && newData.val().length <= 64)"
          }
        }
      }
    },
    "rank": {
      ".read": "auth != null",
      "$uid": {
        "$slot": {
          ".write": "auth != null && auth.uid === $uid && $slot.matches(/^s[1-6]$/)",
          ".validate": "newData.hasChildren(['n', 'j', 'lv', 'at'])",
          "n": {
            ".validate": "newData.isString() && newData.val().length <= 12"
          },
          "j": {
            ".validate": "newData.isString() && newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)"
          },
          "r": {
            ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 9"
          },
          "lv": {
            ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 999"
          },
          "x": {
            ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 999"
          },
          "tt": {
            ".validate": "newData.isString() && newData.val().length <= 16"
          },
          "k": {
            ".validate": "newData.isNumber()"
          },
          "b": {
            ".validate": "newData.isNumber()"
          },
          "e": {
            ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 99"
          },
          "at": {
            ".validate": "newData.isNumber() && newData.val() > 0"
          },
          "v": {
            ".validate": "newData.isString() && newData.val().length <= 16"
          },
          "w": {
            ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
          },
          "wp": {
            ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 99"
          },
          "a": {
            ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
          },
          "h": {
            ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
          },
          "c": {
            ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
          },
          "tn": {
            ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
          },
          "pt": {
            ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
          },
          "bb": {
            ".validate": "newData.hasChildren(['0', '1'])",
            "0": {
              ".validate": "newData.isString() && newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)"
            },
            "1": {
              ".validate": "newData.isNumber() && newData.val() >= 0"
            },
            "$other": {
              ".validate": false
            }
          },
          "$other": {
            ".validate": "newData.isNumber() || newData.isBoolean() || (newData.isString() && newData.val().length <= 64)"
          }
        }
      }
    },
    "plog": {
      ".read": "auth != null && auth.uid === 'OPERATOR_UID'",
      "$id": {
        ".write": "$id.matches(/^[a-z0-9]{12,24}_s[1-6]$/) && (newData.exists() || (auth != null && auth.uid === 'OPERATOR_UID'))",
        ".validate": "newData.hasChildren(['v', 'at', 'lv', 'j'])",
        "v": {
          ".validate": "newData.isString() && newData.val().length <= 16"
        },
        "at": {
          ".validate": "newData.isNumber() && newData.val() > 0"
        },
        "t0": {
          ".validate": "newData.isNumber() && newData.val() > 0"
        },
        "n": {
          ".validate": "newData.isString() && newData.val().length <= 12"
        },
        "j": {
          ".validate": "newData.isString() && newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)"
        },
        "r": {
          ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 9"
        },
        "lv": {
          ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 999"
        },
        "ci": {
          ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 999"
        },
        "st": {
          ".validate": "newData.isNumber()"
        },
        "map": {
          ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
        },
        "tn": {
          ".validate": "newData.isString() && (newData.val() === '' || (newData.val().matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !newData.val().matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/)))"
        },
        "pt": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        },
        "ses": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        },
        "d": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        },
        "dm": {
          "$m": {
            ".validate": "($m === '?' || ($m.matches(/^[A-Za-z0-9][A-Za-z0-9_]{0,39}$/) && !$m.matches(/^(constructor|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toString|toLocaleString|valueOf)$/))) && newData.hasChildren(['0', '1'])",
            "0": {
              ".validate": "newData.isNumber() && newData.val() >= 0"
            },
            "1": {
              ".validate": "newData.isNumber() && newData.val() >= 0"
            },
            "$other": {
              ".validate": false
            }
          }
        },
        "dl": {
          "$i": {
            ".validate": "$i.matches(/^[0-7]$/) && newData.hasChildren(['0', '1', '2', '3'])",
            "0": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "1": {
              ".validate": "newData.isNumber()"
            },
            "2": {
              ".validate": "newData.isString() && newData.val().length <= 30"
            },
            "3": {
              ".validate": "newData.isNumber()"
            },
            "$other": {
              ".validate": false
            }
          }
        },
        "k": {
          ".validate": "newData.isNumber()"
        },
        "b": {
          ".validate": "newData.isNumber()"
        },
        "g": {
          ".validate": "newData.isNumber()"
        },
        "pa": {
          ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 99"
        },
        "lg": {
          ".validate": "newData.val() === 0 || newData.val() === 1"
        },
        "dv": {
          ".validate": "newData.val() === 'm' || newData.val() === 'pc'"
        },
        "ms": {
          "$k": {
            ".validate": "$k.matches(/^[a-z][a-z0-9]{0,15}$/) && newData.isNumber() && newData.val() >= 0"
          }
        },
        "dd": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        },
        "d2": {
          ".validate": "newData.val() === 0 || newData.val() === 1"
        },
        "$other": {
          ".validate": "newData.isNumber() || newData.isBoolean() || (newData.isString() && newData.val().length <= 64)"
        }
      }
    }
  }
}`;(function(){const l=(a,n)=>typeof n=="string"&&!!a&&Object.prototype.hasOwnProperty.call(a,n),i=a=>l(MAPS,a)||typeof ROAD_SEGS<"u"&&l(ROAD_SEGS,a),v=plogClean;plogClean=function(a,n){const t=v.apply(this,arguments);if(!t)return t;try{l(JOBS,t.j)||(t.j="none"),t.map&&!i(t.map)&&(t.map="");const r={};for(const[e,s]of Object.entries(t.dm||{}))(e==="?"||i(e))&&(r[e]=s);t.dm=r,t.dl=(t.dl||[]).map(e=>[i(e[0])?e[0]:"?",e[1],l(BOSSES,e[2])||l(MOBS,e[2])?e[2]:"?",e[3]]);const o={};if(n&&n.ms&&typeof n.ms=="object")for(const[e,s]of Object.entries(n.ms).slice(0,40))/^[a-z][a-z0-9]{0,15}$/.test(e)&&(o[e]=clamp(Math.floor(+s)||0,0,1e9));t.ms=o,t.dd=clamp(Math.floor(+(n&&n.dd))||0,0,999),t.d2=n&&n.d2?1:0}catch{}return t};const w=rankClean;rankClean=function(){const a=w.apply(this,arguments);if(!a)return a;try{l(JOBS,a.j)||(a.j="none");for(const n of["w","a","h"])a[n]&&!l(ITEMS,a[n])&&(a[n]="");a.c&&!(typeof COSTUMES<"u"&&l(COSTUMES,a.c))&&(a.c=""),a.pt&&!(typeof PETS<"u"&&l(PETS,a.pt))&&(a.pt=""),a.tn&&!l(MAPS,a.tn)&&(a.tn=""),a.bb&&!l(BOSSES,a.bb[0])&&(a.bb=null)}catch{}return a},plogRules=function(){const a=Cloud.user?Cloud.user.uid:"\uc5ec\uae30\uc5d0_\ub0b4_\uacc4\uc815_ID";return RULES541.split("OPERATOR_UID").join(a)};const D=plogHTML;plogHTML=function(a){let n=D.apply(this,arguments);try{Plog.loadErr==="DENIED"?n=n.replace(/2\. <b>"rules": \{<\/b>[^<]*/,"2. \uaddc\uce59 \uce78\uc758 \ub0b4\uc6a9\uc744 <b>\ubaa8\ub450 \uc9c0\uc6b0\uace0</b> \uc544\ub798 \uc804\uccb4\ub97c \ubd99\uc5ec \ub123\uae30").replace('rows="9"','rows="12"').replace(/\uc774 \uaddc\uce59\uc740 \ub204\uad6c\ub098 \uc790\uae30 \uae30\ub85d \ud55c \uc904\uc744 \uc4f8 \uc218 \uc788\uace0, \uc77d\uae30\ub294 \uc9c0\uae08 \ub85c\uadf8\uc778\ud55c \uacc4\uc815\(([^)]*)\)\ub9cc \ub418\uac8c \ud569\ub2c8\ub2e4\./,"\uc774 \uaddc\uce59\uc740 \uc800\uc7a5 \u00b7 \uc21c\uc704 \u00b7 \ud50c\ub808\uc774 \uae30\ub85d \uc804\uccb4\ub97c \uc9c0\ud0b5\ub2c8\ub2e4 \u2014 \uc138\uc774\ube0c\ub294 \uc790\uae30 \uacc4\uc815\ub9cc, \uc21c\uc704\ub294 \uc790\uae30 \uac83\ub9cc \uc4f0\uae30, \ud50c\ub808\uc774 \uae30\ub85d \uc77d\uae30\ub294 \uc9c0\uae08 \ub85c\uadf8\uc778\ud55c \uacc4\uc815($1)\ub9cc."):Plog.list&&Cloud.user&&!/id="plRules"/.test(n)&&(n+=`<div class="sep"></div><div class="say">\ubcf4\uc548 \uaddc\uce59 (\uc6b4\uc601\uc790\uc6a9 \u00b7 \uc800\uc7a5 \u00b7 \uc21c\uc704 \u00b7 \ud50c\ub808\uc774 \uae30\ub85d \uc804\uccb4)</div><div class="muted" style="line-height:1.8">Firebase \ucf58\uc194 \u2192 Realtime Database \u2192 \uaddc\uce59 \u2192 \ub0b4\uc6a9\uc744 \ubaa8\ub450 \uc9c0\uc6b0\uace0 \ubd99\uc5ec \ub123\uae30 \u2192 \uac8c\uc2dc. \uc9c0\uae08 \ub85c\uadf8\uc778\ud55c \uacc4\uc815(${esc(Cloud.user.nick||"")})\uc774 \uc6b4\uc601\uc790\ub85c \ub4e4\uc5b4\uac11\ub2c8\ub2e4.</div><textarea class="plrules" id="plRules" readonly rows="8">${esc(plogRules())}</textarea><div class="btn2"><button class="btn big gold" data-a="plCopy">\uaddc\uce59 \ubcf5\uc0ac</button></div>`)}catch{}return n}})();
(function(){const p=document.createElement("style"),e="radial-gradient(ellipse at 50% 45%,rgba(255,250,236,0) 52%,rgba(140,96,44,.26) 100%),repeating-linear-gradient(84deg,rgba(110,80,40,.07) 0 1px,transparent 1px 6px),repeating-linear-gradient(-9deg,rgba(255,255,255,.14) 0 1px,transparent 1px 5px),#ecdfc1";p.textContent=`
#toasts .toast{position:relative;background:${e};color:#2a1a0e;font-family:var(--fs);font-weight:800;letter-spacing:.2px;
  border:0;border-left:5px solid #4a2d17;border-right:5px solid #4a2d17;border-radius:2px;padding:5px 30px 5px 13px;
  box-shadow:0 0 0 1px #1a1009,inset 0 1px 0 #fff7e4,inset 0 -1px 0 rgba(120,80,40,.35),3px 3px 0 rgba(0,0,0,.42);text-shadow:none}
#toasts .toast::after{content:'\u544a';position:absolute;right:6px;top:50%;width:17px;height:17px;margin-top:-9px;display:grid;place-items:center;
  background:#b0261c;color:#f7e6c8;font:900 11px/1 var(--fs);border-radius:2px;box-shadow:inset 0 0 0 1px rgba(255,214,190,.5),0 0 0 1px #6a120c;transform:rotate(-5deg)}
#toasts .toast.gold{color:#5a3604;border-left-color:#7a5214;border-right-color:#7a5214}
#toasts .toast.gold::after{content:'\u8cde'}
#toasts .toast.red{color:#7c170f;background:${e.replace("#ecdfc1","#f0d5c0")}}
#toasts .toast.red::after{content:'\u6025';background:#8e1a12}
#toasts .toast.blue{color:#1b2f52}
#toasts .toast.blue::after{content:'\u77e5'}
#toasts .toast.purple{color:#3c1f5e}
#toasts .toast.purple::after{content:'\u5947'}
#toasts .toast.mk543::after{content:'\u5e02'}
#toasts .toast.news543,#toasts .toast.rumor543{margin-top:9px;padding-top:7px}
#toasts .toast.news543::after{content:'\u5831'}
#toasts .toast.rumor543::after{content:'\u805e'}
#toasts .toast.news543::before,#toasts .toast.rumor543::before{content:'\u6771\u65b9\u65e5\u5831 \u865f\u5916';position:absolute;left:10px;top:-9px;padding:1px 6px 0;
  background:#f6edd8;color:#a3211a;font:900 9.5px/13px var(--fs);letter-spacing:1.5px;border:1px solid #2a1a0e;border-radius:1px;box-shadow:2px 2px 0 rgba(0,0,0,.3);white-space:nowrap}
#toasts .toast.rumor543::before{content:'\u98a8\u805e \u00b7 \uc800\uc7a3\uac70\ub9ac \uc18c\ubb38';color:#2a1a0e}
#toasts .toast .pxg,#toasts .toast .px520{filter:drop-shadow(1px 1px 0 rgba(60,36,16,.35))}

#tickerBtn{background:${e};color:#2a1a0e;font-family:var(--fs);font-weight:900;text-shadow:none;border:1px solid #1a1009;border-radius:2px;
  box-shadow:inset 3px 0 0 #4a2d17,inset -3px 0 0 #4a2d17,2px 2px 0 rgba(0,0,0,.42);padding:2px 9px 2px 9px}
#tickerBtn::before{content:'\u5e02';display:inline-block;width:13px;height:13px;line-height:13px;margin-right:4px;text-align:center;vertical-align:1px;
  background:#b0261c;color:#f7e6c8;font:900 9px/13px var(--fs);border-radius:1px;transform:rotate(-5deg)}
#tickerBtn .pxg{display:none}
#tickerBtn.on{background:${e.replace("#ecdfc1","#d8c296")};box-shadow:inset 3px 0 0 #4a2d17,inset -3px 0 0 #4a2d17,inset 0 2px 0 rgba(60,36,16,.35);transform:translateY(1px)}
#ticker{background:${e};color:#2a1a0e;font-family:var(--fs);font-weight:900;text-shadow:none;white-space:nowrap;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,124px),1fr));gap:1px 12px;
  z-index:5;border:1px solid #1a1009;border-radius:2px;padding:6px 10px 5px;box-shadow:inset 0 3px 0 #4a2d17,inset 0 -3px 0 #4a2d17,2px 3px 0 rgba(0,0,0,.4)}
#ticker span{margin:0;overflow:hidden;text-overflow:ellipsis;border-bottom:1px dotted rgba(60,36,16,.3);padding:1px 0}
#ticker .up{color:#ad2218!important}#ticker .down{color:#1d4791!important}
#ticker .pxg{filter:drop-shadow(1px 1px 0 rgba(60,36,16,.35))}
.pc #ticker{bottom:calc(118px + env(safe-area-inset-bottom))}
@media (max-height:520px){ .pc #tickerBtn,.pc #ticker{bottom:auto!important} }
`,document.head.appendChild(p);const n={cur:null},s=t=>(t in TOAST_PRI||(TOAST_PRI[t]=TOAST_PRI[t.split(" ")[0]]??0),t),d=addNews;addNews=function(t,o){n.cur=o;try{return d.apply(this,arguments)}finally{n.cur=null}},TOASTS.add("hanji543",function(t){try{const o=String(t[0]??""),i=t[1]||"";if(/\uc0c8\ub85c\uc6b4 \uacbd\uc81c\ub274\uc2a4/.test(o)&&n.cur){const[a,r]=n.cur;{const c=`${a||""} ${r||"\uc0c8 \uc18c\uc2dd"}`.trim(),x=s("blue news543");t[0]=c,t[1]=x,t.length=2;return}}if(/^\ud83d\udcdc\s*\uc18c\ubb38/.test(o)){const a=o.replace(/^\ud83d\udcdc\s*\uc18c\ubb38\s*/,"").replace(/^\(([^)]*)\):\s*/,"($1) "),r=s((i||"blue")+" rumor543");t[0]=a,t[1]=r,t.length=2;return}if(/^(\ud83d\udcc8|\ud83d\udcc9)/.test(o)){const a=o,r=s((i||"")+" mk543");t[0]=a,t[1]=r,t.length=2;return}}catch{}}),setInterval(()=>{try{for(const t of ToastQ.live){if(t.x543||!/54[34]/.test(t.kind||""))continue;t.x543=1;const o=t.kind.split(" ")[0];(o==="gold"||o==="red")&&(t.until+=700),/news543|rumor543/.test(t.kind)&&(t.until+=1300)}}catch{}},100)})();
(function(){const p="radial-gradie