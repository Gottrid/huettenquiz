{
const $=s=>document.querySelector(s),app=$('#app'),ov=$('#ov'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const COL=['#e6332a','#0b6fb8','#1b7d3f','#f2a900','#7b2fa8','#e0559a','#00959b','#7a4a21','#2b2b33','#ff7a1a','#7fae1c','#5a7bd8'];
const LV={k:'Kind',j:'Jugend',e:'Erwachsen'},SH=['Welt','Tiere','Film','Sport','Wissen','Festtage','Football','Fußball','Autos','Früher','Märchen','Mensch'],MG={mus:['Musikraten','Ein Lied wird kurz angespielt. Wer erkennt es zuerst?'],pic:['Foto-Rätsel','Das Foto wird langsam sichtbar. Wer erkennt es zuerst?'],who:['Wer ist es?','Stimmt ab, zu wem es am besten passt. Wer mit der Mehrheit stimmt, bekommt 1 Feld.'],act:['Pantomime','Einer macht etwas vor, ohne zu reden. Die anderen raten auf dem Handy.'],dare:['Mutprobe','Einer bekommt eine verrückte Aufgabe. Die anderen stimmen ab, ob sie geschafft ist.'],tap:['Schlittenrennen','Tippe 10 Sekunden lang so schnell du kannst!'],emo:['Emoji-Rätsel','Welcher Film, welches Märchen oder welcher Begriff steckt dahinter?'],tf:['Wahr oder falsch?','Stimmt die Behauptung oder ist sie Quatsch?'],srt:['Richtig sortieren','Tippe die vier Begriffe in der richtigen Reihenfolge an.'],est:['Schätzfrage','Wer am nächsten dran ist, bekommt 2 Felder.'],all:['Schnellraterunde','Alle bekommen dieselbe Frage. Der Schnellste mit der richtigen Antwort holt 2 Felder, alle anderen Richtigen 1.'],fin:['Finalrunde','Die Zeit ist um. Jeder ist noch einmal dran, und alle Punkte zählen doppelt!']},NEED={act:3,who:3,dare:3},ABC='ABCDEFGHJKLMNPRSTUVWXYZ23456789';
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
 const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:T.encode('huettenquiz-v4'),iterations:150000},base,384));
 key=await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);topic='huettenquiz/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('');
 cl.forEach(x=>x.end(true));cl=BROKERS.map(u=>{const m=mqtt.connect(u,{clientId:'hq'+rid(16),reconnectPeriod:2000,connectTimeout:8000,keepalive:20});
  m.on('connect',()=>{m.subscribe([topic+'/s',topic+'/i'],{qos:0});if(joined)hello();net()});m.on('close',net);m.on('error',()=>{});
  m.on('message',async(t,p)=>{if(!p.length)return;let o;try{o=await dec(new Uint8Array(p))}catch(e){return}t.endsWith('/s')?onState(o):host&&onIn(o)});return m});}
const net=()=>document.body.classList.toggle('off',cl.length>0&&!cl.some(c=>c.connected));
const pub=async()=>{S.rev++;const u=await enc(S);cl.forEach(c=>c.connected&&c.publish(topic+'/s',u,{retain:true,qos:0}))};
const send=async(t,x={})=>{const m={id:rid(10),me,t,qn:S?.qn,...x};if(host)return onIn(m);const u=await enc(m);cl.forEach(c=>c.connected&&c.publish(topic+'/i',u,{qos:0}))};
const hello=()=>{const n=ls('name'),l=ls('lvl')||'e';if(tv)send('spk');else send('join',{n,l})};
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
const music=async()=>{for(let k=0;k<3;k++){const i=one('mus',SONG),[g,d,,id]=SONG[i],n=S.qn;try{const j=await jsonp('https://api.deezer.com/track/'+id+'?output=jsonp&callback=');if(!j.preview)continue;if(S.qn!=n||S.ph!='intro')return;S.q={t:'Welches Lied ist das?',r:d,o:shuf([d,...shuf(SONG.filter(x=>x[0]==g&&x[1]!=d).map(x=>x[1])).slice(0,3)]),out:[],snd:j.preview,w:j.link};pub();paint();return}catch(e){}}};
const dbl=()=>S.fr>=0?2:1,score=p=>p.cup*S.goal+p.pos,alive=i=>i==me||Date.now()-(seen[i]||0)<14000,actor=()=>{const l=S.P.filter(on),p=l[S.ai++%l.length];S.act=p.id;return p};
const mini=()=>{if(!S.bag.length)S.bag=shuf([...S.ms,...S.ms.filter(m=>m=='mus')]);let m=S.bag.pop()||'all';if(NEED[m]>S.P.filter(on).length)m='all';S.mg=m;S.qn++;S.a={};S.q=null;S.g={};
 if(m=='all'){pick(rc(),S.P[R(S.P.length)].l);S.mg='all'}if(m=='tf'){const[t,x,n]=TF[one('tf',TF)];S.q={t,r:+x?'Wahr':'Falsch',o:['Wahr','Falsch'],out:[],n}}if(m=='emo'){const[t,x,...o]=EMO[one('emo',EMO)];S.q={t:'Was ist gesucht?',e:t,r:x,o:shuf([x,...o]),out:[]}}
 if(m=='srt'){const[t,...o]=SRT[one('srt',SRT)];let z=shuf(o);while(z.join()==o.join())z=shuf(o);S.q={t,r:o.join('|'),o:z,out:[]}}if(m=='act'){const o=ACT[one('act',ACT)];actor();S.q={t:'act',r:o[R(4)],o:shuf(o),out:[]}}if(m=='est'){S.e=one('est',EST)}
 if(m=='who'){const l=S.P.map(p=>p.id);S.q={t:'who',i:one('who',WHO),o:l,out:[]}}if(m=='dare'){actor();S.q={t:'dare',i:one('dare',DARE),o:['Geschafft!','Naja …'],out:[]}}if(m=='tap')S.q={t:'tap',o:[],out:[]};if(m=='mus'&&!alive(S.spk))S.spk=me;
 ph('intro',6);if(m=='pic')photo();if(m=='mus')music()};
const begin=()=>{if(S.mg=='fin'){S.mg='';return nextTurn()}if(S.mg=='tap')return ph('all',13);if(S.mg=='dare')return ph('all',75);if(S.mg=='est')return ph('est',50);if(!S.q){pick(rc(),S.P[R(S.P.length)].l);S.mg='all'}ph('all',S.mg=='act'?60:S.sec)};
const gift=(p,o)=>{S.gift='';if(p.pos==o||p.pos%5||p.pos>=S.goal||!p.pos)return;const x=R(4);if(x==0){move(p,1);S.gift=['{0} findet ein Geschenk: 1 Feld extra!',p.n]}else if(x==1){p.f=p.s=1;S.gift=['{0} findet ein Geschenk: Beide Joker sind wieder da!',p.n]}else{const v=[...S.P].sort((a,b)=>b.pos-a.pos).find(q=>q!=p&&q.pos>0);if(x==2&&v){v.pos--;S.gift=['Schneeball! {0} trifft {1}: 1 Feld zurück!',p.n,v.n]}else{move(p,2);S.gift=['{0} findet einen Schlitten: 2 Felder extra!',p.n]}}};
const move=(p,n)=>p.pos=Math.min(S.goal,p.pos+n);
const ph=(x,l)=>{S.ph=x;if(l)S.left=l};
const nextTurn=()=>{if(S.fr>=0&&S.fr--<=0)return finish();for(let i=0;i<S.P.length;i++){S.t=(S.t+1)%S.P.length;if(on(cur()))break}S.qn++;ph('turn',45)};
const ask=()=>{pick(S.cat,cur().l);S.fin=cur().pos>=S.goal;ph('ask')};
const order=()=>Object.entries(S.a).sort((x,y)=>x[1].k-y[1].k);
const endAsk=()=>{const p=cur(),x=S.a[p.id];p.all++;S.g={};S.gift='';S.cupq='';if(x&&x.v==S.q.r){p.ok++;if(S.fin){p.cup++;p.pos=0;S.g[p.id]=1;S.cupq=p.id;S.msg=['{0} holt einen Pokal und startet eine neue Runde!',p.n];return ph('res',14)}const o=p.pos;move(p,2*dbl());S.g[p.id]=2*dbl();S.msg=['{0} liegt richtig!',p.n];gift(p,o)}
 else{const s=order().find(([i,v])=>i!=p.id&&v.v==S.q.r&&find(i));if(s){const q=find(s[0]);move(q,dbl());S.g[q.id]=dbl();S.msg=['{0} klaut den Punkt!',q.n]}else S.msg=[x?'Leider falsch!':'Zeit um!']}ph('res',12)};
const endAll=()=>{S.g={};const give=(i,n)=>{const p=find(i);if(p){move(p,n);S.g[i]=n}};
 if(S.mg=='who'){const c={};order().forEach(([i,v])=>find(v.v)&&(c[v.v]=(c[v.v]||0)+1));const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(i=>c[i]==m);S.q.c=c;S.q.top=top;order().forEach(([i,v])=>top.includes(v.v)&&give(i,1));S.msg=top.length?['Die Mehrheit sagt: {0}!',top.map(i=>find(i).n).join(' & ')]:['Keiner hat abgestimmt!'];return ph('ares',15)}
 if(S.mg=='dare'){const v=order().map(x=>x[1].v),y=v.filter(x=>x=='Geschafft!').length,p=find(S.act),ok=p&&y&&y>=v.length/2;if(ok)give(S.act,3);S.q.y=y;S.q.nn=v.length-y;S.msg=[ok?'{0} hat die Mutprobe geschafft!':'{0} hat die Mutprobe nicht geschafft.',p?.n||''];return ph('ares',12)}
 if(S.mg=='tap'){const r=Object.entries(S.a).filter(([i])=>find(i)).sort((x,y)=>y[1].v-x[1].v);r.slice(0,3).forEach(([i],k)=>give(i,3-k));S.msg=r.length?['{0} gewinnt das Schlittenrennen!',find(r[0][0]).n]:['Keiner hat getippt!'];return ph('ares',12)}
 const r=order().filter(([i,v])=>v.v==S.q.r&&find(i));r.forEach(([i],k)=>{const n=k?1:2;move(find(i),n);S.g[i]=n});if(S.mg=='act'&&r.length&&find(S.act)){move(find(S.act),2);S.g[S.act]=2}S.msg=r.length?['{0} war am schnellsten!',find(r[0][0]).n]:['Keiner wusste es!'];ph('ares',12)};
const endEst=()=>{S.g={};const z=+EST[S.e][1],r=order().filter(([i])=>find(i)).map(([i,v])=>[i,Math.abs(v.v-z)]),m=Math.min(...r.map(x=>x[1]));r.filter(x=>x[1]==m).forEach(([i])=>{move(find(i),2);S.g[i]=2});S.msg=r.length?['Am nächsten dran: {0}!',r.filter(x=>x[1]==m).map(x=>find(x[0]).n).join(' & ')]:['Keiner hat geschätzt!'];ph('eres',16)};
const finish=()=>{const w=[...S.P].sort((a,b)=>score(b)-score(a))[0];S.w=w.id;ph('win')};
const next=()=>{if(S.fr<0&&S.el>=S.dur*60){S.fr=S.P.filter(on).length;S.mg='fin';S.q=null;S.qn++;return ph('intro',7)}if(S.ph=='res'&&S.fr<0&&++S.cnt%2==0)return mini();nextTurn()};
const allIn=()=>S.P.filter(on).every(p=>S.a[p.id]||((S.mg=='act'||S.mg=='dare')&&S.ph=='all'&&p.id==S.act));
const start=()=>{S.P=S.P.filter(on);S.P.forEach(p=>Object.assign(p,{pos:0,cup:0,ok:0,all:0,f:1,s:1}));S.el=0;S.fr=-1;S.pz=0;S.t=-1;S.cnt=0;S.ev=0;S.qn++;S.w='';nextTurn()};
function onIn(m){if(!m||!m.id||done.has(m.id))return;done.add(m.id);seen[m.me]=Date.now();const p=find(m.me),my=S.t>=0&&p&&cur()===p;
 if(m.t=='ping')return;
 if(m.t=='join'){const n=String(m.n||'').trim().slice(0,14)||'Gast',l=LV[m.l]?m.l:'e';if(p){if(p.n==n&&p.l==l)return;p.n=n;p.l=l}else{if(S.P.length>11)return;S.P.push({id:m.me,n,l,c:COL.findIndex((_,k)=>!S.P.some(q=>q.c==k)),pos:S.ph=='lobby'?0:Math.min(...S.P.map(q=>q.pos),S.goal),cup:S.ph=='lobby'?0:Math.min(...S.P.map(q=>q.cup)),ok:0,all:0,f:1,s:1})}}
 else if(m.t=='cfg'&&S.ph=='lobby'){if([30,60,90,120].includes(m.dur))S.dur=m.dur;if(+m.sec>9)S.sec=+m.sec;const tg=(l,v,min)=>l.includes(v)?l.length>min?l.filter(x=>x!=v):l:[...l,v];if(CATS[m.cat])S.cs=tg(S.cs,m.cat,2).sort((a,b)=>a-b);if(MG[m.mg]&&m.mg!='fin')S.ms=tg(S.ms,m.mg,1);S.bag=[]}
 else if(m.t=='kick'&&S.ph=='lobby'){S.P=S.P.filter(q=>q.id!=m.who||q.id==S.own)}
 else if(m.t=='spk')S.spk=m.me;
 else if(m.t=='pause'&&p&&!['lobby','win'].includes(S.ph))S.pz=S.pz?0:1;
 else if(m.t=='start'&&S.ph=='lobby'&&S.P.length>1)start();
 else if(m.t=='lobby'&&p){S.P.forEach(q=>q.pos=q.cup=0);S.t=-1;S.pz=0;ph('lobby')}
 else if(m.qn!=S.qn||!p)return;
 else if(m.t=='spin'&&S.ph=='turn'&&my){S.cat=rc();ph('spin',5)}
 else if(m.t=='ans'&&(S.ph=='ask'||S.ph=='all')&&!S.a[p.id]&&(S.q.o.includes(m.v)||(S.mg=='tap'&&S.ph=='all'&&Number.isInteger(m.v)&&m.v>=0&&m.v<=250)||(S.mg=='srt'&&S.ph=='all'&&typeof m.v=='string'&&m.v.length<200))&&!(S.ph=='all'&&(S.mg=='act'||S.mg=='dare')&&p.id==S.act)&&!(my&&S.ph=='ask'&&S.q.out.includes(m.v))){S.a[p.id]={v:m.v,k:Object.keys(S.a).length};if(S.ph=='all'){if(allIn())endAll()}else if(my){if(m.v==S.q.r)endAsk();else{S.miss=1;S.left=Math.min(S.left,8);if(allIn())endAsk()}}else if(S.miss&&allIn())endAsk()}
 else if(m.t=='est'&&S.ph=='est'&&!S.a[p.id]&&Number.isFinite(m.v)){S.a[p.id]={v:m.v,k:Object.keys(S.a).length};if(allIn())endEst()}
 else if(m.t=='fifty'&&S.ph=='ask'&&my&&p.f&&!S.a[p.id]){p.f=0;S.q.out=shuf(S.q.o.filter(o=>o!=S.q.r)).slice(0,2)}
 else if(m.t=='swap'&&S.ph=='ask'&&my&&p.s&&!S.a[p.id]){p.s=0;ask()}
 else if(m.t=='next'&&/res$/.test(S.ph))next();
 else return;
 pub();paint()}
setInterval(()=>{if(!S)return;
 if(host){if(!S.pz&&!['lobby','win'].includes(S.ph)&&(S.el++,--S.left<=0))({turn(){on(cur())?(S.cat=rc(),ph('spin',5)):nextTurn()},spin:ask,intro:begin,ask:endAsk,all:endAll,est:endEst,res:next,ares:next,eres:next})[S.ph]();
  S.on=S.P.filter(on).map(p=>p.id);pub();lastLive=Date.now();paint()}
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
const at=k=>{const z=WP[WP.length-1][2]*Math.min(1,k/(S?S.goal:30)),q=WP.find(x=>x[2]>=z-.01)||WP[WP.length-1];return[q[0],q[1]]};
const place=(i,f)=>{const P=S.P,v=f(P[i]),g=P.map((p,j)=>j).filter(j=>f(P[j])==v),k=g.indexOf(i),[x,y]=at(v),r=g.length>1?9.5*Math.sqrt(k+.4):0,a=k*2.4;return`translate(${x+r*Math.cos(a)}px,${y-5+r*Math.sin(a)*.8}px)`};
const tree=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="10" fill="#6d4526"/><path d="M0-44 17-22H9L22-3H-22L-9-22H-17Z" fill="#17623f"/><path d="M0-44 17-22H9L22-3H4Z" fill="#0f4a30"/><path d="M0-44 9-32Q3-34 0-30-3-34-9-32Z" fill="#fff"/></g>`;
const board=()=>`<svg class="board" viewBox="0 0 400 390" role="img" aria-label="Spielbrett mit Weg zur Hütte"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#7cc4e4"/><stop offset="1" stop-color="#e3f5fb"/></linearGradient></defs><rect width="400" height="200" fill="url(#sk)"/><path d="M0 118 60 50 98 88 160 22 232 100 290 44 400 128V200H0Z" fill="#a9d6e8"/><path d="M160 22 184 48 168 44 158 56 148 46 138 45ZM290 44 308 58 294 56 284 64 275 58Z" fill="#fff"/><path d="M0 132Q90 84 200 106T400 100V390H0Z" fill="#fff"/><path d="M0 238Q120 212 230 240T400 232V390H0Z" fill="#edf8fc"/><path d="M0 312Q150 290 260 314T400 306V390H0Z" fill="#dff1f8"/>
${tree(30,150,.8)}${tree(62,140,.6)}${tree(372,112,.7)}${tree(350,104,.5)}${tree(384,250,.7)}${tree(14,326,.6)}
<path d="${ROUTE}" fill="none" stroke="#c3dfea" stroke-width="34" stroke-linecap="round"/><path d="${ROUTE}" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round"/>
<g transform="translate(150 100)"><ellipse cx="8" cy="48" rx="62" ry="8" fill="#c3dfea"/><rect x="-36" y="2" width="80" height="44" fill="#a35a2a"/><path d="M-36 13H44M-36 24H44M-36 35H44" stroke="#7d401a" stroke-width="2"/><rect x="24" y="-36" width="11" height="24" fill="#8d3b2f"/><path d="M4-38 60 8H-52Z" fill="#7d401a"/><path d="M4-42 64 6Q58 14 50 7 42 13 34 5L4-20-26 5Q-34 13-42 7-50 14-56 6Z" fill="#fff"/><rect x="-24" y="14" width="19" height="16" fill="#ffd23f" stroke="#5a2d10" stroke-width="2"/><rect x="14" y="14" width="18" height="32" rx="2" fill="#b80f36"/><circle cx="28" cy="31" r="1.6" fill="#ffd23f"/></g>
${Array.from({length:S.goal+1},(_,k)=>{const[x,y]=at(k);return`<circle cx="${x}" cy="${y}" r="${k==S.goal?14:10}" fill="${k==S.goal?'#ffd23f':k?CATS[k%6].c:'#b80f36'}"/>`+(k==S.goal?'':`<text x="${x}" y="${y+3.6}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">${k||''}</text>`)}).join('')}
${S.P.map((p,i)=>`<g class="tok" data-t="${i}" style="transform:${place(i,q=>shown[q.id]??q.pos)}">${p.id==me?'<circle r="23" cy="-2" fill="#ffd23f" stroke="#2b0710" stroke-width="1.5"/>':''}${fig(p.c,esc([...p.n][0]||'').toUpperCase())}</g>`).join('')}</svg>`;
const boardArt=()=>{const s=S;S={goal:30,P:[]};const h=board();S=s;return h};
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
async create(){unlock();if(!keep())return fail(L('Bitte gib deinen Namen ein.'));wake();busy(L('Spiel wird angelegt …'));tone(523);await connect(rid(6));joined=true;host=true;S={ep:1,rev:0,host:me,own:me,ph:'lobby',P:[],goal:30,sec:45,dur:60,el:0,fr:-1,pz:0,spk:me,cs:CATS.map((_,i)=>i),ms:Object.keys(MG).filter(k=>k!='fin'&&(!new URLSearchParams(location.search).get('nur')||k==new URLSearchParams(location.search).get('nur'))),bag:[],ub:old('ub',{}),ai:0,t:-1,qn:0,left:0,used:old('used',[]),es:[],a:{},ev:0,cnt:0,on:[]};hello()},
dur(i){send('cfg',{dur:i})},sec(i){send('cfg',{sec:i})},cat(i){send('cfg',{cat:i})},mg(i,b){send('cfg',{mg:b.dataset.w})},srt(i){const o=S.q.o[i];if(so.qn!=S.qn)so={qn:S.qn,l:[]};if(so.l.includes(o))so.l=so.l.filter(x=>x!=o);else so.l.push(o);tone(500+so.l.length*70);if(so.l.length==4){const v=so.l.join('|');mine={qn:S.qn,v,t:S.q.t};send('ans',{v})}sig='';paint()},start(){send('start')},kick(i,b){send('kick',{who:b.dataset.w})},
async share(i,b){try{if(navigator.share)await navigator.share({title:'Hüttenquiz',text:L('Spiel mit!')+' '+code,url:link()});else{await navigator.clipboard.writeText(link());b.textContent=L('Link kopiert')}}catch(e){}},
spin(i,b){b.disabled=true;send('spin')},ans(i){const v=S.q.o[i];mine={qn:S.qn,v,t:S.q.t};tone(660);send('ans',{v});paint()},fifty(){send('fifty')},swap(){send('swap')},next(i,b){b.disabled=true;send('next')},lobby(){ov.innerHTML='';send('lobby')},
mute(i,b){mute=!mute;au.muted=mute;b.textContent=L(mute?'Ton an':'Ton aus')},
menu(){ov.innerHTML=`<div class="over"><div class="stack" role="dialog" aria-label="Menü">${langs()}<h2>${L('So geht’s')}</h2><p>${L('Bist du dran, drehst du am Rad. Richtig heißt 2 Felder vor. Alle anderen tippen heimlich mit: Liegst du daneben, klaut der schnellste Richtige 1 Feld. Nach jedem zweiten Zug spielen alle zusammen ein Minispiel. Auf den Geschenkfeldern (5, 10, 15 …) wartet eine Überraschung. An der Hütte gewinnst du mit einer richtigen Antwort einen Pokal und startest von vorn. Am Ende der Spielzeit gewinnt, wer die meisten Pokale und Felder hat.')}</p>${joined||tv?`${find(me)?`<button class="go" data-a="pause">${L('Pause machen')}</button>`:''}<button data-a="spk">${L(S.spk==me?'Dieses Gerät spielt die Musik':'Musik auf diesem Gerät abspielen')}</button><h2>${L('Code')} ${code}</h2><p>${L('Nachzügler können jederzeit einsteigen.')} ${L('Verbindung')}: ${BROKERS.map((u,i)=>u.replace(/.*@|wss:..|:.*/g,'').split('.').slice(-2)[0]+(cl[i]?.connected?' ok':' –')).join(', ')}</p><button data-a="share">${L('Link verschicken')}</button>`:''}<button class="dim" data-a="close">${L('Weiterspielen')}</button>${find(me)?`<button class="dim" data-a="lobby">${L('Spiel für alle beenden')}</button>`:''}</div></div>`},
lang(i,b){lang=b.dataset.w;ls('lang',lang);document.documentElement.lang=lang;sig='';if(ov.innerHTML)A.menu();if(S&&(joined||tv))paint();else{if($('#nm'))keep();const c=$('#cd')?.value;door();if(c)$('#cd').value=c}},
pause(){ov.innerHTML='';send('pause')},spk(){unlock();send('spk');ov.innerHTML='';if(S)S.spk=me;sig='';paint()},
play(){unlock();if(S.q?.snd){au.src=S.q.snd;au.play().catch(()=>{});stopAt(15)}},
tapp(i,b){tp.n++;const c=$('#tn');if(c)c.textContent=tp.n;const s=$('#sl');if(s)s.style.left=Math.min(86,tp.n*1.1)+'%'},close(){ov.innerHTML=''}};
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
