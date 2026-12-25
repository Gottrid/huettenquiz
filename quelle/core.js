{
const $=s=>document.querySelector(s),app=$('#app'),ov=$('#ov'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const COL=['#e6332a','#0b6fb8','#1b7d3f','#f2a900','#7b2fa8','#e0559a','#00959b','#7a4a21','#2b2b33','#ff7a1a','#7fae1c','#5a7bd8'];
const LV={k:'Kind',j:'Jugend',e:'Erwachsen'},SH=['Welt','Tiere','Film','Sport','Wissen','Festtage','Football','Fußball','Autos','Früher','Märchen','Mensch'],MG={blz:['Blitz-Musik','Das Lied läuft nur 3 Sekunden. Hör genau hin!'],mus:['Musikraten','Ein Lied wird angespielt. Wer erkennt es zuerst?'],all:['Alle gegen alle','Eine Frage für alle. Je schneller, desto mehr Punkte!'],pic:['Foto-Rätsel','Das Foto wird langsam sichtbar. Wer erkennt es zuerst?'],who:['Wer ist es?','Stimmt ab, zu wem es am besten passt. Mit der Mehrheit gewinnst du!'],tap:['Schlittenrennen','Tippe 10 Sekunden lang so schnell du kannst!'],mem:['Was fehlt?','Merk dir alle Bilder. Gleich verschwindet eins!'],col:['Farbenfalle','Welche Farbe hat die Schrift? Lies nicht das Wort!'],cnt:['Zähl mal!','Wie viele sind es? Schau genau hin!'],emo:['Emoji-Rätsel','Welcher Film, welches Märchen oder welcher Begriff steckt dahinter?'],tf:['Wahr oder falsch?','Stimmt die Behauptung oder ist sie Quatsch?'],srt:['Richtig sortieren','Tippe die vier Begriffe in der richtigen Reihenfolge an.'],est:['Schätzfrage','Wer am nächsten dran ist, bekommt die meisten Punkte.']},WT={blz:2,mus:4,all:4,pic:3,emo:2},NEED={who:3},STEP={150:3,210:3,240:3,300:4},ABC='ABCDEFGHJKLMNPRSTUVWXYZ23456789';
CATS.forEach((c,i)=>['k','e'].forEach(l=>c[l]=c[l].split('\n').map((t,j)=>({id:i+l+j,p:t.split('|')}))));
const BROKERS=window.TESTBROKER||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://public:public@public.cloud.shiftr.io:443'];
const PRE='hq'+(new URLSearchParams(location.search).get('p')||'')+'_',ls=(k,v)=>{try{if(v===undefined)return localStorage[PRE+k];localStorage[PRE+k]=v}catch(e){}};
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>ABC[b%ABC.length]).join('');
let me=ls('me')||rid(12);ls('me',me);
const R=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
let S=null,host=false,code='',key=null,topic='',cl=[],seen={},done=new Set(),lastLive=0,mute=false,sig='',lastPh='',shown={},draft='',mine={},joined=false,tv=false,calm=ls('calm')==='1',err='',spinT,patience=7000+R(4000);
/* ---------- Verbindung: verschlüsselt über zwei öffentliche Vermittler ---------- */
const enc=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),u=new Uint8Array(12+d.length);u.set(iv);u.set(d,12);return u};
const dec=async u=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))));
async function connect(c){code=c;location.hash=c;const T=new TextEncoder(),base=await crypto.subtle.importKey('raw',T.encode(c),'PBKDF2',false,['deriveBits']);
 const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:T.encode('huettenquiz-v6'),iterations:150000},base,384));
 key=await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);topic='huettenquiz/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('');
 cl.forEach(x=>x.end(true));cl=BROKERS.map(u=>{const m=mqtt.connect(u,{clientId:'hq'+rid(16),reconnectPeriod:2000,connectTimeout:8000,keepalive:20});
  m.on('connect',()=>{m.subscribe([topic+'/s',topic+'/i'],{qos:0});if(joined)hello();net()});m.on('close',net);m.on('error',()=>{});
  m.on('message',async(t,p)=>{if(!p.length)return;let o;try{o=await dec(new Uint8Array(p))}catch(e){return}t.endsWith('/s')?onState(o):host&&onIn(o)});return m});}
const net=()=>document.body.classList.toggle('off',cl.length>0&&!cl.some(c=>c.connected));
const pub=async()=>{S.rev++;const u=await enc(S);cl.forEach(c=>c.connected&&c.publish(topic+'/s',u,{retain:true,qos:0}))};
const send=async(t,x={})=>{const m={id:rid(10),me,t,qn:S?.qn,...x};if(host)return onIn(m);const u=await enc(m);cl.forEach(c=>c.connected&&c.publish(topic+'/i',u,{qos:0}))};
const hello=()=>{const n=ls('name'),l=ls('lvl')||'e';if(tv)send('tv');else send('join',{n,l,c:+(ls('col')??-1),...(!S||S.ph=='lobby'?{us:old('used',[]),ub:old('ub',{}),hi:old('hist',[])}:{})})};
function onState(o){if(!o||!o.P||!V[o.ph])return;
 if(S&&!(o.ep>S.ep||(o.ep==S.ep&&(o.host>S.host||(o.host==S.host&&o.rev>S.rev)))))return;
 if(host&&o.host==me)return;
 const first=!S;host=false;S=o;lastLive=Date.now();
 if(o.host==me){host=true;Object.keys(seen).length||o.P.forEach(p=>seen[p.id]=Date.now())}
 if(first&&!tv&&!joined&&o.P.some(p=>p.id==me)){joined=true;hello()}if(first&&tv)hello()
 paint()}
/* ---------- Spielleitung: läuft auf genau einem Gerät ---------- */
const on=p=>p.id==me||Date.now()-(seen[p.id]||0)<14000;
const cur=()=>S.P[S.t],find=i=>S.P.find(p=>p.id==i);
const alt=(a,u,id)=>a.slice().sort((x,y)=>u.indexOf(id(x))-u.indexOf(id(y)))[0];
// Erst alle neuen Fragen, dann die andere Stufe, zuletzt die am längsten nicht gestellte
const pick=(ci,l)=>{const lv=l=='j'?(R(2)?'k':'e'):l,C=CATS[ci],neu=x=>C[x].filter(q=>!S.used.includes(q.id));let a=neu(lv);if(!a.length)a=neu(lv=='k'?'e':'k');const q=a.length?a[R(a.length)]:alt(C[lv],S.used,x=>x.id);S.used=S.used.filter(u=>u!=q.id);S.used.push(q.id);S.qn++;S.a={};S.left=S.sec;S.mg='';S.q={ci,t:q.p[0],r:q.p[1],o:shuf(q.p.slice(1)),out:[]}};
const rc=()=>{const a=S.cs.filter(i=>!CATS[i].m),b=a.length?a:CATS.map((_,i)=>i).filter(i=>!CATS[i].m);return b[R(b.length)]},one=(k,A,f)=>{const u=S.ub[k]=S.ub[k]||[],al=A.map((_,i)=>i).filter(i=>!f||f(A[i])),a=al.filter(i=>!u.includes(i)),i=a.length?a[R(a.length)]:alt(al,u,x=>x);S.ub[k]=u.filter(x=>x!=i);S.ub[k].push(i);return i};
const PICS=PIC.flatMap((g,gi)=>g.l.map(x=>[gi,...x]));
const photo=async()=>{for(let k=0;k<3;k++){const[g,a,w]=PICS[one('pic',PICS)],n=S.qn;try{const j=await(await fetch('https://de.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(w.replace(/ /g,'_')))).json(),t=j.thumbnail?.source;if(!t)continue;if(S.qn!=n||S.ph!='intro')return;const big=(j.originalimage?.width||0)>980?t.replace(/\/\d+px-/,'/960px-'):j.originalimage?.source||t;S.q={t:PIC[g].q,r:a,o:shuf([a,...shuf(PIC[g].l.map(x=>x[0]).filter(x=>x!=a)).slice(0,3)]),out:[],img:big,im2:t,w:j.content_urls?.mobile?.page||'https://de.wikipedia.org/wiki/'+encodeURIComponent(w),z:PIC[g].nah?0:R(2),n8:PIC[g].nah||0,x:30+R(40),y:30+R(40)};pub();paint();return}catch(e){}}};
const jsonp=u=>new Promise((ok,no)=>{const c='hqcb'+rid(8),s=document.createElement('script'),t=setTimeout(no,7000);window[c]=d=>{clearTimeout(t);s.remove();ok(d)};s.onerror=no;s.src=u+c;document.head.append(s)});
const art=s=>s.split(' – ')[0];
const music=async(gr,ci)=>{for(let k=0;k<4;k++){const i=one('mus',SONG,gr?x=>x[0]==gr:0),[g,d,,id]=SONG[i],n=S.qn;try{const j=await jsonp('https://api.deezer.com/track/'+id+'?output=jsonp&callback=');if(!j.preview)continue;if(S.qn!=n||S.ph!=(gr?'show':'intro'))return;const w=R(3)==0,al=SONG.filter(x=>x[0]==g),pool=w?[...new Set(al.map(x=>art(x[1])))].filter(x=>x!=art(d)):al.filter(x=>x[1]!=d).map(x=>x[1]),c=w?art(d):d;S.q={ci,g,t:w?'Wer singt das?':'Welches Lied ist das?',full:d,r:c,o:shuf([c,...shuf(pool).slice(0,3)]),out:[],snd:j.preview,w:j.link};pub();paint();return}catch(e){}}};
const alive=i=>i==me||Date.now()-(seen[i]||0)<14000;
let T0=0;const secs=()=>Math.round((Date.now()-T0)/100)/10;
const mkBag=()=>{let b=[];S.ms.forEach(m=>{for(let i=0;i<(WT[m]||1);i++)b.push(m)});let best=b,bs=99;for(let t=0;t<60;t++){const x=shuf(b),n=x.filter((y,i)=>i&&y==x[i-1]).length;if(n<bs){bs=n;best=x}}return best};
const EMS='🐶 🐱 🦊 🐻 🐼 🐸 🦁 🐷 🍎 🍌 🍓 🍕 🍩 ⚽ 🏈 🎸 🎁 🎄 ⭐ 🚗 🚀 ⛄ 🔔 👑 🎩 🧦 🍪 🐧 🦉 🌵 🎈 🔑'.split(' '),CL=[['Rot','#e5203f'],['Blau','#2f7fe6'],['Grün','#2fae57'],['Gelb','#ffc93c']];
const mini=()=>{if(!S.bag.length)S.bag=mkBag();let m=S.bag.pop()||'all';if(NEED[m]>S.P.filter(on).length)m='all';S.mg=m;S.qn++;S.a={};S.q=null;S.g={};
 if(m=='all'){pick(rc(),S.P[R(S.P.length)].l);S.mg='all'}
 if(m=='tf'){const[t,x,n]=TF[one('tf',TF)];S.q={t,r:+x?'Wahr':'Falsch',o:['Wahr','Falsch'],out:[],n}}
 if(m=='emo'){const[t,x,...o]=EMO[one('emo',EMO)];S.q={t:'Was ist gesucht?',e:t,r:x,o:shuf([x,...o]),out:[]}}
 if(m=='srt'){const[t,...o]=SRT[one('srt',SRT)];let z=shuf(o);while(z.join()==o.join())z=shuf(o);S.q={t,r:o.join('|'),o:z,out:[]}}
 if(m=='est')S.e=one('est',EST);
 if(m=='who')S.q={t:'who',i:one('who',WHO),o:S.P.map(p=>p.id),out:[]};
 if(m=='tap')S.q={t:'tap',o:[],out:[]};
 if(m=='mem'){const s=shuf(EMS),x=s[0];S.q={t:'mem',set:shuf(s.slice(0,8)),r:x,o:shuf([x,s[8],s[9],s[10]]),out:[]}}
 if(m=='col'){let a=R(4),b=R(4);while(b==a)b=R(4);S.q={t:'col',w:a,c:b,r:CL[b][0],o:shuf(CL.map(x=>x[0])),out:[]}}
 if(m=='cnt'){const s=shuf(EMS),n=9+R(9),g=shuf([...Array(n).fill(s[0]),...Array(14).fill(s[1]),...Array(8).fill(s[2])]),o=new Set([n]);while(o.size<4){const y=n-3+R(7);if(y>3)o.add(y)}S.q={t:'cnt',e2:s[0],grid:g,r:''+n,o:[...o].sort((x,y)=>x-y).map(String),out:[]}}
 
 ph('intro',5);if(m=='pic')photo();if(m=='mus'||m=='blz')music()};
const LIM={tap:13,mem:30,col:12,cnt:25};
const begin=()=>{S.rr=['all','tf','srt'].includes(S.mg)||!S.q&&S.mg!='est'?S.rt:0;T0=Date.now()+S.rr*1000;if(S.mg=='est')return ph('est',50);if(!S.q){pick(rc(),S.P[R(S.P.length)].l);S.mg='all'}ph('all',(LIM[S.mg]||S.sec)+S.rr)};
const ph=(x,l)=>{S.ph=x;if(l)S.left=S.L0=l;S.rd={}};
const step=()=>STEP[S.goal]||3;
/* Punkte vergeben, erreichte Orte merken */
const give=(i,n)=>{const p=find(i);if(!p||!n)return;p.pos+=n;S.g[i]=(S.g[i]||0)+n};
const settle=()=>{if(!S.b0)S.b0={};S.fi=[];S.P.forEach(p=>{const a=S.a[p.id];if(!on(p)&&!a)return;if(['who','tap'].includes(S.mg)||S.ph=='est')return;const ok=a&&S.q&&a.v==S.q.r;if(ok){p.st=(p.st||0)+1;p.bs=Math.max(p.bs||0,p.st);if(S.q.snd)p.mu=(p.mu||0)+1;if(p.st>=3){give(p.id,1);S.fi.push(p.id)}}else p.st=0});
 const w=S.P.filter(p=>p.pos>=S.goal).sort((a,b)=>b.pos-a.pos)[0];if(w)S.w=w.id};
const result=n=>{settle();ph(n,S.rs||5)};
const fresh=()=>{S.g={}};
const order=()=>Object.entries(S.a).sort((x,y)=>x[1].k-y[1].k);
const nextTurn=()=>{for(let i=0;i<S.P.length;i++){S.t=(S.t+1)%S.P.length;if(on(cur()))break}S.qn++;S.mg='';S.q=null;S.a={};const p=cur();p.cu=(p.cu||[]).filter(c=>S.cs.includes(c));if(p.cu.length>=S.cs.length)p.cu=[];ph('turn',60)};
const free=p=>S.cs.filter(c=>!(p.cu||[]).includes(c));
const choose=c=>{const p=cur();p.cu.push(c);S.cat=c;if(CATS[c].m){S.qn++;S.a={};S.mg='';S.q=null;S.hd=0;ph('show',5);music(CATS[c].m,c);return}pick(c,p.l);S.hd=hart(S.q.t)?1:0;ph('show',4)};
const ask=()=>{if(!S.q){pick(rc(),cur().l);S.cat=S.q.ci;S.hd=hart(S.q.t)?1:0}S.rr=S.q.snd?0:S.rt;T0=Date.now()+S.rr*1000;ph('ask',S.sec+S.rr)};
const reading=()=>!!S.rr&&(S.ph=='ask'||S.ph=='all')&&S.left>S.L0-S.rr;
const endAsk=()=>{const p=cur(),x=S.a[p.id],ok=!!x&&x.v==S.q.r;p.all++;fresh();if(ok){p.ok++;give(p.id,S.hd?4:3)}const o=order().filter(([i,v])=>i!=p.id&&v.v==S.q.r&&find(i));o.forEach(([i],k)=>{give(i,k?1:2);if(!k)find(i).fs=(find(i).fs||0)+1});S.msg=ok?['{0} liegt richtig!',p.n]:[x?'{0} liegt daneben!':'{0} war zu langsam!',p.n];result('res')};
const rank3=(l,m)=>l.forEach(([i],k)=>{give(i,Math.max(1,4-k));if(!k&&m)find(i).fs=(find(i).fs||0)+1});
const endAll=()=>{fresh();const nn=i=>find(i)?.n||'';
 if(S.mg=='who'){const c={};order().forEach(([i,v])=>find(v.v)&&(c[v.v]=(c[v.v]||0)+1));const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(i=>c[i]==m);S.q.c=c;S.q.top=top;order().forEach(([i,v])=>top.includes(v.v)&&give(i,2));S.msg=top.length?['Die Mehrheit sagt: {0}!',top.map(nn).join(' & ')]:['Keiner hat abgestimmt!']}
 else if(S.mg=='tap'){const tp=1,l=Object.entries(S.a).filter(([i,v])=>find(i)&&(tp?v.v>0:v.v<9000)).sort((x,y)=>tp?y[1].v-x[1].v:x[1].v-y[1].v);rank3(l,1);S.msg=l.length?['{0} gewinnt das Schlittenrennen!',nn(l[0][0])]:['Keiner hat getippt!']}
 else{const l=order().filter(([i,v])=>v.v==S.q.r&&find(i));rank3(l,1);S.msg=l.length?['{0} war am schnellsten!',nn(l[0][0])]:['Keiner wusste es!']}
 result('ares')};
const endEst=()=>{fresh();const z=+EST[S.e][1],l=order().filter(([i])=>find(i)).map(([i,v])=>[i,Math.abs(v.v-z)]).sort((x,y)=>x[1]-y[1]);const u=[...new Set(l.map(x=>x[1]))];l.forEach(([i,d])=>{const k=u.indexOf(d);if(k<4)give(i,4-k)});S.msg=l.length?['Am nächsten dran: {0}!',l.filter(x=>x[1]==u[0]).map(x=>find(x[0]).n).join(' & ')]:['Keiner hat geschätzt!'];result('eres')};
const win=t=>{S.tm=t;S.wt=0;S.L0=S.left=0;S.ph='win';S.hist=[...(S.hist||[]),{i:Date.now(),r:[find(S.w),...[...S.P].sort((a,b)=>b.pos-a.pos||b.ok-a.ok).filter(p=>p.id!=S.w)].map(p=>[p.n,p.pos])}].slice(-60)};
const next=()=>{if(S.w)return win(0);if(S.dur&&S.el>=S.dur*60){S.w=[...S.P].sort((a,b)=>b.pos-a.pos||b.ok-a.ok)[0].id;return win(1)}if(S.ph=='res')return mini();const b=S.b0||{};S.ar=S.P.filter(p=>ortOf(p.pos)>ortOf(b[p.id]??0)).map(p=>[p.id,ortOf(p.pos)]);S.b0=Object.fromEntries(S.P.map(p=>[p.id,p.pos]));ph('map',5)};
const allIn=()=>S.P.filter(on).every(p=>S.a[p.id]);
const start=()=>{S.cs=CATS.map((_,i)=>i);S.P=S.P.filter(on);S.P.forEach(p=>Object.assign(p,{pos:0,cu:[],fs:0,ok:0,all:0,st:0,bs:0,mu:0}));S.b0={};S.P=shuf(S.P);S.el=0;S.pz=0;S.t=-1;S.bag=[];S.qn++;S.w='';nextTurn()};
function onIn(m){if(!m||!m.id||done.has(m.id))return;done.add(m.id);seen[m.me]=Date.now();const p=find(m.me),my=S.t>=0&&p&&cur()===p;
 if(m.t=='ping')return;
 if(m.t=='join'&&S.ph=='lobby'){(m.us||[]).forEach(u=>S.used.includes(u)||S.used.push(u));Object.entries(m.ub||{}).forEach(([k,l])=>{const u=S.ub[k]=S.ub[k]||[];(l||[]).forEach(x=>u.includes(x)||u.push(x))});(m.hi||[]).forEach(g=>g&&g.i&&!S.hist.some(h=>h.i==g.i)&&S.hist.push(g));S.hist=S.hist.sort((a,b)=>a.i-b.i).slice(-60)}
 if(m.t=='join'){const n=String(m.n||'').trim().slice(0,14)||'Gast',l=LV[m.l]?m.l:'e';if(p){if(p.n==n&&p.l==l)return;p.n=n;p.l=l}else{if(S.P.length>11)return;S.P.push({id:m.me,n,l,c:COL[m.c]&&!S.P.some(q=>q.c==m.c)?m.c:COL.findIndex((_,k)=>!S.P.some(q=>q.c==k)),pos:S.ph=='lobby'||!S.P.length?0:Math.min(...S.P.map(q=>q.pos)),cu:[],fs:0,ok:0,all:0,st:0,bs:0,mu:0})}}
 else if(m.t=='cfg'&&S.ph=='lobby'){if([60,90,120,0].includes(m.dur))S.dur=m.dur;if(STEP[m.goal])S.goal=m.goal;if(+m.sec>9)S.sec=+m.sec;if([0,5,10,15].includes(m.rt))S.rt=m.rt;if([5,8,12].includes(m.rs))S.rs=m.rs;const tg=(l,v,min)=>l.includes(v)?l.length>min?l.filter(x=>x!=v):l:[...l,v];if(CATS[m.cat])S.cs=tg(S.cs,m.cat,2).sort((a,b)=>a-b);if(MG[m.mg])S.ms=tg(S.ms,m.mg,1);S.bag=[]}
 else if(m.t=='col'&&S.ph=='lobby'&&p&&COL[m.c]&&!S.P.some(q=>q.c==m.c)){p.c=m.c}
 else if(m.t=='kick'&&S.ph=='lobby'){S.P=S.P.filter(q=>q.id!=m.who||q.id==S.own)}
 else if(m.t=='tv'){if(S.tv==m.me)return;S.tv=m.me}
 else if(m.t=='pause'&&p&&!['lobby','win'].includes(S.ph))S.pz=S.pz?0:1;
 else if(m.t=='start'&&S.ph=='lobby'&&S.P.length>1)start();
 else if(m.t=='lobby'&&p){if(S.ph=='win'&&(S.wt||0)<35)return;S.P.forEach(q=>q.pos=0);S.t=-1;S.pz=0;ph('lobby')}
 else if(m.qn!=S.qn||!p)return;
 else if(m.t=='cat'&&S.ph=='turn'&&my){const c=m.c<0?free(p)[R(free(p).length)]:m.c;if(!free(p).includes(c))return;choose(c)}
 else if(m.t=='ans'&&!reading()&&(S.ph=='ask'||S.ph=='all')&&!S.a[p.id]&&(S.q.o.includes(m.v)||(S.ph=='all'&&S.mg=='tap'&&Number.isInteger(m.v)&&m.v>=0&&m.v<=9999)||(S.mg=='srt'&&S.ph=='all'&&typeof m.v=='string'&&m.v.length<200))&&!(my&&S.ph=='ask'&&S.q.out.includes(m.v))){S.a[p.id]={v:m.v,k:Object.keys(S.a).length,s:secs()};if(allIn())S.ph=='ask'?endAsk():endAll()}
 else if(m.t=='est'&&S.ph=='est'&&!S.a[p.id]&&Number.isFinite(m.v)){S.a[p.id]={v:m.v,k:Object.keys(S.a).length,s:secs()};if(allIn())endEst()}
 else return;
 pub();paint()}
setInterval(()=>{if(!S)return;
 if(host){if(S.ph=='win')S.wt=(S.wt||0)+1;if(!S.pz&&!['lobby','win'].includes(S.ph)&&(S.el++,--S.left<=0))({turn(){on(cur())?choose(free(cur())[R(free(cur()).length)]):nextTurn()},show(){if(!S.q&&S.L0<8){S.L0=9;S.left=4}else ask()},intro:begin,ask:endAsk,all:endAll,est:endEst,res:next,ares:next,eres:next,map:nextTurn})[S.ph]();
  S.on=S.P.filter(on).map(p=>p.id);S.tvOn=!!S.tv&&alive(S.tv);pub();lastLive=Date.now();paint()}
 else if(joined&&document.visibilityState=='visible'&&cl.some(c=>c.connected)&&Date.now()-lastLive>patience){S.ep++;S.host=me;host=true;S.P.forEach(p=>seen[p.id]=Date.now());pub()}
},1000);
setInterval(()=>{if((joined||tv)&&S&&!host)send('ping')},4000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'){lastLive=Date.now();cl.forEach(c=>c.connected||c.reconnect());wake();if(joined&&key)hello()}});
let wl;const wake=async()=>{try{wl=await navigator.wakeLock.request('screen')}catch(e){}};
/* ---------- Anzeige ---------- */
let ac;const tone=(...f)=>{if(mute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();f.forEach((x,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=x;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}};
const fig=(c,ch)=>`<circle cx="0" cy="4" r="13" fill="#ffe0c7" stroke="#2b0710" stroke-width="1.5"/><path d="M-13 1C-12-18 12-18 13 1Z" fill="${COL[c]}" stroke="#2b0710" stroke-width="1.5"/><rect x="-14.5" y="-2.5" width="29" height="6" rx="3" fill="#fff" stroke="#2b0710" stroke-width="1.2"/><circle cx="0" cy="-16" r="4.5" fill="#fff" stroke="#2b0710" stroke-width="1.2"/><circle cx="-4.5" cy="8" r="1.6"/><circle cx="4.5" cy="8" r="1.6"/><path d="M-3.5 12Q0 15 3.5 12" fill="none" stroke="#2b0710" stroke-width="1.5"/>${ch?`<text y="-3.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" font-family="Fredoka,sans-serif">${ch}</text>`:''}`;
/* ---------- Karte: Reise durch sieben Weihnachtsorte ---------- */
const ORT=[['Weihnachtsdorf','Рождественская деревня'],['Zauberwald','Волшебный лес'],['Eissee','Ледяное озеро'],['Weihnachtsmarkt','Рождественская ярмарка'],['Gipfelpass','Горный перевал'],['Märchenschloss','Сказочный замок'],['Nordlicht-Alm','Луг северного сияния']];
const ortn=i=>ORT[Math.max(0,Math.min(6,i))][+(lang=='ru')],ortOf=v=>Math.min(6,Math.floor(v/((S&&S.goal)||210)*7+1e-6));
const WP=(()=>{const P=[[34,356],[90,346],[150,350],[215,364],[290,356],[350,364],[430,380],[520,374],[592,346],[606,300],[570,258],[500,240],[420,242],[350,258],[285,280],[205,284],[120,272],[58,236],[62,188],[118,162],[192,174],[262,200],[330,208],[396,192],[446,162],[512,156],[566,134],[556,102],[512,88]],o=[];
for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let k=0;k<12;k++){const t=k/12,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);
let s=0;return o.map((q,i)=>{if(i)s+=Math.hypot(q[0]-o[i-1][0],q[1]-o[i-1][1]);return[...q,s]})})();
const at=k=>{const z=WP[WP.length-1][2]*Math.min(1,k/(S?S.goal:210)),i=Math.max(1,WP.findIndex(x=>x[2]>=z-.01)),a=WP[i-1],b=WP[i]||a,u=b[2]>a[2]?(z-a[2])/(b[2]-a[2]):0;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]};
const place=(i,f)=>{const P=S.P,v=f(P[i]),g=P.map((p,j)=>j).filter(j=>f(P[j])==v),k=g.indexOf(i),[x,y]=at(v),r=g.length>1?11*Math.sqrt(k+.4):0,a=k*2.4;return`translate(${x+r*Math.cos(a)}px,${y-9+r*Math.sin(a)*.7}px)`};
const tree=(x,y,s,l)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="7" rx="17" ry="4" fill="#7f9cc8" opacity=".45"/><rect x="-3" y="-4" width="6" height="11" fill="#5d3a22"/><path d="M0-48 12-28H7L17-13H10L22 2H-22L-10-13H-17L-7-28H-12Z" fill="#1c6a49"/><path d="M0-48 12-28H7L17-13H10L22 2H4Z" fill="#114a36"/><path d="M0-48 7-36 2-38-1-33-4-37-8-34ZM-10-13-17-13-12-21-5-18 0-20 4-16-2-14ZM-22 2-15-7-7-4 1-7 6-2-3 1Z" fill="#fff"/>${l?[[-5,-24,'#ffd23f'],[5,-20,'#ff5a5a'],[-9,-8,'#5ad1ff'],[3,-7,'#ffd23f'],[11,-3,'#ff5a5a'],[-13,-1,'#ffd23f']].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="2.4" fill="${c[2]}"/>`).join('')+'<path d="M0-58 3-51 10-50 5-45 6-38 0-42-6-38-5-45-10-50-3-51Z" fill="#ffd23f"/>':''}</g>`;
const house=(x,y,s,c,d,h=26)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="30" ry="5" fill="#7f9cc8" opacity=".45"/><rect x="-22" y="${-h}" width="44" height="${h}" fill="${c}"/><rect x="8" y="${-h}" width="14" height="${h}" fill="${d}"/><rect x="10" y="${-h-26}" width="8" height="18" fill="#8a4a3c"/><rect x="8" y="${-h-28}" width="12" height="4" rx="2" fill="#fff"/><path d="M-28 ${-h+1}L0 ${-h-25} 28 ${-h+1}Z" fill="#7a3426"/><path d="M-30 ${-h+2}L0 ${-h-29} 30 ${-h+2}Q25 ${-h+7} 20 ${-h}T10 ${-h-7}L0 ${-h-17}-10 ${-h-7}Q-14 ${-h+3}-20 ${-h}T-30 ${-h+2}Z" fill="#fff"/><rect x="-16" y="${-h+7}" width="9" height="9" fill="#ffd976" stroke="#fff" stroke-width="1.5"/><rect x="7" y="${-h+7}" width="9" height="9" fill="#ffd976" stroke="#fff" stroke-width="1.5"/><rect x="-5" y="-15" width="10" height="15" rx="1" fill="#5a2416"/><circle cy="-10" r="3" fill="none" stroke="#2f8a50" stroke-width="2"/></g>`;
const stall=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="22" ry="4" fill="#7f9cc8" opacity=".45"/><rect x="-17" y="-22" width="34" height="22" fill="#8a5430"/><rect x="-14" y="-19" width="28" height="10" fill="#ffdf8a"/><path d="M-10-10v-5h4v5M-3-10v-7h5v7M6-10v-5h4v5" fill="${c}"/><path d="M-21-22-15-34H15L21-22Z" fill="#fff"/><path d="M-21-22-15-34h6l-4 12ZM-5-22l1-12h7l2 12ZM13-22 9-34h6l6 12Z" fill="${c}"/><path d="M-16-35Q0-41 16-35L14-32H-14Z" fill="#fff"/></g>`;
const sign=(i,x,y,a)=>{const t=ortn(i),w=t.length*6.1+16;return`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-9" width="${w}" height="18" rx="9" fill="#fffaf0" stroke="${ORTC[i]}" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#4a1a2c" font-family="Fredoka,Nunito,sans-serif">${t}</text></g>`};
const ORTC=['#c4123c','#1b7d3f','#1f7bd0','#d06a00','#5a6a90','#8a4fb0','#0f9a86'];
const pathD=()=>'M'+WP.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
const scenery=()=>`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#0d1440"/><stop offset=".55" stop-color="#3b3a86"/><stop offset="1" stop-color="#e58f9a"/></linearGradient><linearGradient id="au" x2="0" y2="1"><stop stop-color="#5dffc4" stop-opacity="0"/><stop offset=".6" stop-color="#5dffc4" stop-opacity=".55"/><stop offset="1" stop-color="#7a7bff" stop-opacity="0"/></linearGradient><linearGradient id="sn" x2="0" y2="1"><stop stop-color="#dfe9ff"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="ic" x2="1" y2="1"><stop stop-color="#bfeaff"/><stop offset="1" stop-color="#7cc3ec"/></linearGradient></defs>
<rect width="640" height="150" fill="url(#sk)"/>${Array.from({length:46},(_,i)=>`<circle cx="${(i*97)%640}" cy="${(i*41)%78}" r="${i%5?.8:1.5}" fill="#fff" opacity="${.5+i%4/8}"/>`).join('')}
<path d="M0 70Q70 20 170 48T330 26 470 50 640 18V60Q560 86 470 82T320 66 170 86 0 100Z" fill="url(#au)"/><circle cx="560" cy="34" r="15" fill="#fff6d8"/><circle cx="553" cy="30" r="13" fill="#1f2460" opacity=".9"/>
<path d="M0 118 50 66 84 96 132 44 196 104 236 78 290 116 372 58 420 98 472 40 540 100 584 70 640 112V170H0Z" fill="#6d78b8"/><path d="M132 44 156 66 143 64 134 73 124 64 112 66ZM472 40 497 62 484 60 474 70 463 60 450 64ZM372 58 390 73 379 72 371 79 364 71 354 72ZM50 66 65 80 55 79 48 86 42 78 36 80ZM584 70 600 82 589 82 582 88 575 80Z" fill="#fff"/>
<path d="M0 130Q100 104 220 122T420 112 640 126V400H0Z" fill="#c9d8f6"/><path d="M0 168Q160 140 330 162T640 152V400H0Z" fill="#dbe6fb"/><path d="M0 250Q170 226 340 244T640 232V400H0Z" fill="#e9f0ff"/><path d="M0 330Q180 306 340 324T640 314V400H0Z" fill="#fff"/>
<g><path d="M455 40 610 118" stroke="#2b2450" stroke-width="1.6"/><g transform="translate(528 77)"><path d="M0 0v9" stroke="#2b2450" stroke-width="2"/><rect x="-10" y="9" width="20" height="15" rx="4" fill="#e5203f"/><rect x="-7" y="12" width="14" height="6" fill="#ffe9a8"/></g><path d="M470 168 508 116 528 134 552 104 590 150 580 172Z" transform="translate(8 -2)" fill="#7f86ad"/><path d="M552 104 570 126 560 124 552 131 544 122ZM508 116 520 128 512 127 506 132 500 127Z" transform="translate(8 -2)" fill="#fff"/></g>
${[[20,146,.55],[44,136,.42],[196,142,.5],[226,150,.62],[256,142,.45],[288,152,.55],[398,132,.42],[600,176,.7],[624,190,.6],[580,190,.5],[616,150,.5]].map(t=>tree(...t)).join('')}
<g transform="translate(338 188) scale(.86)"><ellipse cy="0" rx="58" ry="8" fill="#7f9cc8" opacity=".5"/><rect x="-40" y="-34" width="80" height="34" fill="#e9d9ea"/><rect x="-12" y="-48" width="24" height="48" fill="#f7ecf6"/>${[[-46,-44,16],[30,-44,16],[-24,-60,13],[11,-64,13]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${-y}" fill="#f7ecf6"/><rect x="${x+w*.62}" y="${y}" width="${w*.38}" height="${-y}" fill="#cdb7d6"/><path d="M${x-3} ${y}L${x+w/2} ${y-26} ${x+w+3} ${y}Z" fill="#7b4fb0"/><path d="M${x+w/2-5} ${y-13}L${x+w/2} ${y-28} ${x+w/2+5} ${y-13}Q${x+w/2} ${y-9} ${x+w/2-5} ${y-13}Z" fill="#fff"/><rect x="${x+w/2-2}" y="${y+7}" width="4" height="8" rx="2" fill="#ffd976"/><path d="M${x+w/2} ${y-28}v-9l9 3-9 3" fill="#e5203f" stroke="#e5203f"/>`).join('')}<path d="M-8 0v-15a8 8 0 0 1 16 0V0Z" fill="#6b2b3e"/><circle cx="0" cy="-34" r="5" fill="#ffd976"/><path d="M-40-34h10v-4h8v4h34v-4h8v4h20v3H-40Z" fill="#fff"/></g>
<g transform="translate(130 248)"><ellipse cy="4" rx="54" ry="8" fill="#7f9cc8" opacity=".5"/><path d="M-52 4-22-40-10-28 8-66 28-30 38-38 54 4Z" fill="#6d76a8"/><path d="M8-66 28-30 38-38 54 4H14Z" fill="#565d8c"/><path d="M8-66-3-43 4-46 9-38 15-45 21-42ZM-22-40-32-24-25-27-20-20-14-25-10-28ZM38-38 31-30 37-31 41-26 45-24Z" fill="#fff"/></g>${tree(66,252,.5)}${tree(190,256,.55)}${tree(208,250,.42)}${tree(232,188,.5)}${tree(430,206,.55)}${tree(452,212,.45)}
<g transform="translate(330 250)"><ellipse rx="0" ry="17" cy="-8" fill="#a9c4ea"/></g>
${stall(268,258,.95,'#e5203f')}${stall(312,244,.95,'#1b7d3f')}${stall(396,228,.95,'#1f7bd0')}${stall(440,226,.95,'#d06a00')}${tree(354,240,.68,1)}
<g transform="translate(312 60)"><ellipse cx="150" cy="250" rx="104" ry="34" fill="#fff"/><ellipse cx="150" cy="250" rx="94" ry="28" fill="url(#ic)"/><path d="M100 248q20-7 40 0M140 256q24-9 50-2M166 246q14-4 26 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".9"/>${[[122,246,'#e5203f'],[158,251,'#1b7d3f'],[186,246,'#7b2fa8']].map(([x,y,c],i)=>`<g transform="translate(${x} ${y})"><path d="M-3 0-2-7M3 0 2-7" stroke="#2b2450" stroke-width="1.8"/><path d="M-4-6 0-17 4-6Z" fill="${c}"/><path d="M-7-12 7-14" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/><circle cy="-19" r="3.4" fill="#ffd9b8"/><path d="M-3.6-20Q0-27 3.6-20Z" fill="${c}"/></g>`).join('')}
</g><g transform="translate(322 330)"><circle r="8" cy="-6" fill="#fff" stroke="#b9cbea"/><circle r="6" cy="-18" fill="#fff" stroke="#b9cbea"/><circle r="4.6" cy="-27" fill="#fff" stroke="#b9cbea"/><path d="M-6-30H6M-3.6-31V-38H3.6V-31Z" fill="#2b2033" stroke="#2b2033"/><path d="M0-27 6-26 0-25Z" fill="#ff7a1a"/><path d="M-5-22Q0-19 5-22" stroke="#e5203f" stroke-width="2.4" fill="none"/></g>
${[[352,318,.6],[334,296,.5],[620,262,.6],[628,232,.5]].map(t=>tree(...t)).join('')}
${house(56,332,.66,'#c8503c','#a53a2b')}${house(104,327,.64,'#e0a13c','#bd7f22')}${house(196,338,.64,'#4d8a6a','#37694f')}${house(238,335,.66,'#c9728c','#a7546e')}<g transform="translate(150 330) scale(.6)"><ellipse cy="1" rx="32" ry="5" fill="#7f9cc8" opacity=".45"/><rect x="-24" y="-26" width="34" height="26" fill="#f4e7d6"/><path d="M-30-25-8-44 14-25Z" fill="#fff"/><rect x="8" y="-46" width="16" height="46" fill="#fbf1e2"/><path d="M5-45 16-78 27-45Z" fill="#8a3a3a"/><path d="M10-60 16-80 22-60 16-55Z" fill="#fff"/><path d="M16-80v-10M12-86h8" stroke="#ffd23f" stroke-width="2"/><circle cx="16" cy="-36" r="4.5" fill="#ffd976" stroke="#8a3a3a"/><path d="M-12 0v-10a5 5 0 0 1 10 0V0Z" fill="#6b2b1c"/></g>
${[[60,394,.5],[280,334,.5],[300,328,.42],[290,396,.62],[318,398,.5],[566,398,.7],[596,392,.8],[622,384,.7],[540,400,.5],[624,340,.6]].map(t=>tree(...t)).join('')}<g transform="translate(34 300)"><path d="M-11-10h17l5-9" stroke="#8a5a34" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-10-8V2M-4-8V2M3-8V2M8-9V2" stroke="#8a5a34" stroke-width="2.4"/><path d="M11-22 7-31M11-22l7-8M9-27l-6-1M15-26l6 0" stroke="#5d3a22" stroke-width="1.8"/><circle cx="16" cy="-18" r="2.2" fill="#e5203f"/></g>
<path d="${pathD()}" fill="none" stroke="#8ea8d8" stroke-width="27" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 3)"/><path d="${pathD()}" fill="none" stroke="#f7faff" stroke-width="23" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(470 76) scale(.8)"><ellipse cx="4" cy="26" rx="60" ry="8" fill="#7f9cc8" opacity=".5"/><rect x="-36" y="-18" width="76" height="42" fill="#a35a2a"/><path d="M-36-8H40M-36 3H40M-36 14H40" stroke="#7d401a" stroke-width="2"/><rect x="22" y="-54" width="11" height="24" fill="#8d3b2f"/><path d="M27-58q-7-9 0-15t0-14" stroke="#fff" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><path d="M2-60 60-14Q54-7 46-13T30-17L2-38-26-17Q-36-6-42-13T-56-14Z" fill="#fff"/><rect x="-26" y="-7" width="18" height="16" fill="#ffd23f" stroke="#5a2d10" stroke-width="2"/><rect x="10" y="-8" width="18" height="32" rx="2" fill="#b80f36"/><circle cy="4" cx="19" r="5" fill="none" stroke="#2f8a50" stroke-width="3"/>${[-44,-30,-16,-2,12,26,40].map((x,i)=>`<circle cx="${x+4}" cy="${-14-Math.max(0,24-Math.abs(x)*.75)*.6}" r="2.6" fill="${['#ff5a5a','#ffd23f','#5ad1ff','#6fe08a'][i%4]}"/>`).join('')}</g>${tree(424,100,.55,1)}`;
const board=()=>`<svg class="board" viewBox="0 0 640 400" role="img" aria-label="Karte">${board.c=board.c&&board.l==lang?board.c:(board.l=lang,scenery())}
${Array.from({length:Math.round(S.goal/step())+1},(_,m)=>{const k=Math.min(S.goal,m*step()),[x,y]=at(k),e=k==S.goal,b=!(m%10);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${e?14:b?10:5.6}" fill="${e?'#ffd23f':ORTC[ortOf(k)]}" stroke="#fff" stroke-width="1.6"/>`+(e||!b||!m?'':`<text x="${x.toFixed(1)}" y="${(y+3.4).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">${k}</text>`)}).join('')}
${sign(0,130,378)}${sign(1,384,350)}${sign(2,462,334)}${sign(3,330,280)}${sign(4,134,262)}${sign(5,338,186)}${sign(6,508,178)}
${S.P.map((p,i)=>`<g class="tok" data-t="${i}" style="transform:${place(i,q=>calm?q.pos:shown[q.id]??q.pos)}">${p.id==me?'<circle r="23" cy="-2" fill="#ffd23f" stroke="#2b0710" stroke-width="1.5"/>':''}${fig(p.c,'')}<g transform="translate(0 -29)" ${p.id!=me&&S.P.some(q=>q!=p&&Math.abs(q.pos-p.pos)<4)?'opacity="0"':''}><rect x="${-(Math.min(9,p.n.length)*3.4+6)}" y="-8" width="${Math.min(9,p.n.length)*6.8+12}" height="13" rx="6.5" fill="${p.id==me?'#ffd23f':'#fff'}"/><text y="2" text-anchor="middle" font-size="10" font-weight="700" fill="#2b0f2e" font-family="Fredoka,Nunito,sans-serif">${esc([...p.n].slice(0,9).join(''))}</text></g></g>`).join('')}</svg>`;
const boardArt=()=>{const s=S;S={goal:210,P:[]};const h=board();S=s;return h};
const face=p=>`<svg viewBox="-17 -22 34 41" aria-hidden="true">${fig(p.c,'')}</svg>`;
/*VIEW*//* 3D nur laden, wenn Animationen erwünscht sind */
const load3=()=>{if(window.G3||load3.d)return;load3.d=1;const s=document.createElement('script');s.type='module';s.src='scene.js?v='+BUILD;document.head.append(s)};
const keep=()=>{const n=$('#nm').value.trim();ls('lvl',$('#lv').value);if(n)ls('name',n);return n};
const busy=t=>{document.body.classList.remove('quiz');app.innerHTML=`<h1>Hüttenquiz</h1><h2>${t}</h2>`};
const fail=t=>{err=t;joined=tv=false;door();err=''};
const enter=async asTv=>{unlock();if(asTv&&ls('calm')===undefined){calm=true;document.body.classList.add('calm')}const c=$('#cd').value.trim().toUpperCase();if(!asTv&&!keep())return fail(L('Bitte gib deinen Namen ein.'));if(c.length!=6)return fail(L('Bitte gib den 6-stelligen Code ein.'));
 wake();if(c==code&&S){tv=asTv;joined=!asTv;hello();sig='';return paint()}
 S=null;host=false;tv=asTv;joined=!asTv;busy(L('Verbinde …'));try{await connect(c)}catch(e){return fail(L('Dieser Browser kann leider nicht mitspielen. Nimm ein anderes Gerät.'))}
 let n=0;const w=setInterval(()=>{if(S||code!=c)return clearInterval(w);n++;const up=cl.filter(x=>x.connected).length;
  if(n==8)busy(L(up?'Verbunden. Suche das Spiel …':'Verbindung wird aufgebaut …'));
  if((up&&n>=22)||n>=35){clearInterval(w);cl.forEach(x=>x.end(true));cl=[];fail(L(up?'Kein Spiel mit diesem Code. Ladet die Seite auf beiden Geräten neu und legt ein neues Spiel an.':'Keine Verbindung zum Spielserver. Prüfe das WLAN auf diesem Gerät.'))}},1000)};
const old=(k,d)=>{try{return JSON.parse(ls(k))||d}catch(e){return d}};
// Wer das Spiel erstellt hat, übernimmt in der Lobby die Leitung (falls ein Handy mit alter Version sie hat)
const chef=()=>{if(host||!S||S.own!=me||S.ph!='lobby'||!joined)return;S.ep++;S.host=me;host=true;S.P.forEach(p=>seen[p.id]=Date.now());pub()};
const A={enter(){enter(false)},watch(){enter(true)},
async create(){unlock();if(!keep())return fail(L('Bitte gib deinen Namen ein.'));wake();busy(L('Spiel wird angelegt …'));tone(523);await connect(rid(6));joined=true;host=true;S={ep:1,rev:0,host:me,own:me,ph:'lobby',P:[],goal:210,sec:30,rt:10,rr:0,rs:5,dur:90,el:0,pz:0,tv:'',spk:'',rd:{},cs:CATS.map((_,i)=>i),ms:Object.keys(MG).filter(k=>k!='who'&&(!new URLSearchParams(location.search).get('nur')||k==new URLSearchParams(location.search).get('nur'))),bag:[],ub:old('ub',{}),ai:0,t:-1,qn:0,left:0,used:old('used',[]),hist:old('hist',[]),es:[],a:{},ev:0,cnt:0,on:[]};hello()},
dur(i){send('cfg',{dur:i})},goal(i){chef();send('cfg',{goal:i})},rt(i){send('cfg',{rt:i})},sec(i){send('cfg',{sec:i})},cat(i){send('cfg',{cat:i})},pickc(i,b){b.classList.add('sel');send('cat',{c:i})},mg(i,b){send('cfg',{mg:b.dataset.w})},srt(i){const o=S.q.o[i];if(so.qn!=S.qn)so={qn:S.qn,l:[]};if(so.l.includes(o))so.l=so.l.filter(x=>x!=o);else so.l.push(o);tone(500+so.l.length*70);if(so.l.length==4){const v=so.l.join('|');mine={qn:S.qn,v,t:S.q.t};send('ans',{v})}sig='';paint()},start(){chef();send('start')},kick(i,b){send('kick',{who:b.dataset.w})},
async share(i,b){try{if(navigator.share)await navigator.share({title:'Hüttenquiz',text:L('Spiel mit!')+' '+code,url:link()});else{await navigator.clipboard.writeText(link());b.textContent=L('Link kopiert')}}catch(e){}},
ans(i){const v=S.q.o[i];mine={qn:S.qn,v,t:S.q.t};tone(660);send('ans',{v});paint()},mehr(){mehr=mehr?0:1;sig='';paint()},hist(){ov.innerHTML=`<div class="over"><div class="stack">${hall(1)||`<p>${L('Noch keine Runde zu Ende gespielt.')}</p>`}<button class="go" data-a="close">${L('Weiterspielen')}</button></div></div>`},
lobby(i,b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent=L('Wirklich beenden? Nochmal tippen');return}ov.innerHTML='';send('lobby')},grp(i){gr=gr==i?-1:i;sig='';paint()},col(i){ls('col',i);tone(660);send('col',{c:i})},rs(i){send('cfg',{rs:i})},
calm(){calm=!calm;ls('calm',calm?1:0);if(!calm)load3();sig='';ov.innerHTML='';document.body.classList.toggle('calm',calm);if(S&&(joined||tv))paint();else door()},
mute(i,b){mute=!mute;au.muted=mute;b.textContent=L(mute?'Ton an':'Ton aus')},
menu(){ov.innerHTML=`<div class="over"><div class="stack" role="dialog" aria-label="Menü">${langs()}<h2>${L('So geht’s')}</h2><p>${L(RULES)}</p>${joined||tv?`${find(me)?`<button class="go" data-a="pause">${L('Pause machen')}</button>`:''}<h2>${L('Code')} ${code}</h2><p>${L('Nachzügler können jederzeit einsteigen.')} ${L('Verbindung')}: ${BROKERS.map((u,i)=>u.replace(/.*@|wss:..|:.*/g,'').split('.').slice(-2)[0]+(cl[i]?.connected?' ok':' –')).join(', ')}</p><button data-a="share">${L('Link verschicken')}</button>`:''}${S?`<button class="dim" data-a="hist">${L('Ewige Rangliste')}</button>`:''}<button class="dim" data-a="calm">${L(calm?'Animationen einschalten':'Animationen ausschalten')}</button><button class="dim" data-a="close">${L('Weiterspielen')}</button>${find(me)?`<button class="dim" data-a="lobby">${L('Spiel für alle beenden')}</button>`:''}</div></div>`},
lang(i,b){lang=b.dataset.w;ls('lang',lang);document.documentElement.lang=lang;sig='';if(ov.innerHTML)A.menu();if(S&&(joined||tv))paint();else{if($('#nm'))keep();const c=$('#cd')?.value;door();if(c)$('#cd').value=c}},
pause(){ov.innerHTML='';send('pause')},
play(){unl=true;if(S.q?.snd){au.src=S.q.snd;au.play().then(()=>{auB=0;sig='';paint()}).catch(()=>{});stopAt(20)}},
tapp(i,b){tp.n++;const c=$('#tn');if(c)c.textContent=tp.n;const s=$('#sl');if(s)s.style.left=Math.min(82,tp.n*1.05)+'%'},close(){ov.innerHTML=''}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');unlock();if(b&&!b.disabled)A[b.dataset.a]?.(+b.dataset.i,b)});
document.addEventListener('input',e=>{if(e.target.id=='ei')draft=e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();const x=$('#ei').value.replace(/[.\s]/g,'').replace(',','.'),v=x===''?NaN:+x;if(!Number.isFinite(v))return;draft='';mine={qn:S.qn,v};send('est',{v});paint()});
document.body.classList.toggle('calm',calm);if(!calm&&!/TV|Tizen|Web0S|AFT|BRAVIA|CrKey/i.test(navigator.userAgent))load3();
door();
// Nach dem Neuladen automatisch zurück ins laufende Spiel
if(location.hash.length==7&&ls('last')==location.hash.slice(1)&&ls('name'))enter(false);
setInterval(()=>{if(joined&&S){ls('last',code);ls('used',JSON.stringify(S.used));ls('ub',JSON.stringify(S.ub));ls('hist',JSON.stringify(S.hist||[]))}},3000);
// Immer die neueste Version laden
if(!window.TESTBROKER)fetch('version.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(v=>{v=v.trim();const u=new URLSearchParams(location.search);if(/^\d+$/.test(v)&&+v>BUILD&&u.get('v')!=v&&!S){u.set('v',v);location.replace(location.pathname+'?'+u+location.hash)}}).catch(()=>{});
}
