// 兩頁共用的資料層：存在這個瀏覽器的 localStorage，換正式後端時只改 load / save
const S=(()=>{
const K='cram5.v1',UK='cram5.ui.v1';let mem=null,memUi=null;
const pad=n=>String(n).padStart(2,'0');
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const H=36e5;
function seed(){
 const now=Date.now(),d={teachers:[{id:'t1',name:'林老師',sub:'數學'},{id:'t2',name:'陳老師',sub:'英文'},{id:'t3',name:'王老師',sub:'理化'}],
 classes:[
 {id:'c1',name:'數學 A 班',t:'t1',plan:4,units:['負數與數線','整數加減','整數乘除','指數律','因數與倍數','分數運算','一元一次式','一次方程式']},
 {id:'c2',name:'英文 B 班',t:'t2',plan:5,units:['過去式','過去進行式','連接詞','不定詞','動名詞','比較級','最高級','關係代名詞']},
 {id:'c3',name:'理化 C 班',t:'t3',plan:3,units:['直線運動','力與加速度','牛頓第三定律','圓周運動','功與動能','位能與守恆','槓桿原理','電流磁效應']}],
 parents:[],students:[],tasks:[],subs:{},prog:{},msgs:[],reports:[]};
 const Q={c1:[['整數加減 5 題',['(-7)+12 = 5\n8-(-3) = 11\n(-6)-9 = -15','(-7)+12 = 5\n8-(-3) = 5\n(-6)-9 = -15']],['整數乘除 5 題',['(-4)×6 = -24\n(-36)÷(-9) = 4\n(-2)×(-5)×3 = 30','(-4)×6 = -24\n(-36)÷(-9) = -4\n(-2)×(-5)×3 = 30']],['指數律練習',['2³×2⁴ = 2⁷ = 128\n(3²)³ = 3⁶ = 729\n5⁶÷5⁴ = 5² = 25','2³×2⁴ = 2¹²\n(3²)³ = 3⁶ = 729\n5⁶÷5⁴ = 5² = 25']],['找出最大公因數',['36 = 2²×3²\n60 = 2²×3×5\n最大公因數 = 2²×3 = 12','36 = 2²×3²\n60 = 2²×3×5\n最大公因數 = 2×3 = 6']]],
 c2:[['連接詞造句',['I was tired, so I went to bed.\nI like tea, but he likes milk.','I was tired, but I went to bed.\nI like tea, but he likes milk.']],['不定詞造句',['I want to learn English.\nShe decided to join the team.','I want learn English.\nShe decided to join the team.']],['動名詞造句',['I enjoy reading at night.\nHe finished doing his homework.','I enjoy to read at night.\nHe finished doing his homework.']],['比較級 3 句',['My bag is heavier than yours.\nMath is more difficult than art.\nTom runs faster than Ben.','My bag is heavier than yours.\nMath is difficulter than art.\nTom runs faster than Ben.']]],
 c3:[['算平均速率',['路程 120 m，時間 15 s\n平均速率 = 120÷15 = 8 m/s','路程 120 m，時間 15 s\n平均速率 = 15÷120 = 0.125 m/s']],['F = ma 計算',['質量 2 kg，加速度 3 m/s²\nF = 2×3 = 6 N','質量 2 kg，加速度 3 m/s²\nF = 2+3 = 5 N']],['作用力與反作用力',['我推牆，牆也推我。\n兩個力大小相同、方向相反，\n作用在不同物體上。','我推牆，牆也推我。\n兩個力會互相抵消。']],['圓周運動觀念',['繩子拉球轉圈，拉力指向圓心。\n繩子斷掉時，球沿切線飛出。','繩子拉球轉圈，拉力指向圓心。\n繩子斷掉時，球往圓心外直直飛出。']]]};
 const due=[-15,-9,-3,2],wait={t1:9,t2:26,t3:58};
 for(const c of d.classes)Q[c.id].forEach((q,i)=>d.tasks.push({id:c.id+'a'+i,c:c.id,u:c.plan-3+i,title:q[0],due:day(due[i])}));
 const P=(s,c,lag,b)=>{const cl=d.classes.find(x=>x.id===c),p=cl.plan,a=[];
  cl.units.forEach((_,u)=>a[u]=u<p-lag?2:u===p-lag?1:0);d.prog[s+'|'+c]=a;
  d.tasks.filter(t=>t.c===c).forEach((t,i)=>{const k=t.id+'|'+s,at=now+due[i]*24*H-(7+i*2+s.length)*H,w=wait[cl.t]*H;
   if(t.u<p-lag){const sc=Math.min(100,b+[2,-3,4,0][i]);d.subs[k]={st:'graded',x:Q[c][i][1][sc>=80?0:1],at,score:sc,note:sc>=90?'觀念很清楚，繼續保持！':sc>=80?'寫得不錯，記得再驗算一次。':'有一題要再看一次。',marks:sc>=80?[{k:'o',x:62,y:24}]:[{k:'o',x:62,y:15},{k:'x',x:70,y:30}],gat:at+w,signed:i<2?at+w+8*H:0}}
   else if(t.u===p-lag&&lag===0){d.subs[k]={st:'submitted',x:Q[c][i][1][b>=85?0:1],at:now-(3+(b%7)*5)*H-(cl.t==='t3'?40*H:0)}}
   else if(t.u===p-lag&&b<65){d.subs[k]={st:'returned',x:Q[c][i][1][1],at,score:52,note:'圈起來的地方觀念反了，訂正後再交一次。',marks:[{k:'x',x:66,y:18}],gat:at+w}}
  })};
 [['陳柏宇','陳媽媽',[['c1',0,92],['c2',1,84]]],['林采潔','林爸爸',[['c1',0,88]]],['黃冠廷','黃媽媽',[['c1',2,61]]],['張語彤','張媽媽',[['c1',1,79]]],['李承恩','李爸爸',[['c1',0,95]]],['吳欣妤','吳媽媽',[['c1',3,58]]],
 ['陳柏安','陳媽媽',[['c2',0,81]]],['許庭瑜','許爸爸',[['c2',0,90],['c3',0,86]]],['蔡宗翰','蔡媽媽',[['c2',2,63]]],['鄭雅文','鄭媽媽',[['c2',0,93]]],
 ['周子軒','周爸爸',[['c3',0,78]]],['劉思妤','劉媽媽',[['c3',1,82]]],['郭品睿','郭爸爸',[['c3',2,60]]],['洪詩涵','洪媽媽',[['c3',0,91]]]].forEach(([n,pn,cs],i)=>{
  let p=d.parents.find(x=>x.name===pn);if(!p)d.parents.push(p={id:'p'+(d.parents.length+1),name:pn});
  const id='s'+(i+1);d.students.push({id,name:n,p:p.id,c:cs.map(x=>x[0])});cs.forEach(x=>P(id,...x))});
 d.msgs=[{s:'s3',t:'t1',f:'p',x:'冠廷最近指數律一直卡住，需要留下來加強嗎？',at:now-5*H},{s:'s1',t:'t1',f:'p',x:'謝謝老師，柏宇說這次作業有聽懂。',at:now-30*H},{s:'s1',t:'t1',f:'t',x:'他這週進步很多，請繼續鼓勵他。',at:now-27*H}];
 return d}
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const o={day,H,data:null,
 load(){const v=get(K);if(v){o.data=v;v.reports||=[]}else if(!o.data){o.fresh();put(K,o.data)}return o.data},
 fresh(){const e=o.data?.emails||{},m=o.data?.admins||[];o.data=seed();o.data.emails=e;o.data.admins=m;o.send('s1','c1','這週觀念很穩，因數分解可以再練快一點。');o.send('s3','c1','指數律還不熟，週三放學後留下來 30 分鐘一起訂正。');o.send('s8','c2','單字背得很扎實，比較級請再多造兩句。');const x=o.send('s2','c1','這週作業都準時交，很棒！');x.signed=x.at+5*H;x.reply='謝謝老師，在家也有複習。'},
 save(){return put(K,o.data)},
 reset(){o.fresh();return o.save()},
 blank(){o.data={emails:{},admins:o.data.admins||[],teachers:[],classes:[],parents:[],students:[],tasks:[],subs:{},prog:{},msgs:[],reports:[]};return o.save()},
 ui(v){if(v){memUi=v;put(UK,v)}return get(UK)||memUi||{}},key:K,
 id:p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5),
 by:(t,id)=>o.data[t].find(x=>x.id===id),
 esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
 prog(s,c){const n=o.by('classes',c).units.length,a=o.data.prog[s+'|'+c]||[],h=new Set(o.data.tasks.filter(t=>t.c===c&&o.sub(t.id,s)).map(t=>t.u));return Array.from({length:n},(_,i)=>a[i]||(h.has(i)?1:0))},
 lag:(s,c)=>o.prog(s,c).filter((v,i)=>i<o.by('classes',c).plan&&v!==2).length,
 pct(s,c){const a=o.prog(s,c);return a.length?Math.round(a.filter(v=>v===2).length/a.length*100):0},
 inClass:c=>o.data.students.filter(s=>s.c.includes(c)),
 sub:(t,s)=>o.data.subs[t+'|'+s],
 tasksOf(s){const st=o.by('students',s);return st?o.data.tasks.filter(t=>st.c.includes(t.c)).sort((a,b)=>a.due<b.due?-1:1):[]},
 todo:s=>o.tasksOf(s).filter(t=>{const b=o.sub(t.id,s);return !b||b.st==='returned'}),
 missing:s=>o.tasksOf(s).filter(t=>!o.sub(t.id,s)&&t.due<day()),
 graded:s=>o.tasksOf(s).filter(t=>{const b=o.sub(t.id,s);return b&&b.gat&&b.st!=='submitted'}).reverse(),
 unsigned:s=>o.graded(s).filter(t=>!o.sub(t.id,s).signed),
 // 進度單：把當下的重點拍成一份，發出去後內容就不再變
 snap(s,c,note=''){const st=o.by('students',s),cl=o.by('classes',c),T=o.by('teachers',cl.t)||{},a=o.prog(s,c),k=o.tasksOf(s).filter(t=>t.c===c),g=k.filter(t=>{const b=o.sub(t.id,s);return b&&b.gat&&b.st!=='submitted'}).reverse(),d=k.filter(t=>{const b=o.sub(t.id,s);return !b||b.st==='returned'});
  return {name:st.name,cls:cl.name,t:T.name||'',sub:T.sub||'',at:Date.now(),units:cl.units,plan:cl.plan,a,lag:o.lag(s,c),pct:o.pct(s,c),avg:g.length?Math.round(g.reduce((n,t)=>n+ +o.sub(t.id,s).score,0)/g.length):null,late:d.filter(t=>!o.sub(t.id,s)&&t.due<day()).length,
   g:g.slice(0,3).map(t=>{const b=o.sub(t.id,s);return {t:t.title,s:+b.score,n:b.note||'',r:b.st==='returned'}}),d:d.slice(0,4).map(t=>({t:t.title,due:t.due,k:o.sub(t.id,s)?'要訂正':t.due<day()?'缺交':''})),more:Math.max(0,d.length-4),note}},
 send(s,c,note){const x={id:o.id('r'),s,c,at:Date.now(),d:o.snap(s,c,note),signed:0,reply:''};o.data.reports=o.data.reports.filter(y=>!(y.s===s&&y.c===c&&!y.signed));o.data.reports.push(x);return x},
 reps:s=>o.data.reports.filter(x=>x.s===s).sort((a,b)=>b.at-a.at),
 lastRep:(s,c)=>o.reps(s).find(x=>x.c===c),
 pending(t){const r=[];for(const k in o.data.subs){const b=o.data.subs[k],[a,s]=k.split('|'),q=o.by('tasks',a);if(q&&b.st==='submitted'&&(!t||o.by('classes',q.c).t===t))r.push({k,a,s,q,b})}return r.sort((x,y)=>x.b.at-y.b.at)},
 kids:p=>o.data.students.filter(s=>s.p===p),
 behind:()=>o.data.students.filter(s=>s.c.some(c=>o.lag(s.id,c)>=2)),
};return o})();
