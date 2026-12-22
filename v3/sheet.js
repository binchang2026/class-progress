// 一張 A4 的學習進度單：html() 是整張紙，brief() 是手機看的重點，兩邊同一份資料
const SHEET=(()=>{
const h=S.esc,dt=t=>{const d=new Date(t);return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()},md=d=>+d.slice(5,7)+'/'+ +d.slice(8);
const LIVE='https://binchang2026.github.io/class-progress/v2/parent.html#report';
const url=/claude|localhost/.test(location.hostname)?LIVE:new URL('parent.html#report',location.href).href;
let qr='';try{const q=qrcode(0,'M');q.addData(url);q.make();const n=q.getModuleCount();let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))p+=`M${x} ${y}h1v1h-1z`;qr=`<svg viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="家長簽名頁 QR code"><path fill="#fff" d="M-2 -2h${n+4}v${n+4}h-${n+4}z"/><path d="${p}"/></svg>`}catch(e){}
const say=d=>d.lag?`還差 ${d.lag} 個單元跟上`:'跟上進度了';
const note=(t,n=2)=>(t||'').trim()?`<p>${h(t.trim())}</p>`:'<u></u>'.repeat(n);
// 單元多於 8 個時，只印上課進度前後的 8 個
const win=d=>{const n=d.units.length,s=n>8?Math.max(0,Math.min(n-8,d.plan-4)):0;return d.units.slice(s,s+8).map((u,i)=>({u,i:i+s,v:d.a[i+s]||0}))};
const IC=['','◐','✓'];
const html=(d,sig)=>`<article class="sh"><header><div><h1>${h(d.name)}</h1><p>學習進度單</p></div><dl><div><dt>班級</dt><dd>${h(d.cls)}</dd></div><div><dt>老師</dt><dd>${h(d.t)}</dd></div><div><dt>日期</dt><dd>${dt(d.at)}</dd></div></dl></header>
<section class="a"><h2>${say(d)}</h2><div class="k"><p><strong>${d.pct}%</strong>課程完成</p><p><strong>${d.avg??'—'}</strong>作業平均</p><p><strong>${d.late}</strong>份缺交</p></div></section>
<section class="r">${win(d).map(x=>`<div data-s="${x.v}" class="${x.i===d.plan?'pl':''}"><b>${x.v===2?'✓':x.i+1}</b><span>${h(x.u)}</span>${x.i===d.plan?'<i>上課到這</i>':''}</div>`).join('')}</section>
<div class="two"><section><h3>改好的作業</h3>${d.g.length?d.g.map(x=>`<div class="g"><div><b>${h(x.t)}</b><span>${h(x.n)}</span></div><strong>${x.s}</strong></div>`).join(''):'<p class="no">還沒有改好的作業</p>'}</section>
<section><h3>回家要做</h3>${d.d.length?d.d.map(x=>`<div class="d"><em></em><b>${h(x.t)}</b><span>${x.k?`<mark>${x.k}</mark>`:md(x.due)+' 前'}</span></div>`).join('')+(d.more?`<p class="no">還有 ${d.more} 份，請看系統</p>`:''):'<p class="no">作業都交了！</p>'}</section></div>
<section class="n"><h3>老師的話</h3><div class="nt">${note(d.note,12)}</div></section>
<footer><section><h3>家長簽名</h3><div class="sg2">${sig?`<b>${h(sig.n)}</b><span>${dt(sig.at)} 線上簽名</span>`:''}</div></section><section><h3>想跟老師說</h3><div class="nt">${sig&&sig.r?`<p>${h(sig.r)}</p>`:'<u></u><u></u>'}</div></section><section class="q">${qr}<p>也可以掃描<br>在手機上簽</p></section></footer></article>`;
const brief=(d,own)=>`<div class="bf"><div class="bh"><b>${h(d.name)}・${h(d.cls)}</b><strong>${say(d)}</strong></div><div class="bk"><p><strong>${d.pct}%</strong>完成</p><p><strong>${d.avg??'—'}</strong>平均分</p><p><strong>${d.late}</strong>份缺交</p></div><div class="bd"><b>回家要做</b>${d.d.length?d.d.slice(0,3).map(x=>`<span>${h(x.t)}（${x.k||md(x.due)+' 前'}）</span>`).join('')+(d.d.length+d.more>3?`<span>還有 ${d.d.length+d.more-3} 份</span>`:''):'<span>作業都交了！</span>'}</div>${own?'':`<div class="bn"><b>老師的話</b><div class="nt">${note(d.note)}</div></div>`}</div>`;
return {html,brief,note}})();
