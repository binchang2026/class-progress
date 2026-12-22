// 雲端版資料層：登入 → 只訂閱自己看得到的資料 → 改了什麼就只寫什麼
(()=>{
const F=window.FB,h=S.esc,app=F.initializeApp(window.FBCONF),auth=F.getAuth(app),db=F.getFirestore(app);
const NAME={s:'學生',t:'老師',p:'家長',a:'管理者'},PAGE={s:'student',t:'teacher',p:'parent',a:'admin'};
const uniq=L=>[...new Set(L.filter(Boolean))],canon=x=>Array.isArray(x)?'['+x.map(canon).join()+']':x&&typeof x==='object'?'{'+Object.keys(x).sort().map(k=>k+':'+canon(x[k])).join()+'}':JSON.stringify(x);
const clean=x=>JSON.parse(JSON.stringify(x));
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
let remote={},base={},onChange=()=>{},off=[],tm,pics={};
const C=S.cloud={me:{},admin:false,mail:'',role:''};
const empty=()=>({teachers:[],classes:[],parents:[],students:[],tasks:[],subs:{},prog:{},msgs:[],reports:[],emails:{},admins:[]});
S.data=empty();
// 資料庫文件 → 畫面用的資料
function fromDocs(R){const D=empty(),L=c=>Object.entries(R[c]||{});
 for(const c of ['teachers','classes','parents','students','tasks','reports'])D[c]=L(c).map(([id,x])=>{const {v,...o}=clean(x);return {id,...o}});
 D.teachers.sort((a,b)=>a.id<b.id?-1:1);D.classes.sort((a,b)=>a.id<b.id?-1:1);D.parents.sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant'));D.students.sort((a,b)=>a.name.localeCompare(b.name,'zh-Hant'));
 for(const [,x] of L('prog'))D.prog[x.s+'|'+x.c]=[...x.a];
 for(const [id,x] of L('subs')){const {v,a,s,c,pic,...o}=clean(x);if(pic){o.pk=id+'@'+x.at;o.img=pics[o.pk]||BLANK}D.subs[a+'|'+s]=o}
 for(const [,x] of L('threads'))for(const m of x.m)D.msgs.push({s:x.s,t:x.t,...clean(m)});D.msgs.sort((a,b)=>a.at-b.at);
 for(const [id,x] of L('members')){if(x.admin)D.admins.push(id);for(const k of ['t','p','s'])if(x[k])D.emails[x[k]]=id}
 return D}
// 畫面用的資料 → 資料庫文件；v 是「誰看得到」
function toDocs(D){const R={},put=(p,x)=>R[p]=clean(x),by=(k,id)=>D[k].find(x=>x.id===id),ov=p=>base[p]?.v;
 const ts=s=>uniq(s.c.map(c=>by('classes',c)?.t)).sort();
 const v3=(s,c,p)=>{const st=by('students',s),cl=by('classes',c);return st&&cl?[s,st.p,cl.t]:ov(p)};
 const plain=(c,x,v)=>{const {id,...o}=x;put(c+'/'+id,v?{...o,v}:o)};
 D.teachers.forEach(x=>plain('teachers',x));D.classes.forEach(x=>plain('classes',x));D.tasks.forEach(x=>plain('tasks',x));
 D.students.forEach(x=>plain('students',x,C.admin?[x.id,x.p,...ts(x)]:ov('students/'+x.id)));
 D.parents.forEach(x=>plain('parents',x,C.admin?[x.id,...uniq(D.students.filter(s=>s.p===x.id).flatMap(ts)).sort()]:ov('parents/'+x.id)));
 for(const k in D.prog){const [s,c]=k.split('|'),p='prog/'+s+'_'+c,v=v3(s,c,p);if(v)put(p,{s,c,a:D.prog[k],v})}
 if(C.admin)D.students.forEach(s=>s.c.forEach(c=>{const p='prog/'+s.id+'_'+c;if(!R[p])put(p,{s:s.id,c,a:[],v:v3(s.id,c,p)})}));
 for(const k in D.subs){const [a,s]=k.split('|'),p='subs/'+a+'_'+s,t=by('tasks',a),{img,pk,...o}=D.subs[k],v=t&&v3(s,t.c,p);if(!v){if(base[p])R[p]=base[p];continue}put(p,{...o,a,s,c:t.c,v,...(img?{pic:1}:{})})}
 D.reports.forEach(x=>{const v=v3(x.s,x.c)||[];plain('reports',x,ov('reports/'+x.id)||[v[1],v[2]])});
 const T={};D.msgs.forEach(({s,t,...m})=>(T[s+'_'+t]||=[]).push(m));
 for(const k in T){const [s,t]=k.split('_'),st=by('students',s),v=ov('threads/'+k)||(st&&[st.p,t]);if(v)put('threads/'+k,{s,t,v,m:T[k]})}
 if(C.admin){const M={};D.admins.forEach(e=>(M[e]||={}).admin=true);for(const k of ['teachers','parents','students'])D[k].forEach(x=>{const e=D.emails[x.id];if(e)(M[e]||={})[k[0]]=x.id});for(const e in M)put('members/'+e,M[e])}
 return R}
const settle=()=>{base={};for(const c in remote)for(const id in remote[c])base[c+'/'+id]=remote[c][id];S.data=fromDocs(remote)};
const rebuild=()=>{clearTimeout(tm);tm=setTimeout(()=>{settle();onChange()},25)};
S.load=()=>S.data;
S.save=()=>{const D=S.data,next=toDocs(D),ops=[];
 for(const p in next)if(!base[p]||canon(base[p])!==canon(next[p]))ops.push([p,next[p]]);
 for(const p in base)if(!next[p])ops.push([p,null]);
 // 新交的照片另外存一份，列表就不用一直下載
 for(const [p,x] of [...ops])if(p.startsWith('subs/')){const id=p.slice(5);if(!x){if(C.admin)ops.push(['pics/'+id,null]);continue}const b=D.subs[x.a+'|'+x.s];if(x.pic&&x.st==='submitted'&&b.img&&b.img!==BLANK&&!b.pk){b.pk=id+'@'+x.at;pics[b.pk]=b.img;ops.unshift(['pics/'+id,{a:x.a,s:x.s,c:x.c,v:x.v,img:b.img}])}}
 if(C.admin){for(const [p,x] of [...ops])if(p.startsWith('students/')&&!x)uniq(base[p].v.slice(2)).forEach(t=>ops.push(['threads/'+p.slice(9)+'_'+t,null]));D.msgs=[]}
 if(!ops.length)return true;
 // 管理者可以一次寫很多；其他人每筆都要查權限，分小批
 const n=C.admin?400:6,all=[];for(let i=0;i<ops.length;i+=n){const b=F.writeBatch(db);for(const [p,x] of ops.slice(i,i+n)){const r=F.doc(db,...p.split('/'));x?b.set(r,x):b.delete(r)}all.push(b.commit())}
 for(const [p,x] of ops)if(!p.startsWith('pics/')&&!(C.admin&&p.startsWith('threads/')))x?base[p]=x:delete base[p];
 C.last=Promise.all(all).then(()=>'ok',e=>{console.warn('save',e.code);S.toast?.(e.code==='permission-denied'?'這個動作沒有權限，已還原':'沒有存成功，請檢查網路再試一次');rebuild();return e.code});
 return true};
S.pic=k=>{if(pics[k])return;pics[k]=BLANK;F.getDoc(F.doc(db,'pics',k.split('@')[0])).then(x=>{if(!x.exists())return;pics[k]=x.data().img;for(const q in S.data.subs)if(S.data.subs[q].pk===k)S.data.subs[q].img=pics[k];onChange()}).catch(()=>{delete pics[k]})};
S.pool=k=>{const D=S.data,m=C.me;if(C.admin)return {s:D.students,t:D.teachers,p:D.parents}[k];
 return k==='t'?D.teachers.filter(x=>x.id===m.t):k==='p'?D.parents.filter(x=>x.id===m.p):m.s?D.students.filter(x=>x.id===m.s):D.students.filter(x=>x.p===m.p)};
// 登入畫面
const line=/Line\//i.test(navigator.userAgent),inapp=line||/FBAN|FBAV|Instagram/i.test(navigator.userAgent);
const IN='<button data-in>用 Google 登入</button>',OUT='<button data-out>換一個帳號</button>';
function gate(title,body,btns){let g=document.getElementById('gate');if(!g){g=document.createElement('div');g.id='gate';document.body.append(g)}g.hidden=false;g.innerHTML=`<div><h1>${title}</h1><p>${body}</p><div>${btns}</div><a href="index.html">← 首頁</a></div>`;
 g.querySelector('[data-in]')?.addEventListener('click',login);g.querySelector('[data-out]')?.addEventListener('click',C.out);g.querySelector('[data-first]')?.addEventListener('click',claim)}
function ask(msg){if(inapp){const u=new URL(location.href);u.searchParams.set('openExternalBrowser','1');return gate(NAME[C.role]+'登入','Google 不允許在 LINE、FB 裡面登入，請用手機的瀏覽器開這一頁。',line?`<a class="b" href="${h(u.href)}">用瀏覽器開啟</a>`:'')}
 gate(NAME[C.role]+'登入',msg||'請用補習班登記的 Google 帳號。',IN)}
async function login(){const p=new F.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});try{await F.signInWithPopup(auth,p)}catch(e){ask(e.code==='auth/popup-blocked'?'瀏覽器擋住了登入視窗，請允許彈出視窗後再按一次。':/closed|cancelled/.test(e.code)?'登入視窗關掉了，再按一次就好。':'登入沒有成功（'+h(e.code)+'），請再試一次。')}}
// 全新的系統，第一個登入的人設為管理者（資料庫只允許一次）
async function claim(){const b=F.writeBatch(db);b.set(F.doc(db,'members',C.mail),{admin:true});b.set(F.doc(db,'setup','first'),{by:auth.currentUser.uid});try{await b.commit();location.href='admin.html#roster';location.reload()}catch(e){gate('設定沒有成功',h(e.code),OUT)}}
C.out=()=>F.signOut(auth).then(()=>location.reload());
function listen(){const r=C.role,all=['teachers','classes','tasks'],pid=C.me[r]||(r==='s'?C.me.p:'');
 const Q=C.admin?[...all,'students','prog','subs','parents','reports','members'].map(c=>[c,F.collection(db,c)]):[...all.map(c=>[c,F.collection(db,c)]),...['students','prog','subs',...(r==='s'?[]:['parents','reports'])].map(c=>[c,F.query(F.collection(db,c),F.where('v','array-contains',pid))])];
 if(C.me[r]&&(r==='t'||r==='p'))Q.push(['threads',F.query(F.collection(db,'threads'),F.where('v','array-contains',C.me[r]))]);
 let left=new Set(Q.map(q=>q[0]));
 return new Promise((yes,no)=>Q.forEach(([c,q])=>off.push(F.onSnapshot(q,s=>{remote[c]={};s.forEach(x=>remote[c][x.id]=x.data());if(left){left.delete(c);if(!left.size){left=null;yes()}}else rebuild()},e=>{console.warn(c,e.code);no(e)}))))}
C.start=(role,ready,change)=>{C.role=role;gate('讀取中…','','');
 F.onAuthStateChanged(auth,async u=>{off.forEach(f=>f());off=[];remote={};
  if(!u)return ask();
  C.mail=u.email.toLowerCase();
  try{const m=await F.getDoc(F.doc(db,'members',C.mail));C.me=m.exists()?m.data():{};C.admin=!!C.me.admin;
   if(!m.exists()&&!(await F.getDoc(F.doc(db,'setup','first'))).exists())return gate('第一次使用',`${h(C.mail)}<br>這個系統還沒有管理者。`,'<button data-first>設我為管理者</button>'+OUT);
   const can=k=>C.admin||(k==='s'?C.me.s||C.me.p:k!=='a'&&C.me[k]);
   if(!can(role)){const o=['s','t','p'].filter(can);return gate(o.length?`這個帳號不是${NAME[role]}`:'還沒有加入名單',`${h(C.mail)}${o.length?'':'<br>請把這個信箱給補習班，加入名單後再登入。'}`,o.map(k=>`<a class="b" href="${PAGE[k]}.html">到${NAME[k]}頁</a>`).join('')+OUT)}
   await listen();settle();document.getElementById('gate').hidden=true;onChange=change;ready()}
  catch(e){gate('連不上資料庫','請檢查網路，再重新整理。（'+h(e.code||e.message)+'）',OUT)}})};
C.test={fromDocs,toDocs};
})();
