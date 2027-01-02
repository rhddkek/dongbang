ttom:3px}
 ${o} .wb>.row.h772row>.hv9 .ha{left:50px}
 ${o} .wb>.row.h772row>.hv9 .hg{width:101px;height:30px;bottom:-9px;left:0}
 ${o} .wb>.row.h772row.vac9>.hv9 .hf.f0{left:4px} ${o} .wb>.row.h772row.vac9>.hv9 .hs{left:32px} ${o} .wb>.row.h772row.vac9>.hv9 .hc.c0{left:56px} ${o} .wb>.row.h772row.vac9>.hv9 .hc.c1{left:74px}
 /* 16\ucc28: \uc138\ub85c \ud55c \uc904\uc9dc\ub9ac \ube48 \ud130 \u2014 \uadf8\ub9bc\uc744 \uc904\uc5ec \ub545 \uc774\ub984\uc774 \u300c\u2026\u300d \uc5c6\uc774 \ub2e4 \ubcf4\uc774\uac8c */
 ${o} .wb>.row.h772row.vac9.cp9>.hv9{width:62px;height:26px;margin-right:0}
 ${o} .wb>.row.h772row.vac9.cp9>.hv9 .hg{width:66px;height:20px;left:-2px;bottom:-4px}
 ${o} .wb>.row.h772row.vac9.cp9>.hv9 .hf.f0{left:1px;bottom:3px;width:18px;height:10px}
 ${o} .wb>.row.h772row.vac9.cp9>.hv9 .hs{left:19px;bottom:3px;width:15px;height:15px}
 ${o} .wb>.row.h772row.vac9.cp9>.hv9 .hc{width:15px;height:15px}
 ${o} .wb>.row.h772row.vac9.cp9>.hv9 .hc.c0{left:34px;bottom:1px} ${o} .wb>.row.h772row.vac9.cp9>.hv9 .hc.c1{left:47px;bottom:3px}
 ${o} .wb>.row.h772row.vac9.cp9 .t1{font-size:14px!important;letter-spacing:0!important}
 ${o} #mBody.wb>.row.h772row.vac9.cp9>.btn.btn{padding:0 9px!important;min-width:0!important}
 ${o} .wb>.pd9{gap:4px}
 ${o} .wb>.pd9>.pd9c .pd9b{border-width:13px 8px 7px;border-image-width:13px 8px 7px;padding:4px 1px 2px;max-width:none}
 ${o} .wb>.pd9>.pd9c.p1 .pd9b{padding-top:20px}
 ${c.ped1?`${o} .wb>.pd9>.pd9c.p1 .pd9b{border-width:14px 5px 17px;border-image-width:15px 20px 21px 20px;padding-top:4px}`:""}
 ${o} .wb>.pd9>.pd9c.p2 .pd9b{padding-top:12px}
 ${c.ped2?`${o} .wb>.pd9>.pd9c.p2 .pd9b{border-width:17px 6px 8px;border-image-width:17px 11px 8px 11px;padding-top:6px}`:""}
 ${o} .wb>.pd9>.pd9c b{font-size:16px}
 ${o} .wb>.pd9>.pd9c.p1 b{font-size:18px}
 ${o} .wb>.pd9>.pd9c .pd9m img{width:46px;height:46px}
 ${o} .wb>.pd9>.pd9c.p1 .pd9m img{width:60px;height:60px}
 ${o} .wb>.pd9>.pd9c .pd9m{margin-bottom:-8px}
}
${y} .wb .muted{color:var(--meta9,#9e8b70)}

`,document.head.appendChild(U);const _=r=>{const i=String(r).match(/[\d.]+/g);return!i||i.length<3?null:[+i[0],+i[1],+i[2],i[3]==null?1:+i[3]]},Z=r=>(r/=255,r<=.03928?r/12.92:Math.pow((r+.055)/1.055,2.4)),X=r=>.2126*Z(r[0])+.7152*Z(r[1])+.0722*Z(r[2]),nt=(r,i)=>{const a=X(r),s=X(i);return(Math.max(a,s)+.05)/(Math.min(a,s)+.05)},et=(r,i)=>{const a=r[3];return[r[0]*a+i[0]*(1-a),r[1]*a+i[1]*(1-a),r[2]*a+i[2]*(1-a),1]},Bt=([r,i,a])=>{r/=255,i/=255,a/=255;const s=Math.max(r,i,a),d=Math.min(r,i,a);let p=0,e=0;const l=(s+d)/2;if(s!==d){const m=s-d;e=l>.5?m/(2-s-d):m/(s+d),p=s===r?(i-a)/m+(i<a?6:0):s===i?(a-r)/m+2:(r-i)/m+4,p/=6}return[p,e,l]},qt=([r,i,a])=>{if(!i)return[a*255,a*255,a*255];const s=a<.5?a*(1+i):a+i-a*i,d=2*a-s,p=e=>(e=(e+1)%1,e<1/6?d+(s-d)*6*e:e<1/2?s:e<2/3?d+(s-d)*(2/3-e)*6:d);return[p(r+1/3)*255,p(r)*255,p(r-1/3)*255]},St=[202,172,130,1],jt=(r,i)=>{const a=X(i)<.18,[s,d,p]=Bt(r);let e=p;const l=Math.min(1,a?d:d*.9);for(let m=0;m<40;m++){const h=qt([s,l,e]);if(nt(h.concat(1),i)>=4.6)return h;if(e+=a?.025:-.025,e<=0||e>=1)break}return a?[239,228,200]:[42,26,14]},Mt=".sk-row.bmr.sel795,.ld9s.now,.ti9 i,.eq9b b,.hp9,.btn,.tabs .tab,.fd736 button,.more775,.lg7-top,#mTitle,.sh9,.cxh,.qsec,.h685,.fd736>b,.ch627,.lg7-top,.btn.teal,.btn.gold,.tabs .tab.on,details.f734>summary,details.set643>summary",Gt=r=>{if(r.closest&&r.closest(Mt))return[40,26,30,1];const i=[];let a=r;for(;a&&a!==z;){const d=getComputedStyle(a);let p=_(d.backgroundColor);if((!p||p[3]<.05)&&/gradient/.test(d.backgroundImage)){const e=d.backgroundImage.match(/rgba?\([^)]+\)/);e&&(p=_(e[0]))}if(p&&p[3]>=.05&&(i.push(p),p[3]>=.95))break;a=a.parentElement}let s=i.length&&i[i.length-1][3]>=.95?i.pop():St;for(;i.length;)s=et(i.pop(),s);return s},At=".lf9>.btn,.h772row>.btn,.wb>.row>.btn[data-rrefresh],.pd9b,.pd9b *,.h772top>.btn,.mk-btns>.btn,.wb>.btn:first-child,.stabs .tab,.stabs .tab *,.sl794>button,.sl794>button *,.sm9 *,.sd-perks *,.tg9,canvas,img,svg,input,select,option,script,style,.rb9,.rb9 *,.pg9n,.pg9n *",Ct=".nt9h>i,.sd6-bar,.sd-bar,.sd-perks .nx9,.rk641 .nb641.me,.eq9b,.ld9s.now,.ti9 i,.ps9s i,.s9k,.sh9,.cxh,.qsec,.h685,.ch627,.cs9-fig,.lg7-top,.fd736>b,.pb9,.ch9,.pf791 .lb,.si9,details.f734>summary,details.set643>summary",Tt=()=>{for(const r of z.querySelectorAll(".wb *, .wh *")){if(r.matches(At)||!r.offsetParent)continue;const i=getComputedStyle(r);if(!r.dataset.i9b&&!r.matches("button,.btn,.tab,.lg7-btn,summary")&&!r.closest("button,.btn,.tab,"+Ct)){let l=_(i.backgroundColor);if((!l||l[3]<.05)&&/gradient/.test(i.backgroundImage)){const m=i.backgroundImage.match(/rgba?\([^)]+\)/);m&&(l=_(m[0]))}l&&l[3]>=.12&&X(l)<.2&&(r.style.setProperty("background","rgba(255,246,222,.12)","important"),r.style.setProperty("box-shadow","none","important"),(