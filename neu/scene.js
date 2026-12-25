// 3D-Winterlandschaft: Spielbrett mit Weg, Hütte, Wald und Figuren
import * as T from 'three';
const cv=document.getElementById('gl'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
let pr=Math.min(devicePixelRatio||1,1.75);
const sc=new T.Scene();sc.fog=new T.Fog(0xb98aa6,46,150);
const cam=new T.PerspectiveCamera(50,1,.5,400);
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v};
const fbm=(x,y,o=5)=>{let a=.5,s=0;for(let i=0;i<o;i++){s+=a*ns(x,y);x=x*2.03+11;y=y*2.03+7;a*=.5}return s};
const ridge=(x,y)=>{let a=.55,s=0;for(let i=0;i<5;i++){const n=1-Math.abs(ns(x,y)*2-1);s+=a*n*n;x=x*2.07+3;y=y*2.07+9;a*=.48}return s};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* Weg */
const curve=new T.CatmullRomCurve3([[-5.4,10],[0,10.3],[4.8,9.9],[6.5,7.7],[4.6,5.7],[0,5.5],[-4.6,5.3],[-6.4,3.2],[-4.6,1.2],[0,1.1],[4.6,.8],[6.3,-1.3],[4.5,-3.3],[.9,-3.6],[-1.2,-4.9],[-.2,-7]].map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
const H=(x,z)=>{let y=(10-z)*.075;const side=sm(8,17,Math.abs(x)),back=sm(-13,-34,z);y+=side*(2.2+fbm(x*.12,z*.12)*4)+(1-side)*fbm(x*.5+3,z*.5)*.12;y+=back*(ridge(x*.026+4,z*.03)*34-4)+sm(20,45,Math.abs(x))*ridge(x*.04,z*.04+8)*12;return y};
/* Himmel */
{const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 p;float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
void main(){float y=p.y;vec3 c=mix(vec3(1.,.55,.32),vec3(.83,.36,.47),smoothstep(-.02,.12,y));c=mix(c,vec3(.33,.22,.5),smoothstep(.1,.3,y));c=mix(c,vec3(.05,.07,.2),smoothstep(.26,.75,y));
c+=vec3(1.,.5,.2)*pow(max(0.,dot(p,normalize(vec3(-.75,.1,-.65)))),14.)*.8;
float b=sin(p.x*14.+y*30.)*.5+sin(p.x*31.-y*70.)*.25;c=mix(c,vec3(1.,.68,.6),smoothstep(.35,.9,b)*smoothstep(.05,.14,y)*(1.-smoothstep(.16,.3,y))*.4);
vec2 g=floor(p.xz/(y+.35)*150.);c+=step(.9965,h(g))*smoothstep(.22,.5,y)*h(g+3.);gl_FragColor=vec4(c,1.);}`});sc.add(new T.Mesh(new T.SphereGeometry(300,32,20),m))}
/* Licht */
sc.add(new T.HemisphereLight(0x9fb4ff,0x6d5a78,1.35));
const sun=new T.DirectionalLight(0xffb27a,3.1);sun.position.set(-22,17,4);sun.target.position.set(0,0,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sc.add(sun,sun.target);
/* Gelände */
{const g=new T.PlaneGeometry(170,150,200,190);g.rotateX(-Math.PI/2);g.translate(0,0,-32);const p=g.attributes.position;
for(let i=0;i<p.count;i++)p.setY(i,H(p.getX(i),p.getZ(i)));g.computeVertexNormals();const n=g.attributes.normal,c=new Float32Array(p.count*3),a=new T.Color(),snow=new T.Color(0xf4f6ff),rock=new T.Color(0x5b5262);
for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),s=sm(.86,.62,n.getY(i)+(ns(x*.7,z*.7)-.5)*.16)*sm(-14,-22,z);a.copy(snow).lerp(rock,s);const k=.94+ns(x*2,z*2)*.06;c.set([a.r*k,a.g*k,a.b*k],i*3)}
g.setAttribute('color',new T.BufferAttribute(c,3));
const cx=document.createElement('canvas');cx.width=cx.height=256;const q=cx.getContext('2d'),im=q.createImageData(256,256);for(let i=0;i<65536;i++){const x=i%256,y=i>>8,v=110+90*fbm(x/22,y/22,4)+(h2(x,y)-.5)*50;im.data.set([v,v,v,255],i*4)}q.putImageData(im,0,0);
const bt=new T.CanvasTexture(cx);bt.wrapS=bt.wrapT=T.MirroredRepeatWrapping;bt.repeat.set(34,30);
const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.82,bumpMap:bt,bumpScale:1.1}));m.receiveShadow=true;sc.add(m)}
{const N=260,v=[],ix=[];for(let i=0;i<=N;i++){const p=curve.getPointAt(i/N),t=curve.getTangentAt(i/N),l=Math.hypot(t.x,t.z),w=1.02+.13*ns(i*.3,1);for(const [s,d] of[[-1,.0],[-.72,.085],[.72,.085],[1,0]]){const x=p.x-t.z/l*s*w,z=p.z+t.x/l*s*w;v.push(x,H(x,z)+d-.02,z)}if(i<N)for(let k=0;k<3;k++){const a=i*4+k;ix.push(a,a+1,a+4,a+1,a+5,a+4)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xaebfe6,roughness:.35,metalness:.05,side:T.DoubleSide}));m.receiveShadow=true;sc.add(m)}
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o}),mesh=(g,m,x=0,y=0,z=0,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p?.add(o);return o};
/* Bäume */
const treeGeo=(()=>{const v=[],c=[],K=17,g1=new T.Color(0x2f6b4a),g2=new T.Color(0x143a2c),w=new T.Color(0xf2f5ff),br=new T.Color(0x4a3122);const tri=(a,b,d,ca,cb,cd)=>{v.push(...a,...b,...d);for(const k of[ca,cb,cd])c.push(k.r,k.g,k.b)};
for(let i=0;i<6;i++){const a=i/6*6.283,b=(i+1)/6*6.283,p=(q,y)=>[Math.cos(q)*.13,y,Math.sin(q)*.13];tri(p(a,-.3),p(a,.6),p(b,-.3),br,br,br);tri(p(b,-.3),p(a,.6),p(b,.6),br,br,br)}
for(let L=0;L<8;L++){const y=.35+L*.36,r=1.12*(1-L/8.9),h=.8;for(let i=0;i<K;i++){const f=j=>{const q=j/K*6.283+L*.7,e=j%2?1:.7;return[Math.cos(q)*r*e,y-(j%2?.16:0),Math.sin(q)*r*e]},A=f(i),B=f((i+1)%K==0?0:i+1),mid=q=>[q[0]*.55,y+h*.42,q[2]*.55],top=[0,y+h,0],sn=h2(i,L)>.62?w:g1;tri(A,mid(A),B,h2(i,L+4)>.7?w:g1,sn,g2);tri(B,mid(A),mid(B),g2,sn,sn);tri(mid(A),top,mid(B),sn,g1,sn);tri(A,B,[0,y+.1,0],g2,g2,g2)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g})();
{const spots=[];const near=(x,z)=>{for(let i=0;i<=60;i++){const p=curve.getPointAt(i/60);if(Math.hypot(p.x-x,p.z-z)<1.9)return 1}return 0};let n=0;while(spots.length<230&&n++<6000){const x=(rnd()-.5)*62,z=14-rnd()*50;if(Math.hypot(x,z+10)<5.4||(Math.abs(x)<7.6&&rnd()<.9)||near(x,z)||H(x,z)>13||fbm(x*.13+9,z*.13)<.4)continue;spots.push([x,z,.75+rnd()*.95])}
for(const s of[[-2.3,3.3,.62],[2.4,3.4,.75],[3.3,3.2,.5],[-2.6,-1.1,.75],[1.8,-1.2,.55],[-1.9,7.9,.6],[2.2,7.9,.75]])spots.push(s);
const im=new T.InstancedMesh(treeGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide}),spots.length),d=new T.Object3D();spots.forEach(([x,z,s],i)=>{d.position.set(x,H(x,z)-.05,z);d.rotation.y=rnd()*6;d.scale.set(s,s*(1+rnd()*.35),s);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.castShadow=im.receiveShadow=true;sc.add(im)}
/* Glühen */
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const glow=(x,y,z,c,s,p=sc,o=.8)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,depthWrite:false,opacity:o,transparent:true}));q.position.set(x,y,z);q.scale.setScalar(s);p.add(q);return q};
/* Hütte */
const hut=new T.Group();hut.position.set(-.2,H(0,-10)+.02,-10.6);hut.scale.setScalar(1.22);sc.add(hut);const smoke=[];
{const wood=std(0x7a4526),wood2=std(0x5e331c),snow=std(0xf6f7ff,{roughness:.9}),W=4.6,D=3.4,lg=new T.CylinderGeometry(.165,.165,W+.5,10).rotateZ(Math.PI/2),ls=new T.CylinderGeometry(.165,.165,D+.5,10).rotateX(Math.PI/2);
for(let i=0;i<8;i++){const y=.15+i*.29;for(const z of[-D/2,D/2])mesh(lg,i%2?wood:wood2,0,y,z,hut);for(const x of[-W/2,W/2])mesh(ls,i%2?wood2:wood,x,y+.14,0,hut)}
const gs=new T.Shape([new T.Vector2(-W/2,0),new T.Vector2(W/2,0),new T.Vector2(0,1.75)]),gg=new T.ExtrudeGeometry(gs,{depth:D,bevelEnabled:false});mesh(gg,wood2,0,2.35,-D/2,hut);
const a=Math.atan2(1.75,W/2),L=Math.hypot(1.75,W/2)+.75;for(const s of[-1,1]){const r=mesh(new T.BoxGeometry(L,.14,D+1.3),std(0x4a2817),s*W/4*1.13,3.15,0,hut);r.rotation.z=-s*a;const q=new T.BoxGeometry(L+.12,.34,D+1.45,18,1,10),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(p.getY(i)>0)p.setY(i,.17+ns(x*2+s*9,z*2)*.2);else if(Math.abs(x)>L/2-.1||Math.abs(z)>D/2+.6)p.setY(i,-.2-ns(x*3,z*5+s)*.22)}q.computeVertexNormals();const t=mesh(q,snow,s*W/4*1.13+s*.12,3.42,0,hut);t.rotation.z=-s*a}
const lit=new T.MeshStandardMaterial({color:0xffc46b,emissive:0xffa63d,emissiveIntensity:1.7});for(const x of[-1.45,1.45]){mesh(new T.BoxGeometry(.98,.9,.12),std(0xe9dcc6),x,1.35,D/2+.16,hut);mesh(new T.PlaneGeometry(.78,.7),lit,x,1.35,D/2+.23,hut).castShadow=false;mesh(new T.BoxGeometry(.06,.72,.05),std(0xe9dcc6),x,1.35,D/2+.25,hut);mesh(new T.BoxGeometry(.8,.06,.05),std(0xe9dcc6),x,1.35,D/2+.25,hut);mesh(new T.BoxGeometry(1.1,.12,.22),snow,x,.86,D/2+.24,hut);glow(x,1.35,D/2+.5,0xffa040,2.6,hut,.55)}
mesh(new T.CircleGeometry(.34,24),lit,0,3.05,D/2+.02,hut).castShadow=false;
mesh(new T.BoxGeometry(1.05,1.75,.14),std(0xa3162f,{roughness:.5}),0,.95,D/2+.16,hut);mesh(new T.SphereGeometry(.06,10,8),std(0xf4c542,{metalness:.8,roughness:.3}),.36,.95,D/2+.27,hut);
const kr=mesh(new T.TorusGeometry(.26,.08,8,20),std(0x1f5a37),0,1.32,D/2+.27,hut);kr.castShadow=false;
mesh(new T.BoxGeometry(.62,1.7,.62),std(0x8c5146,{roughness:.95}),1.25,3.9,-.5,hut);mesh(new T.BoxGeometry(.78,.2,.78),snow,1.25,4.8,-.5,hut);
for(let i=0;i<7;i++){const s=glow(1.25,5,-.5,0xc9b3cf,1,hut,.3);s.material.blending=T.NormalBlending;s.userData.o=i/7;smoke.push(s)}
const bulbs=new T.SphereGeometry(.07,8,6),C=[0xff4040,0xffd040,0x40d070,0x50a0ff,0xff70c0];for(let i=0;i<=18;i++){const u=i/18*2-1,b=new T.Mesh(bulbs,new T.MeshBasicMaterial({color:C[i%5]}));b.position.set(u*2.75,4.05-Math.abs(u)*2.05-.05,D/2+.72);hut.add(b);if(i%2)glow(b.position.x,b.position.y,b.position.z,C[i%5],.6,hut,.6)}
const pl=new T.PointLight(0xffa04a,17,13,1.7);pl.position.set(0,1.7,3.4);hut.add(pl);
const xt=new T.Mesh(treeGeo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));xt.scale.setScalar(1.25);xt.position.set(4.3,.0,1.7);xt.castShadow=true;hut.add(xt);for(let i=0;i<34;i++){const y=.5+i/34*3.1,r=1.12*(1-y/4.05)*1.2,q=i*2.4;const b=new T.Mesh(bulbs,new T.MeshBasicMaterial({color:C[i%5]}));b.position.set(4.3+Math.cos(q)*r,y,1.7+Math.sin(q)*r);hut.add(b);if(i%3==0)glow(b.position.x,b.position.y,b.position.z,C[i%5],.7,hut,.55)}
glow(4.3,4.35,1.7,0xffdc70,1.7,hut,1)}
/* Laternen */
[[-4.2,8],[3.9,7.7],[-4,3.4],[4.1,3.1],[3.8,-1.3],[-2.9,-4.9],[-7.5,10.4],[2.3,-6.2]].forEach(([x,z])=>{const y=H(x,z);mesh(new T.CylinderGeometry(.05,.07,1.35,8),std(0x2c2430),x,y+.65,z,sc);mesh(new T.CylinderGeometry(.16,.12,.34,6),new T.MeshStandardMaterial({color:0xffc777,emissive:0xff9a33,emissiveIntensity:2.4}),x,y+1.48,z,sc);mesh(new T.ConeGeometry(.25,.2,6),std(0xf4f6ff),x,y+1.75,z,sc);glow(x,y+1.48,z,0xff9b3d,2.4,sc,.7);const pool=new T.Mesh(new T.CircleGeometry(1.7,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:glowT,color:0xff9440,transparent:true,opacity:.26,blending:T.AdditiveBlending,depthWrite:false}));pool.position.set(x,y+.13,z);sc.add(pool)});
/* Schnee */
const N=520,sp=new Float32Array(N*3);for(let i=0;i<N;i++)sp.set([(rnd()-.5)*34,rnd()*20,18-rnd()*36],i*3);const fl=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(sp,3)),new T.PointsMaterial({map:glowT,size:.24,transparent:true,opacity:.85,depthWrite:false,color:0xffffff}));sc.add(fl);
/* Felder */
let fields=new T.Group(),goal=0;sc.add(fields);
const at=(k)=>{const p=curve.getPointAt(Math.min(1,k/goal));p.y=H(p.x,p.z)+.1;return p};
const numT=(txt,c)=>{const e=document.createElement('canvas');e.width=e.height=128;const x=e.getContext('2d'),g=x.createRadialGradient(46,40,6,64,64,70);g.addColorStop(0,c);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,128,128);x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=7;x.beginPath();x.arc(64,64,54,0,7);x.stroke();x.fillStyle='#fff';x.font='700 62px Fredoka,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,64,68);const t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
function board(n,cols){goal=n;fields.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose?.()});sc.remove(fields);fields=new T.Group();sc.add(fields);const r=n>24?.58:.68,cy=new T.CylinderGeometry(r,r+.07,.16,28),ci=new T.CircleGeometry(r-.03,28).rotateX(-Math.PI/2);
for(let k=0;k<=n;k++){const p=at(k),end=k==n,c=end?'#f5b700':k?cols[k%cols.length]:'#c4123c';mesh(cy,std(end?0xf5b700:0xf3eee6,{metalness:end?.6:0,roughness:.45}),p.x,p.y,p.z,fields);const t=mesh(ci,new T.MeshStandardMaterial({map:numT(end?'★':k||'Los',c),roughness:.35,emissive:0xffffff,emissiveMap:null,emissiveIntensity:0}),p.x,p.y+.085,p.z,fields);t.castShadow=false;
if(k&&!end&&k%5==0){const t2=curve.getTangentAt(k/n),x=p.x-t2.z*1.45,z=p.z+t2.x*1.45,y=H(x,z),b=mesh(new T.BoxGeometry(.62,.52,.62),std(k%2?0xd7263d:0x2166c9,{roughness:.4}),x,y+.3,z,fields);b.rotation.y=k;for(const w of[[.65,.54,.14],[.14,.54,.65]]){const q=mesh(new T.BoxGeometry(...w),std(0xffd34d,{metalness:.5,roughness:.35}),x,y+.31,z,fields);q.rotation.y=k}for(const s of[-1,1]){const q=mesh(new T.TorusGeometry(.12,.04,6,12),std(0xffd34d,{metalness:.5,roughness:.35}),x+s*.1,y+.64,z,fields);q.rotation.y=k}}}R.shadowMap.needsUpdate=true}
/* Figuren */
const toks=new Map(),skin=[0xffd9b8,0xf3c39b,0xe8b086];
const label=(n,me)=>{const e=document.createElement('canvas');e.width=256;e.height=72;const x=e.getContext('2d');x.font='600 40px Fredoka,sans-serif';const w=Math.min(250,x.measureText(n).width+36);x.fillStyle=me?'#ffd23f':'rgba(255,255,255,.95)';x.beginPath();x.roundRect(128-w/2,8,w,56,28);x.fill();x.fillStyle='#2b0f2e';x.textAlign='center';x.textBaseline='middle';x.fillText(n,128,38,w-20);const t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false,toneMapped:false}));s.scale.set(2.1,.59,1);s.position.y=2.35;s.renderOrder=5;return s};
function figure(p,i){const g=new T.Group(),c=std(new T.Color(p.c),{roughness:.85}),wool=std(0xfaf7f2,{roughness:1}),dark=std(0x1c1420,{roughness:.3});
mesh(new T.LatheGeometry([[0,0],[.4,0],[.46,.12],[.42,.45],[.27,.78],[0,.82]].map(q=>new T.Vector2(...q)),22),c,0,0,0,g);mesh(new T.TorusGeometry(.27,.105,10,22).rotateX(Math.PI/2),wool,0,.76,0,g);const sf=mesh(new T.BoxGeometry(.16,.4,.09),wool,.14,.56,.36,g);sf.rotation.x=-.25;
for(const s of[-1,1]){const a=mesh(new T.CapsuleGeometry(.1,.26,4,10),c,s*.42,.5,.06,g);a.rotation.z=s*.55;mesh(new T.SphereGeometry(.115,12,10),wool,s*.53,.32,.09,g);mesh(new T.SphereGeometry(.15,12,8).scale(1,.6,1.35),dark,s*.18,.05,.13,g);const e=mesh(new T.SphereGeometry(.043,10,8),dark,s*.13,1.12,.335,g);e.castShadow=false;mesh(new T.SphereGeometry(.06,8,6).scale(1,.7,.4),new T.MeshStandardMaterial({color:0xf08a80}),s*.22,1.01,.29,g).castShadow=false}
for(const s of[-1,1])for(const y of[.62,.42])if(s>0)mesh(new T.SphereGeometry(.035,8,6),std(0xffd34d,{metalness:.6,roughness:.3}),-.06,y,.36+(.62-y)*.28,g);
mesh(new T.SphereGeometry(.37,24,18),std(skin[i%3],{roughness:.6}),0,1.08,0,g);mesh(new T.SphereGeometry(.05,10,8),std(0xe99a7c),0,1.04,.37,g);const mo=mesh(new T.TorusGeometry(.09,.017,6,12,Math.PI),std(0x8e2b33),0,.985,.34,g);mo.rotation.z=Math.PI;mo.castShadow=false;
const ht=new T.Group();ht.position.y=1.2;ht.rotation.x=-.13;g.add(ht);mesh(new T.SphereGeometry(.4,24,14,0,6.284,0,1.57).scale(1,1.22,1),c,0,0,0,ht);mesh(new T.TorusGeometry(.375,.095,10,26).rotateX(Math.PI/2),wool,0,.02,0,ht);mesh(new T.IcosahedronGeometry(.15,2),wool,0,.56,0,ht);
if(p.me){const r=new T.Mesh(new T.RingGeometry(.62,.8,36).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.95,toneMapped:false}));r.position.y=.1;g.add(r);g.userData.ring=r;glow(0,.4,0,0xffc940,2.4,g,.5)}
const l=label(p.me?'Du':p.n,p.me);g.add(l);g.userData.l=l;sc.add(g);return g}
let last='',foc=null,moving=0,view={w:0,h:0},land=false,run=false,cheer=null;
const slot=(p,all)=>{const g=all.filter(q=>q.pos==p.pos),k=g.indexOf(p),c=at(p.pos);if(g.length>1){const r=.42*Math.sqrt(k+.55),a=k*2.4;c.x+=r*Math.cos(a)*1.25;c.z+=r*Math.sin(a)}c.y+=.09;return c};
const G3={
set(P,n,cols,f,win){if(n!=goal||cols.join()!=last){board(n,cols);last=cols.join();toks.forEach(t=>t.k=-1)}
const ids=new Set(P.map(p=>p.id));toks.forEach((t,id)=>{if(!ids.has(id)){sc.remove(t.g);toks.delete(id)}});
P.forEach((p,i)=>{let t=toks.get(p.id);const key=p.n+p.c+p.me;if(t&&t.key!=key){sc.remove(t.g);t=null}if(!t){t={g:figure(p,i),key,k:p.pos,q:[]};toks.set(p.id,t);t.g.position.copy(slot(p,P));t.end=t.g.position.clone()}
const e=slot(p,P),sc2=P.length>8?.8:.92;t.g.scale.setScalar(sc2);if(t.end.distanceTo(e)>.01||t.k!=p.pos){t.q=[];const d=Math.sign(p.pos-t.k);if(t.k>=0&&Math.abs(p.pos-t.k)<9)for(let k=t.k+d;d&&k!=p.pos;k+=d){const s=at(k);s.y+=.09;t.q.push(s)}t.q.push(e);t.end=e;t.k=p.pos;t.u=0;t.s=t.g.position.clone()}});
foc=f==null?null:toks.get(f);cheer=win?toks.get(win):null;R.shadowMap.needsUpdate=true},
show(on){if(on&&!run){run=true;t0=performance.now();requestAnimationFrame(loop)}run=on},one(){size();frame(performance.now(),16)}};
function size(){const w=innerWidth,h=innerHeight;if(w==view.w&&h==view.h&&view.pr==pr)return;view={w,h,pr};R.setPixelRatio(pr);R.setSize(w,h,false);land=w>h*1.05;cam.aspect=w/h;cam.fov=land?34:50;land?cam.setViewOffset(w,h,w*.17,0,w,h):cam.setViewOffset(w,h,0,h*.12,w,h);cam.updateProjectionMatrix()}
const tg=new T.Vector3(0,.4,1),cp=new T.Vector3(),want=new T.Vector3();let dist=0,t0=0,slow=0,cnt=0;
function frame(now,dt){const t=now/1000,s=Math.min(.05,dt/1000);let mv=false;
toks.forEach(o=>{if(o.q.length){mv=true;o.u+=s*2.6;const e=o.q[0],u=Math.min(1,o.u);o.g.position.lerpVectors(o.s,e,u);o.g.position.y+=Math.sin(u*Math.PI)*.75;const a=Math.atan2(e.x-o.s.x,e.z-o.s.z);if(o.q.length>1)o.g.rotation.y=a*.6;if(u>=1){o.q.shift();o.u=0;o.s=e.clone()}}else{o.g.rotation.y*=.92;if(o==foc||o==cheer){o.g.position.y=o.end.y+Math.abs(Math.sin(t*(o==cheer?6:3.4)))*(o==cheer?.6:.14);mv=true;if(o==cheer)o.g.rotation.y=t*3}else o.g.position.y=o.end.y}if(o.g.userData.ring)o.g.userData.ring.scale.setScalar(1+Math.sin(t*4)*.07)});
if(mv)R.shadowMap.needsUpdate=true;
const a=view.w/view.h,base=land?Math.max(29,44/a*1.02):Math.max(29,18.8/a);let D=base;want.set(0,.6,land?.6:.4);if(foc||cheer){const f=(cheer||foc).g.position;want.lerp(f,land?.42:.16);D*=land?.8:.97}
D*=1+Math.sin(t*.13)*.02;if(!dist)dist=D*1.25;dist+=(D-dist)*Math.min(1,s*1.4);tg.lerp(want,Math.min(1,s*1.6));const yaw=Math.sin(t*.11)*.1,pi=land?.36:.42;cp.set(Math.sin(yaw)*Math.cos(pi),Math.sin(pi),Math.cos(yaw)*Math.cos(pi)).multiplyScalar(dist).add(tg);cam.position.copy(cp);cam.lookAt(tg);
for(let i=0;i<N;i++){sp[i*3+1]-=s*(.9+(i%7)*.12);sp[i*3]+=Math.sin(t*.7+i)*s*.35;if(sp[i*3+1]<0)sp[i*3+1]=20}fl.geometry.attributes.position.needsUpdate=true;
smoke.forEach(m=>{const u=(t*.12+m.userData.o)%1;m.position.set(1.25+u*u*1.8+Math.sin(u*9)*.12,4.9+u*3.6,-.5);m.scale.setScalar(.5+u*2.2);m.material.opacity=.34*(1-u)*Math.min(1,u*8)});
R.render(sc,cam)}
function loop(now){if(!run)return;requestAnimationFrame(loop);const dt=now-t0;if(dt<27)return;t0=now;if(document.hidden)return;size();frame(now,dt);if(++cnt>25){slow=slow*.93+dt*.07;if(slow>48&&pr>1){pr=Math.max(1,pr-.35);cnt=0;slow=30}}}
R.compile(sc,cam);window.G3=G3;document.body.classList.add('g3');dispatchEvent(new Event('g3'));
