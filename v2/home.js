{
const D=S.data,sum=(a,f)=>a.reduce((n,x)=>n+f(x),0),$=q=>document.querySelector(q),h=S.esc;
const PG={s:'student',t:'teacher',p:'parent',a:'admin'},R=[['s','學生','待交'],['t','老師','待批改'],['p','家長','待簽名'],['a','管理者','落後學生']];
const N={s:sum(D.students,s=>S.todo(s.id).length),t:S.pending().length,p:sum(D.students,s=>S.unsigned(s.id).length),a:S.behind().length};
const IC={s:'<path d="M4 9l12-5 12 5-12 5zM9 12v7c4 4 10 4 14 0v-7M28 9v9"/>',t:'<path d="M5 27l3-9L22 4l6 6-14 14zM19 7l6 6"/>',p:'<circle cx="11" cy="9" r="5"/><circle cx="23" cy="14" r="3.5"/><path d="M2 28c0-9 18-9 18 0M20 23c4-3 9-1 9 5"/>',a:'<path d="M4 28V15h6v13M13 28V5h6v23M22 28V11h6v17M2 28h28"/>'},ic=k=>`<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${IC[k]}</svg>`;
// 像素人物：每個字母是一種顏色
const PAL={K:'#14121f',S:'#ffcf9e',H:'#5a3418',Y:'#ffd21f',B:'#1f6fd1',R:'#e5243b',W:'#fff',N:'#34405e',G:'#9aa3b5',P:'#a23bb0',O:'#ff8a1f'};
const SP={s:'...YYYYYY...|..YYYYYYYY..|.YYYYYYYYYYY|..HSSSSSSH..|..SSKSSKSS..|..SSSSSSSS..|...SSRRSS...|..BBBWWBBB..|.RBBBWWBBBR.|.RBBBBBBBBR.|.SBBBBBBBBS.|..NNNNNNNN..|..NNN..NNN..|..WWW..WWW..|..KKK..KKK..',
t:'...HHHHHH...|..HHHHHHHH..|..HSSSSSSH..|.KKKKSSKKKK.|..KWKKKKWK..|..KKKSSKKK..|...SSRRSS...|..WWWRRWWW..|.WWWWRRWWWWR|.WWWWRRWWWWR|.SWWWRRWWWSR|..NNNNNNNN.Y|..NNN..NNN..|..NNN..NNN..|..KKK..KKK..',
p:'...HHHHHH...|..HHHHHHHH..|.HHSSSSSSHH.|.HHSKSSKSHH.|.HHSSSSSSHH.|.HHSSRRSSHH.|.HH.SSSS.HH.|..OOOOOOOO..|.OOOOOOOOOO.|.OOOOYYOOOO.|.SOOOOOOOOS.|..PPPPPPPPYY|.PPPPPPPPPYY|...SS..SS...|...RR..RR...',
a:'...GGGGGG...|..GGGGGGGG..|..GSSSSSSG..|..SSKSSKSS..|..SSSSSSSS..|..SGGGGGGS..|...SSSSSS...|..KKWRRWKK..|.KKKWRRWKKK.|.KKKKRRKKYYY|.SKKKKKKKYWW|..KKKKKKKYWW|..KKK..KKYYY|..KKK..KKK..|..HHH..HHH..'};
const sprite=k=>`<svg viewBox="0 0 12 15" shape-rendering="crispEdges" aria-hidden="true">${SP[k].split('|').map((r,y)=>[...r].map((c,x)=>c==='.'?'':`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`).join('')).join('')}</svg>`;
const FL={s:'1F',t:'2F',p:'3F',a:'4F'},CH={s:'#ffe27a',t:'#ff9d9d',p:'#9fe0ff',a:'#ffffff'};
const LINK={s:'交作業',t:'改作業',p:'簽名',a:'看全部'};
const H={
 street:['招牌','<path fill="#6cc5ff" d="M0 0h32v32H0z"/><path fill="#1546d6" d="M3 6h5v20H3z"/><path fill="#d4152b" d="M10 6h5v20h-5z"/><path fill="#ffc400" d="M17 6h5v20h-5z"/><path fill="#14121f" d="M24 6h5v20h-5zM0 28h32v4H0z"/>',()=>`<h1>交了、改了、<br>學到哪，一看就懂</h1><div class="st"><svg class="bg" preserveAspectRatio="none" viewBox="0 0 1200 600" aria-hidden="true"><path fill="#fff" d="M60 70h260v530H60zM340 20h250v580H340zM610 50h260v550H610zM890 90h250v510H890z"/><path fill="#cdeaff" d="M85 100h210v60H85zM85 200h210v60H85zM85 300h210v60H85zM85 400h210v60H85zM365 50h200v70H365zM365 170h200v70H365zM365 290h200v70H365zM365 410h200v60H365zM635 80h210v60H635zM635 190h210v60H635zM635 300h210v60H635zM635 410h210v60H635zM915 120h200v60H915zM915 230h200v60H915zM915 340h200v60H915zM915 440h200v50H915z"/><path fill="#14121f" d="M0 545h1200v55H0z"/><path stroke="#ffc400" stroke-width="5" stroke-dasharray="46 30" d="M0 572h1200"/><path stroke="#14121f" stroke-width="3" d="M0 14h1200"/></svg><svg class="hw" viewBox="0 0 40 48" aria-hidden="true"><path d="M3 3h26l8 8v34H3z" fill="#fff" stroke="#14121f" stroke-width="3"/><path d="M10 18h20M10 26h20M10 34h9" stroke="#14121f" stroke-width="3"/><circle cx="27" cy="35" r="7" fill="none" stroke="#d4152b" stroke-width="3.5"/></svg>${R.map(([k,l,w])=>`<button class="sg" style="background:var(--${k})" data-k="${k}">${ic(k)}<b>${l}</b><i><strong>${N[k]}</strong>${w}</i></button>`).join('')}</div>`],
 chalk:['黑板','<path fill="#a8713b" d="M0 0h32v32H0z"/><path fill="#1d4a3a" d="M3 3h26v23H3z"/><path fill="none" stroke="#fff" stroke-width="2" d="M7 15c0-7 9-7 9 0s-9 7-9 0M18 15h7M22 11l4 4-4 4"/>',()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.5"/></filter></svg><h1>今天的作業，走到哪了？</h1><div class="fl">${R.map(([k,l,w],i)=>`<button class="ck" style="--c:${CH[k]}" data-k="${k}"><svg class="ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="300" d="M52 3C20 1 3 22 4 52s22 46 50 45 44-22 42-50S76 3 44 6"/></svg>${ic(k)}<b>${l}</b><i><strong>${N[k]}</strong> ${w}</i></button>${i<3?`<svg class="ar a${i+1}" viewBox="0 0 60 40" aria-hidden="true"><path d="M5 22c16-7 32-7 48-2M40 8l14 12-13 13"/></svg>`:''}`).join('')}</div><div class="dust" aria-hidden="true">${Object.values(CH).map(c=>`<u style="--c:${c}"></u>`).join('')}</div>`],
 lift:['電梯','<path fill="#31353c" d="M0 0h32v32H0z"/><path fill="#d9dee5" d="M3 9h12v23H3zM17 9h12v23H17z"/><path fill="#ff4a2e" d="M12 3h8v3h-8z"/>',()=>`<div class="car"><div class="led"><span id="fl">1F</span><small id="fn">請按樓層</small></div><div class="door" id="door"><div class="in"><h2 id="lt"></h2><div class="ns" id="ln"></div></div><div class="dl">補</div><div class="dr">習</div></div></div><div class="pan"><h1>要到哪一樓？</h1>${[...R].reverse().map(([k,l,w])=>`<button class="fb" data-k="${k}"><em>${FL[k]}</em><span><b>${l}</b><i>${N[k]} ${w}</i></span></button>`).join('')}</div>`],
 pixel:['遊戲','<path fill="#7ad7f0" d="M0 0h32v32H0z"/><path fill="#5fc13c" d="M0 22h32v10H0z"/><path fill="#ffd21f" d="M10 5h12v5H10z"/><path fill="#ffcf9e" d="M10 10h12v6H10z"/><path fill="#1f6fd1" d="M8 16h16v8H8z"/><path fill="#14121f" d="M12 12h2v2h-2zM18 12h2v2h-2zM10 24h4v4h-4zM18 24h4v4h-4z"/>',()=>`<div class="cl" style="top:16%"></div><div class="cl" style="top:30%;animation-delay:-22s"></div><div class="land"></div><h1>選角色</h1><div class="pcs">${R.map(([k,l])=>`<button class="pc" data-k="${k}">${N[k]?`<i>${N[k]}</i>`:''}${sprite(k)}<b>${l}</b></button>`).join('')}</div><div class="box"><h2 id="pt"><span class="blink">▶</span> 點一個角色開始</h2><div class="ns" id="pn"></div></div>`],
 big:['大字','<path fill="#fff" d="M0 0h32v32H0z"/><path fill="#ffe100" d="M18 4h11v24H18z"/><path fill="none" stroke="#000" stroke-width="4" d="M2 26L9 6l7 20M5 19h8"/>',()=>`<h1>你是誰？</h1>${R.map(([k,l,w])=>`<button class="bg5" data-k="${k}"><b>${l}</b><i><strong>${N[k]}</strong>${w}</i><span aria-hidden="true">→</span></button>`).join('')}`]
};
const CL={street:'street',chalk:'chalk',lift:'lift',pixel:'pixel',big:'big5'},KEY='cram4.home.v1';
let cur='street',tm;try{cur=localStorage.getItem(KEY)||cur}catch(e){}if(!H[cur])cur='street';
const d=$('#d'),ask=k=>'你是哪位'+R.find(r=>r[0]===k)[1]+'？',go=k=>location.href=PG[k]+'.html';
// 名字太多就分頁，不往下捲
function names(k,el,per,pg=0){const L={s:D.students,t:D.teachers,p:D.parents}[k],c={s:x=>S.todo(x.id).length,t:x=>S.pending(x.id).length,p:x=>sum(S.kids(x.id),s=>S.unsigned(s.id).length)}[k];
 per=Math.max(2,per);const more=L.length>per,q=more?per-1:per,m=Math.ceil(L.length/q);pg%=m;
 el.innerHTML=L.slice(pg*q,pg*q+q).map(x=>`<button data-id="${h(x.id)}">${h(x.name)}${c(x)?`<small>${c(x)}</small>`:''}</button>`).join('')+(more?`<button data-more>${pg+1}/${m} 更多 ›</button>`:'');
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>{if('more' in b.dataset)return names(k,el,per,pg+1);const u=S.ui();u.who={...u.who,[k]:b.dataset.id};S.ui(u);go(k)})}
const room=(el,w,hh)=>Math.floor((el.clientWidth+8)/(w+8))*Math.max(1,Math.floor((el.clientHeight+8)/(hh+8)));
function pick(k){
 const none=k!=='a'&&!{s:D.students,t:D.teachers,p:D.parents}[k].length;
 document.querySelectorAll('#stage [data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 if(cur==='lift'){clearTimeout(tm);const dr=$('#door');dr.classList.remove('open');$('#fl').textContent=FL[k];$('#fn').textContent=R.find(r=>r[0]===k)[1];
  tm=setTimeout(()=>{if(k==='a'||none){dr.classList.add('open');$('#lt').textContent='';$('#ln').innerHTML='';tm=setTimeout(()=>none?location.href='admin.html#roster':go(k),650);return}$('#lt').textContent=ask(k);names(k,$('#ln'),room($('#ln'),104,46));dr.classList.add('open')},450);return}
 if(none)return location.href='admin.html#roster';if(k==='a')return go(k);
 if(cur==='pixel'){$('#pt').textContent=ask(k);names(k,$('#pn'),room($('#pn'),104,innerHeight<=500?32:40));return}
 $('#dt').textContent=ask(k);names(k,d.querySelector('.ns'),cur==='big'?8:12);d.showModal()}
function draw(){clearTimeout(tm);document.body.dataset.h=cur;const st=$('#stage');st.className=CL[cur];st.innerHTML=H[cur][2]();
 st.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>pick(b.dataset.k));
 $('#sw').innerHTML='<b>換風格</b>'+Object.entries(H).map(([k,v])=>`<button data-h="${k}" class="${k===cur?'on':''}" aria-pressed="${k===cur}"><svg viewBox="0 0 32 32" aria-hidden="true">${v[1]}</svg>${v[0]}</button>`).join('')+'<small>範例資料</small>';
 $('#sw').querySelectorAll('button').forEach(b=>b.onclick=()=>{location.hash=b.dataset.h})}
function route(){const x=location.hash.slice(1);if(H[x]){cur=x;try{localStorage.setItem(KEY,cur)}catch(e){}}if(d.open)d.close();draw()}
addEventListener('hashchange',route);route();
$('.x').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
addEventListener('storage',e=>{if(e.key===S.key)location.reload()});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw&&!d.open){rw=innerWidth;draw()}});
}
