{
const $=s=>document.querySelector(s),app=$('#app'),ov=$('#ov'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const COL=['#e6332a','#0b6fb8','#1b7d3f','#f2a900','#7b2fa8','#e0559a','#00959b','#7a4a21','#2b2b33','#ff7a1a','#7fae1c','#5a7bd8'];
const LV={k:'Kind',j:'Jugend',e:'Erwachsen'},SH=['Welt','Tiere','Film','Sport','Wissen','Festtage','Football','Fußball','Autos','Früher','Märchen','Mensch'],MG={mus:['Musikraten','Ein Lied wird angespielt. Wer erkennt es zuerst?'],all:['Alle gegen alle','Eine Frage für alle. Je schneller, desto mehr Punkte!'],pic:['Foto-Rätsel','Das Foto wird langsam sichtbar. Wer erkennt es zuerst?'],know:['Wie gut kennst du …?','Einer antwortet geheim. Die anderen raten, was er gewählt hat.'],who:['Wer ist es?','Stimmt ab, zu wem es am besten passt. Mit der Mehrheit gewinnst du!'],react:['Schneeballschlacht','Warte, bis es GRÜN wird, dann sofort tippen! Zu früh getippt gibt nichts.'],tap:['Schlittenrennen','Tippe 10 Sekunden lang so schnell du kannst!'],mem:['Was fehlt?','Merk dir alle Bilder. Gleich verschwindet eins!'],col:['Farbenfalle','Welche Farbe hat die Schrift? Lies nicht das Wort!'],cnt:['Zähl mal!','Wie viele sind es? Schau genau hin!'],emo:['Emoji-Rätsel','Welcher Film, welches Märchen oder welcher Begriff steckt dahinter?'],tf:['Wahr oder falsch?','Stimmt die Behauptung oder ist sie Quatsch?'],srt:['Richtig sortieren','Tippe die vier Begriffe in der richtigen Reihenfolge an.'],est:['Schätzfrage','Wer am nächsten dran ist, bekommt die meisten Punkte.']},WT={mus:4,all:4,pic:2},NEED={who:3,know:3},STEP={210:3,240:3,300:4},ABC='ABCDEFGHJKLMNPRSTUVWXYZ23456789';
CATS.forEach((c,i)=>['k','e'].forEach(l=>c[l]=c[l].split('\n').map((t,j)=>({id:i+l+j,p:t.split('|')}))));
const BROKERS=window.TESTBROKER||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://public:public@public.cloud.shiftr.io:443'];
const PRE='hq'+(new URLSearchParams(location.search).get('p')||'')+'_',ls=(k,v)=>{try{if(v===undefined)return localStorage[PRE+k];localStorage[PRE+k]=v}catch(e){}};
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>ABC[b%ABC.length]).join('');
let me=ls('me')||rid(12);ls('me',me);
const R=n=>Math.floor(Math.random()*n),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
let S=null,host=false,code='',key=null,topic='',cl=[],seen={},done=new Set(),lastLive=0,mute=false,sig='',lastPh='',shown={},draft='',mine={},joined=false,tv=false,err='',spinT,patience=7000+R(4000);
/* ---------- Verbindung: verschlüsselt über zwei öffentliche Vermittler ---------- */
const enc=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),u=new Uint8Array(12+d.length);u.set(iv);u.set(d,12);return u};
const dec=async u=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))));
async function connect(c){code=c;location.hash=c;const T=new TextEncoder(),base=await crypto.subtle.importKey('raw',T.encode(c),'PBKDF2',false,['deriveBits']);
 const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:T.encode('huettenquiz-v5'),iterations:150000},base,384));
 key=await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);topic='huettenquiz/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('');
 cl.forEach(x=>x.end(true));cl=BROKERS.map(u=>{const m=mqtt.connect(u,{clientId:'hq'+rid(16),reconnectPeriod:2000,connectTimeout:8000,keepalive:20});
  m.on('connect',()=>{m.subscribe([topic+'/s',topic+'/i'],{qos:0});if(joined)hello();net()});m.on('close',net);m.on('error',()=>{});
  m.on('message',async(t,p)=>{if(!p.length)return;let o;try{o=await dec(new Uint8Array(p))}catch(e){return}t.endsWith('/s')?onState(o):host&&onIn(o)});return m});}
const net=()=>document.body.classList.toggle('off',cl.length>0&&!cl.some(c=>c.connected));
const pub=async()=>{S.rev++;const u=await enc(S);cl.forEach(c=>c.connected&&c.publish(topic+'/s',u,{retain:true,qos:0}))};
const send=async(t,x={})=>{const m={id:rid(10),me,t,qn:S?.qn,...x};if(host)return onIn(m);const u=await enc(m);cl.forEach(c=>c.connected&&c.publish(topic+'/i',u,{qos:0}))};
const hello=()=>{const n=ls('name'),l=ls('lvl')||'e';if(tv)send('tv');else send('join',{n,l})};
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
const pick=(ci,l)=>{const lv=l=='j'?(R(2)?'k':'e'):l,all=CATS[ci][lv];let a=all.filter(q=>!S.used.includes(q.id));if(!a.length){S.used=S.used.filter(u=>!all.some(q=>q.id==u));a=all}const q=a[R(a.length)];S.used.push(q.id);S.qn++;S.a={};S.miss=0;S.left=S.sec;S.mg='';S.q={ci,t:q.p[0],r:q.p[1],o:shuf(q.p.slice(1)),out:[]}};
const rc=()=>S.cs[R(S.cs.length)],one=(k,A)=>{const u=S.ub[k]=S.ub[k]||[];let a=A.map((_,i)=>i).filter(i=>!u.includes(i));if(!a.length){u.length=0;a=A.map((_,i)=>i)}const i=a[R(a.length)];u.push(i);return i};
const PICS=PIC.flatMap((g,gi)=>g.l.map(x=>[gi,...x]));
const photo=async()=>{for(let k=0;k<3;k++){const[g,a,w]=PICS[one('pic',PICS)],n=S.qn;try{const j=await(await fetch('https://de.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(w.replace(/ /g,'_')))).json(),t=j.thumbnail?.source;if(!t)continue;if(S.qn!=n||S.ph!='intro')return;const big=(j.originalimage?.width||0)>980?t.replace(/\/\d+px-/,'/960px-'):j.originalimage?.source||t;S.q={t:PIC[g].q,r:a,o:shuf([a,...shuf(PIC[g].l.map(x=>x[0]).filter(x=>x!=a)).slice(0,3)]),out:[],img:big,im2:t,w:j.content_urls?.mobile?.page||'https://de.wikipedia.org/wiki/'+encodeURIComponent(w),z:R(2),x:20+R(60),y:20+R(60)};pub();paint();return}catch(e){}}};
const jsonp=u=>new Promise((ok,no)=>{const c='hqcb'+rid(8),s=document.createElement('script'),t=setTimeout(no,7000);window[c]=d=>{clearTimeout(t);s.remove();ok(d)};s.onerror=no;s.src=u+c;document.head.append(s)});
const art=s=>s.split(' – ')[0];
const music=async()=>{for(let k=0;k<3;k++){const i=one('mus',SONG),[g,d,,id]=SONG[i],n=S.qn;try{const j=await jsonp('https://api.deezer.com/track/'+id+'?output=jsonp&callback=');if(!j.preview)continue;if(S.qn!=n||S.ph!='intro')return;const w=R(3)==0,al=SONG.filter(x=>x[0]==g),pool=w?[...new Set(al.map(x=>art(x[1])))].filter(x=>x!=art(d)):al.filter(x=>x[1]!=d).map(x=>x[1]),c=w?art(d):d;S.q={t:w?'Wer singt das?':'Welches Lied ist das?',full:d,r:c,o:shuf([c,...shuf(pool).slice(0,3)]),out:[],snd:j.preview,w:j.link};pub();paint();return}catch(e){}}};
const alive=i=>i==me||Date.now()-(seen[i]||0)<14000;
let T0=0;const secs=()=>Math.round((Date.now()-T0)/100)/10;
const mkBag=()=>{let b=[];S.ms.forEach(m=>{for(let i=0;i<(WT[m]||1);i++)b.push(m)});let best=b,bs=99;for(let t=0;t<60;t++){const x=shuf(b),n=x.filter((y,i)=>i&&y==x[i-1]).length;if(n<bs){bs=n;best=x}}return best};
const EMS='🐶 🐱 🦊 🐻 🐼 🐸 🦁 🐷 🍎 🍌 🍓 🍕 🍩 ⚽ 🏈 🎸 🎁 🎄 ⭐ 🚗 🚀 ⛄ 🔔 👑 🎩 🧦 🍪 🐧 🦉 🌵 🎈 🔑'.split(' '),CL=[['Rot','#e5203f'],['Blau','#2f7fe6'],['Grün','#2fae57'],['Gelb','#ffc93c']];
const mini=()=>{if(!S.bag.length)S.bag=mkBag();let m=S.bag.pop()||'all';if(NEED[m]>S.P.filter(on).length)m='all';S.mg=m;S.qn++;S.a={};S.q=null;S.g={};S.gift=[];
 if(m=='all'){pick(rc(),S.P[R(S.P.length)].l);S.mg='all'}
 if(m=='tf'){const[t,x,n]=TF[one('tf',TF)];S.q={t,r:+x?'Wahr':'Falsch',o:['Wahr','Falsch'],out:[],n}}
 if(m=='emo'){const[t,x,...o]=EMO[one('emo',EMO)];S.q={t:'Was ist gesucht?',e:t,r:x,o:shuf([x,...o]),out:[]}}
 if(m=='srt'){const[t,...o]=SRT[one('srt',SRT)];let z=shuf(o);while(z.join()==o.join())z=shuf(o);S.q={t,r:o.join('|'),o:z,out:[]}}
 if(m=='est')S.e=one('est',EST);
 if(m=='who')S.q={t:'who',i:one('who',WHO),o:S.P.map(p=>p.id),out:[]};
 if(m=='tap')S.q={t:'tap',o:[],out:[]};
 if(m=='react')S.q={t:'react',d:3000+R(5000),o:[],out:[]};
 if(m=='know'){const l=S.P.filter(on),p=l[S.ai++%l.length],i=one('know',KNOW);S.act=p.id;S.q={t:'know',i,o:['A','B'],out:[]}}
 if(m=='mem'){const s=shuf(EMS),x=s[0];S.q={t:'mem',set:shuf(s.slice(0,8)),r:x,o:shuf([x,s[8],s[9],s[10]]),out:[]}}
 if(m=='col'){let a=R(4),b=R(4);while(b==a)b=R(4);S.q={t:'col',w:a,c:b,r:CL[b][0],o:shuf(CL.map(x=>x[0])),out:[]}}
 if(m=='cnt'){const s=shuf(EMS),n=9+R(9),g=shuf([...Array(n).fill(s[0]),...Array(14).fill(s[1]),...Array(8).fill(s[2])]),o=new Set([n]);while(o.size<4){const y=n-3+R(7);if(y>3)o.add(y)}S.q={t:'cnt',e2:s[0],grid:g,r:''+n,o:[...o].sort((x,y)=>x-y).map(String),out:[]}}
 if(m=='mus'){S.spkTv=!!S.tv&&alive(S.tv);const ow=find(S.own);S.spk=S.spkTv?S.tv:ow&&on(ow)?S.own:me}
 ph('intro',5);if(m=='pic')photo();if(m=='mus')music()};
const LIM={tap:13,react:13,mem:30,col:12,cnt:25,know:30};
const begin=()=>{S.rr=['all','tf','srt'].includes(S.mg)||!S.q&&S.mg!='est'?S.rt:0;T0=Date.now()+S.rr*1000;if(S.mg=='est')return ph('est',50);if(!S.q){pick(rc(),S.P[R(S.P.length)].l);S.mg='all'}ph('all',(LIM[S.mg]||S.sec)+S.rr)};
const ph=(x,l)=>{S.ph=x;if(l)S.left=S.L0=l;S.rd={}};
const step=()=>STEP[S.goal]||3;
/* Punkte vergeben, Geschenkfelder auslösen */
const give=(i,n)=>{const p=find(i);if(!p||!n)return;const g=step()*10,a=Math.floor(p.pos/g);p.pos+=n;S.g[i]=(S.g[i]||0)+n;if(Math.floor(p.pos/g)>a&&p.pos<S.goal)S.gq.push(i)};
const settle=()=>{S.gq.forEach(i=>{const p=find(i),x=R(4),v=[...S.P].sort((a,b)=>b.pos-a.pos).find(q=>q!=p&&q.pos>=6);if(x==0){p.pos+=3;S.gift.push(['{0} findet ein Geschenk: 3 Extrapunkte!',p.n])}else if(x==1){p.f=p.s=1;p.pos+=1;S.gift.push(['{0} findet ein Geschenk: 1 Punkt und beide Joker sind wieder da!',p.n])}else if(x==2&&v){v.pos-=3;S.gift.push(['Schneeball! {0} trifft {1}: 3 Punkte weg!',p.n,v.n])}else{p.pos+=5;S.gift.push(['{0} findet einen Schlitten: 5 Extrapunkte!',p.n])}});S.gq=[];
 const w=S.P.filter(p=>p.pos>=S.goal).sort((a,b)=>b.pos-a.pos)[0];if(w)S.w=w.id};
const result=(n,l)=>{settle();ph(n,l||25)};
const fresh=()=>{S.g={};S.gift=[];S.gq=[]};
const order=()=>Object.entries(S.a).sort((x,y)=>x[1].k-y[1].k);
const nextTurn=()=>{for(let i=0;i<S.P.length;i++){S.t=(S.t+1)%S.P.length;if(on(cur()))break}S.qn++;S.mg='';S.q=null;S.a={};const p=cur();p.cu=(p.cu||[]).filter(c=>S.cs.includes(c));if(p.cu.length>=S.cs.length)p.cu=[];ph('turn',60)};
const free=p=>S.cs.filter(c=>!(p.cu||[]).includes(c));
const choose=c=>{const p=cur();p.cu.push(c);S.cat=c;pick(c,p.l);S.hd=hart(S.q.t)?1:0;ph('show',4)};
const ask=()=>{S.rr=S.rt;T0=Date.now()+S.rr*1000;ph('ask',S.sec+S.rr)};
const reading=()=>!!S.rr&&(S.ph=='ask'||S.ph=='all')&&S.left>S.L0-S.rr;
const endAsk=()=>{const p=cur(),x=S.a[p.id],ok=!!x&&x.v==S.q.r;p.all++;fresh();if(ok){p.ok++;give(p.id,S.hd?4:3)}const o=order().filter(([i,v])=>i!=p.id&&v.v==S.q.r&&find(i));o.forEach(([i],k)=>{give(i,k?1:2);if(!k)find(i).fs=(find(i).fs||0)+1});S.msg=ok?['{0} liegt richtig!',p.n]:[x?'{0} liegt daneben!':'{0} war zu langsam!',p.n];result('res')};
const rank3=(l,m)=>l.forEach(([i],k)=>{give(i,Math.max(1,4-k));if(!k&&m)find(i).fs=(find(i).fs||0)+1});
const endAll=()=>{fresh();const nn=i=>find(i)?.n||'';
 if(S.mg=='who'){const c={};order().forEach(([i,v])=>find(v.v)&&(c[v.v]=(c[v.v]||0)+1));const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(i=>c[i]==m);S.q.c=c;S.q.top=top;order().forEach(([i,v])=>top.includes(v.v)&&give(i,2));S.msg=top.length?['Die Mehrheit sagt: {0}!',top.map(nn).join(' & ')]:['Keiner hat abgestimmt!']}
 else if(S.mg=='know'){const r=S.a[S.act]?.v;S.q.r=r||'';const l=order().filter(([i,v])=>i!=S.act&&v.v==r&&find(i));if(r){l.forEach(([i])=>give(i,2));give(S.act,Math.min(3,l.length));S.msg=l.length?['So gut kennt ihr {0}!',nn(S.act)]:['Keiner kennt {0} wirklich!',nn(S.act)]}else S.msg=['{0} hat nicht geantwortet.',nn(S.act)]}
 else if(S.mg=='tap'||S.mg=='react'){const tp=S.mg=='tap',l=Object.entries(S.a).filter(([i,v])=>find(i)&&(tp?v.v>0:v.v<9000)).sort((x,y)=>tp?y[1].v-x[1].v:x[1].v-y[1].v);rank3(l,1);S.msg=l.length?[tp?'{0} gewinnt das Schlittenrennen!':'{0} trifft als Erster!',nn(l[0][0])]:['Keiner hat getippt!']}
 else{const l=order().filter(([i,v])=>v.v==S.q.r&&find(i));rank3(l,1);S.msg=l.length?['{0} war am schnellsten!',nn(l[0][0])]:['Keiner wusste es!']}
 result('ares')};
const endEst=()=>{fresh();const z=+EST[S.e][1],l=order().filter(([i])=>find(i)).map(([i,v])=>[i,Math.abs(v.v-z)]).sort((x,y)=>x[1]-y[1]);const u=[...new Set(l.map(x=>x[1]))];l.forEach(([i,d])=>{const k=u.indexOf(d);if(k<4)give(i,4-k)});S.msg=l.length?['Am nächsten dran: {0}!',l.filter(x=>x[1]==u[0]).map(x=>find(x[0]).n).join(' & ')]:['Keiner hat geschätzt!'];result('eres')};
const next=()=>{if(S.w){S.tm=0;return ph('win')}if(S.dur&&S.el>=S.dur*60){S.tm=1;S.w=[...S.P].sort((a,b)=>b.pos-a.pos||b.ok-a.ok)[0].id;return ph('win')}S.ph=='res'?mini():nextTurn()};
const need=()=>Math.max(1,Math.ceil((host||!S.on?S.P.filter(on):S.on).length/2));
const allIn=()=>S.P.filter(on).every(p=>S.a[p.id]);
const start=()=>{S.P=S.P.filter(on);S.P.forEach(p=>Object.assign(p,{pos:0,cu:[],fs:0,ok:0,all:0,f:1,s:1}));S.P=shuf(S.P);S.el=0;S.pz=0;S.t=-1;S.bag=[];S.gq=[];S.qn++;S.w='';nextTurn()};
function onIn(m){if(!m||!m.id||done.has(m.id))return;done.add(m.id);seen[m.me]=Date.now();const p=find(m.me),my=S.t>=0&&p&&cur()===p;
 if(m.t=='ping')return;
 if(m.t=='join'){const n=String(m.n||'').trim().slice(0,14)||'Gast',l=LV[m.l]?m.l:'e';if(p){if(p.n==n&&p.l==l)return;p.n=n;p.l=l}else{if(S.P.length>11)return;S.P.push({id:m.me,n,l,c:COL.findIndex((_,k)=>!S.P.some(q=>q.c==k)),pos:S.ph=='lobby'||!S.P.length?0:Math.min(...S.P.map(q=>q.pos)),cu:[],fs:0,ok:0,all:0,f:1,s:1})}}
 else if(m.t=='cfg'&&S.ph=='lobby'){if([60,90,120,0].includes(m.dur))S.dur=m.dur;if(STEP[m.goal])S.goal=m.goal;if(+m.sec>9)S.sec=+m.sec;if([0,5,10,15].includes(m.rt))S.rt=m.rt;const tg=(l,v,min)=>l.includes(v)?l.length>min?l.filter(x=>x!=v):l:[...l,v];if(CATS[m.cat])S.cs=tg(S.cs,m.cat,2).sort((a,b)=>a-b);if(MG[m.mg])S.ms=tg(S.ms,m.mg,1);S.bag=[]}
 else if(m.t=='kick'&&S.ph=='lobby'){S.P=S.P.filter(q=>q.id!=m.who||q.id==S.own)}
 else if(m.t=='tv'){if(S.tv==m.me)return;S.tv=m.me}
 else if(m.t=='pause'&&p&&!['lobby','win'].includes(S.ph))S.pz=S.pz?0:1;
 else if(m.t=='start'&&S.ph=='lobby'&&S.P.length>1)start();
 else if(m.t=='lobby'&&p){S.P.forEach(q=>q.pos=0);S.t=-1;S.pz=0;ph('lobby')}
 else if(m.qn!=S.qn||!p)return;
 else if(m.t=='cat'&&S.ph=='turn'&&my){const c=m.c<0?free(p)[R(free(p).length)]:m.c;if(!free(p).includes(c))return;choose(c)}
 else if(m.t=='ans'&&!reading()&&(S.ph=='ask'||S.ph=='all')&&!S.a[p.id]&&(S.q.o.includes(m.v)||(S.ph=='all'&&(S.mg=='tap'||S.mg=='react')&&Number.isInteger(m.v)&&m.v>=0&&m.v<=9999)||(S.mg=='srt'&&S.ph=='all'&&typeof m.v=='string'&&m.v.length<200))&&!(my&&S.ph=='ask'&&S.q.out.includes(m.v))){S.a[p.id]={v:m.v,k:Object.keys(S.a).length,s:secs()};if(allIn())S.ph=='ask'?endAsk():endAll()}
 else if(m.t=='est'&&S.ph=='est'&&!S.a[p.id]&&Number.isFinite(m.v)){S.a[p.id]={v:m.v,k:Object.keys(S.a).length,s:secs()};if(allIn())endEst()}
 else if(m.t=='fifty'&&S.ph=='ask'&&my&&p.f&&!S.a[p.id]){p.f=0;S.q.out=shuf(S.q.o.filter(o=>o!=S.q.r)).slice(0,2)}
 else if(m.t=='swap'&&S.ph=='ask'&&my&&p.s&&!S.a[p.id]){p.s=0;pick(S.cat,p.l);S.hd=hart(S.q.t)?1:0;ask()}
 else if(m.t=='next'&&/res$/.test(S.ph)){if(S.L0-S.left<5)return;S.rd[p.id]=1;if(Object.keys(S.rd).length>=need())next()}
 else return;
 pub();paint()}
setInterval(()=>{if(!S)return;
 if(host){if(!S.pz&&!['lobby','win'].includes(S.ph)&&(S.el++,--S.left<=0))({turn(){on(cur())?choose(free(cur())[R(free(cur()).length)]):nextTurn()},show:ask,intro:begin,ask:endAsk,all:endAll,est:endEst,res:next,ares:next,eres:next})[S.ph]();
  S.on=S.P.filter(on).map(p=>p.id);S.tvOn=!!S.tv&&alive(S.tv);pub();lastLive=Date.now();paint()}
 else if(joined&&document.visibilityState=='visible'&&cl.some(c=>c.connected)&&Date.now()-lastLive>patience){S.ep++;S.host=me;host=true;S.P.forEach(p=>seen[p.id]=Date.now());pub()}
},1000);
setInterval(()=>{if((joined||tv)&&S&&!host)send('ping')},4000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'){lastLive=Date.now();cl.forEach(c=>c.connected||c.reconnect());wake();if(joined&&key)hello()}});
let wl;const wake=async()=>{try{wl=await navigator.wakeLock.request('screen')}catch(e){}};
/* ---------- Anzeige ---------- */
let ac;const tone=(...f)=>{if(mute)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();f.forEach((x,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=x;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}};
const fig=(c,ch)=>`<circle cx="0" cy="4" r="13" fill="#ffe0c7" stroke="#2b0710" stroke-width="1.5"/><path d="M-13 1C-12-18 12-18 13 1Z" fill="${COL[c]}" stroke="#2b0710" stroke-width="1.5"/><rect x="-14.5" y="-2.5" width="29" height="6" rx="3" fill="#fff" stroke="#2b0710" stroke-width="1.2"/><circle cx="0" cy="-16" r="4.5" fill="#fff" stroke="#2b0710" stroke-width="1.2"/><circle cx="-4.5" cy="8" r="1.6"/><circle cx="4.5" cy="8" r="1.6"/><path d="M-3.5 12Q0 15 3.5 12" fill="none" stroke="#2b0710" stroke-width="1.5"/>${ch?`<text y="-3.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#fff" font-family="Fredoka,sans-serif">${ch}</text>`:''}`;
const ROUTE='M42 350H325C385 350 385 278 325 278H82C22 278 22 206 82 206H315C370 206 370 138 315 138H205';
// Weg selbst berechnen: ältere iPhones können getPointAtLength ohne sichtbares SVG nicht
const WP=(()=>{const p=[],ln=(a,b)=>{for(let i=0;i<=40;i++)p.push([a[0]+(b[0]-a[0])*i/40,a[1]+(b[1]-a[1])*i/40])},cu=(a,b,c,d)=>{for(let i=0;i<=40;i++){const t=i/40,u=1-t;p.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]))}};
ln([42,350],[325,350]);cu([325,350],[385,350],[385,278],[325,278]);ln([325,278],[82,278]);cu([82,278],[22,278],[22,206],[82,206]);ln([82,206],[315,206]);cu([315,206],[370,206],[370,138],[315,138]);ln([315,138],[205,138]);
let s=0;return p.map((q,i)=>{if(i)s+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);return[...q,s]})})();
const at=k=>{const z=WP[WP.length-1][2]*Math.min(1,k/(S?S.goal:210)),q=WP.find(x=>x[2]>=z-.01)||WP[WP.length-1];return[q[0],q[1]]};
const place=(i,f)=>{const P=S.P,v=f(P[i]),g=P.map((p,j)=>j).filter(j=>f(P[j])==v),k=g.indexOf(i),[x,y]=at(v),r=g.length>1?9.5*Math.sqrt(k+.4):0,a=k*2.4;return`translate(${x+r*Math.cos(a)}px,${y-5+r*Math.sin(a)*.8}px)`};
const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="10" fill="#6d4526"/><path d="M0-44 17-22H9L22-3H-22L-9-22H-17Z" fill="#17623f"/><path d="M0-44 17-22H9L22-3H4Z" fill="#0f4a30"/><path d="M0-44 9-32Q3-34 0-30-3-34-9-32Z" fill="#fff"/></g>`;
const board=()=>`<svg class="board" viewBox="0 0 400 390" role="img" aria-label="Spielbrett mit Weg zur Hütte"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#7cc4e4"/><stop offset="1" stop-color="#e3f5fb"/></linearGradient></defs><rect width="400" height="200" fill="url(#sk)"/><path d="M0 118 60 50 98 88 160 22 232 100 290 44 400 128V200H0Z" fill="#a9d6e8"/><path d="M160 22 184 48 168 44 158 56 148 46 138 45ZM290 44 308 58 294 56 284 64 275 58Z" fill="#fff"/><path d="M0 132Q90 84 200 106T400 100V390H0Z" fill="#fff"/><path d="M0 238Q120 212 230 240T400 232V390H0Z" fill="#edf8fc"/><path d="M0 312Q150 290 260 314T400 306V390H0Z" fill="#dff1f8"/>
${tree(30,150,.8)}${tree(62,140,.6)}${tree(372,112,.7)}${tree(350,104,.5)}${tree(384,250,.7)}${tree(14,326,.6)}
<path d="${ROUTE}" fill="none" stroke="#c3dfea" stroke-width="34" stroke-linecap="round"/><path d="${ROUTE}" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round"/>
<g transform="translate(150 100)"><ellipse cx="8" cy="48" rx="62" ry="8" fill="#c3dfea"/><rect x="-36" y="2" width="80" height="44" fill="#a35a2a"/><path d="M-36 13H44M-36 24H44M-36 35H44" stroke="#7d401a" stroke-width="2"/><rect x="24" y="-36" width="11" height="24" fill="#8d3b2f"/><path d="M4-38 60 8H-52Z" fill="#7d401a"/><path d="M4-42 64 6Q58 14 50 7 42 13 34 5L4-20-26 5Q-34 13-42 7-50 14-56 6Z" fill="#fff"/><rect x="-24" y="14" width="19" height="16" fill="#ffd23f" stroke="#5a2d10" stroke-width="2"/><rect x="14" y="14" width="18" height="32" rx="2" fill="#b80f36"/><circle cx="28" cy="31" r="1.6" fill="#ffd23f"/></g>
${Array.from({length:Math.round(S.goal/step()/2)+1},(_,m)=>{const k=Math.min(S.goal,m*step()*2),[x,y]=at(k),e=k==S.goal;return`<circle cx="${x}" cy="${y}" r="${e?14:m%5?5:10}" fill="${e?'#ffd23f':k?CATS[Math.floor(k/30)%12].c:'#b80f36'}"/>`+(e||m%5||!m?'':`<text x="${x}" y="${y+3.6}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">${k}</text>`)}).join('')}
${S.P.map((p,i)=>`<g class="tok" data-t="${i}" style="transform:${place(i,q=>shown[q.id]??q.pos)}">${p.id==me?'<circle r="23" cy="-2" fill="#ffd23f" stroke="#2b0710" stroke-width="1.5"/>':''}${fig(p.c,esc([...p.n][0]||'').toUpperCase())}</g>`).join('')}</svg>`;
const boardArt=()=>{const s=S;S={goal:210,P:[]};const h=board();S=s;return h};
const face=p=>`<svg viewBox="-17 -22 34 41" aria-hidden="true">${fig(p.c,'')}</svg>`;
/*VIEW*/const keep=()=>{const n=$('#nm').value.trim();ls('lvl',$('#lv').value);if(n)ls('name',n);return n};
const busy=t=>{document.body.classList.remove('quiz');app.innerHTML=`<h1>Hüttenquiz</h1><h2>${t}</h2>`};
const fail=t=>{err=t;joined=tv=false;door();err=''};
const enter=async asTv=>{unlock();const c=$('#cd').value.trim().toUpperCase();if(!asTv&&!keep())return fail(L('Bitte gib deinen Namen ein.'));if(c.length!=6)return fail(L('Bitte gib den 6-stelligen Code ein.'));
 wake();if(c==code&&S){tv=asTv;joined=!asTv;hello();sig='';return paint()}
 S=null;host=false;tv=asTv;joined=!asTv;busy(L('Verbinde …'));try{await connect(c)}catch(e){return fail(L('Dieser Browser kann leider nicht mitspielen. Nimm ein anderes Gerät.'))}
 let n=0;const w=setInterval(()=>{if(S||code!=c)return clearInterval(w);n++;const up=cl.filter(x=>x.connected).length;
  if(n==8)busy(L(up?'Verbunden. Suche das Spiel …':'Verbindung wird aufgebaut …'));
  if((up&&n>=22)||n>=35){clearInterval(w);cl.forEach(x=>x.end(true));cl=[];fail(L(up?'Kein Spiel mit diesem Code. Ladet die Seite auf beiden Geräten neu und legt ein neues Spiel an.':'Keine Verbindung zum Spielserver. Prüfe das WLAN auf diesem Gerät.'))}},1000)};
const old=(k,d)=>{try{return JSON.parse(ls(k))||d}catch(e){return d}};
const A={enter(){enter(false)},watch(){enter(true)},
async create(){unlock();if(!keep())return fail(L('Bitte gib deinen Namen ein.'));wake();busy(L('Spiel wird angelegt …'));tone(523);await connect(rid(6));joined=true;host=true;S={ep:1,rev:0,host:me,own:me,ph:'lobby',P:[],goal:210,sec:30,rt:10,rr:0,dur:90,el:0,pz:0,tv:'',spk:'',rd:{},gq:[],gift:[],cs:CATS.map((_,i)=>i),ms:Object.keys(MG).filter(k=>(!new URLSearchParams(location.search).get('nur')||k==new URLSearchParams(location.search).get('nur'))),bag:[],ub:old('ub',{}),ai:0,t:-1,qn:0,left:0,used:old('used',[]),es:[],a:{},ev:0,cnt:0,on:[]};hello()},
dur(i){send('cfg',{dur:i})},goal(i){send('cfg',{goal:i})},rt(i){send('cfg',{rt:i})},sec(i){send('cfg',{sec:i})},cat(i){send('cfg',{cat:i})},pickc(i,b){b.classList.add('sel');send('cat',{c:i})},mg(i,b){send('cfg',{mg:b.dataset.w})},srt(i){const o=S.q.o[i];if(so.qn!=S.qn)so={qn:S.qn,l:[]};if(so.l.includes(o))so.l=so.l.filter(x=>x!=o);else so.l.push(o);tone(500+so.l.length*70);if(so.l.length==4){const v=so.l.join('|');mine={qn:S.qn,v,t:S.q.t};send('ans',{v})}sig='';paint()},start(){send('start')},kick(i,b){send('kick',{who:b.dataset.w})},
async share(i,b){try{if(navigator.share)await navigator.share({title:'Hüttenquiz',text:L('Spiel mit!')+' '+code,url:link()});else{await navigator.clipboard.writeText(link());b.textContent=L('Link kopiert')}}catch(e){}},
ans(i){const v=S.q.o[i];mine={qn:S.qn,v,t:S.q.t};tone(660);send('ans',{v});paint()},fifty(){send('fifty')},swap(){send('swap')},next(i,b){b.disabled=true;rdy=S.qn;send('next');sig='';paint()},lobby(){ov.innerHTML='';send('lobby')},
mute(i,b){mute=!mute;au.muted=mute;b.textContent=L(mute?'Ton an':'Ton aus')},
menu(){ov.innerHTML=`<div class="over"><div class="stack" role="dialog" aria-label="Menü">${langs()}<h2>${L('So geht’s')}</h2><p>${L(RULES)}</p>${joined||tv?`${find(me)?`<button class="go" data-a="pause">${L('Pause machen')}</button>`:''}<h2>${L('Code')} ${code}</h2><p>${L('Nachzügler können jederzeit einsteigen.')} ${L('Verbindung')}: ${BROKERS.map((u,i)=>u.replace(/.*@|wss:..|:.*/g,'').split('.').slice(-2)[0]+(cl[i]?.connected?' ok':' –')).join(', ')}</p><button data-a="share">${L('Link verschicken')}</button>`:''}<button class="dim" data-a="close">${L('Weiterspielen')}</button>${find(me)?`<button class="dim" data-a="lobby">${L('Spiel für alle beenden')}</button>`:''}</div></div>`},
lang(i,b){lang=b.dataset.w;ls('lang',lang);document.documentElement.lang=lang;sig='';if(ov.innerHTML)A.menu();if(S&&(joined||tv))paint();else{if($('#nm'))keep();const c=$('#cd')?.value;door();if(c)$('#cd').value=c}},
pause(){ov.innerHTML='';send('pause')},
play(){unl=true;if(S.q?.snd){au.src=S.q.snd;au.play().then(()=>{auB=0;sig='';paint()}).catch(()=>{});stopAt(20)}},
tapp(i,b){tp.n++;const c=$('#tn');if(c)c.textContent=tp.n;const s=$('#sl');if(s)s.style.left=Math.min(82,tp.n*1.05)+'%'},close(){ov.innerHTML=''}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');unlock();if(b&&!b.disabled)A[b.dataset.a]?.(+b.dataset.i,b)});
document.addEventListener('input',e=>{if(e.target.id=='ei')draft=e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();const x=$('#ei').value.replace(/[.\s]/g,'').replace(',','.'),v=x===''?NaN:+x;if(!Number.isFinite(v))return;draft='';mine={qn:S.qn,v};send('est',{v});paint()});
door();
// Nach dem Neuladen automatisch zurück ins laufende Spiel
if(location.hash.length==7&&ls('last')==location.hash.slice(1)&&ls('name'))enter(false);
setInterval(()=>{if(joined&&S){ls('last',code);if(host){ls('used',JSON.stringify(S.used));ls('ub',JSON.stringify(S.ub))}}},3000);
// Immer die neueste Version laden
if(!window.TESTBROKER)fetch('version.txt?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(v=>{v=v.trim();const u=new URLSearchParams(location.search);if(/^\d+$/.test(v)&&+v>BUILD&&u.get('v')!=v&&!S){u.set('v',v);location.replace(location.pathname+'?'+u+location.hash)}}).catch(()=>{});
}
