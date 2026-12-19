// Pembuka 3D: laptop + ponsel. Posisi gulir p (0..1) menggerakkan semuanya.
// Kalau WebGL tidak ada, halaman tetap memakai gambar biasa.
(async()=>{
const sec=document.getElementById('hero'),cv=document.getElementById('gl');
const batal=s=>{sec.classList.remove('gl','diam');console.warn('Adegan 3D tidak dijalankan: '+s)};
if(!window.THREE)return batal('three.js gagal dimuat');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,T=THREE;
let R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return batal('WebGL tidak tersedia. '+e.message)}

// ---------- gambar layar ----------
const W=1265,H=720;
const muat=async n=>{const i=new Image();i.src=LAYAR[n];await i.decode();return i};
let absen,kids,absenHp,kidsHp;
try{[absen,kids,absenHp,kidsHp]=await Promise.all(['absenku','kidszona','absenku-hp','kidszona-hp'].map(n=>muat(n)))}catch(e){return batal('gambar gagal dibaca. '+e.message)}
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new T.CanvasTexture(c);t.anisotropy=R.capabilities.getMaxAnisotropy();return t};
const bulat=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const label=(g,t,c)=>{g.font='700 34px "Chakra Petch",sans-serif';const w=g.measureText(t).width+44;g.fillStyle=c;g.fillRect(W-w,H-62,w,62);g.fillStyle='#10131a';g.fillText(t,W-w+22,H-20)};
const bingkai=(g,c)=>{g.strokeStyle=c;g.lineWidth=6;g.strokeRect(3,3,W-6,H-6)};
try{await Promise.race([document.fonts.load('700 34px "Chakra Petch"'),new Promise(r=>setTimeout(r,800))])}catch{}
const rangka=tex(W,H,g=>{
 g.fillStyle='rgba(24,32,50,.86)';g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(127,178,255,.16)';g.lineWidth=1;for(let i=0;i<W;i+=40){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke()}for(let i=0;i<H;i+=40){g.beginPath();g.moveTo(0,i);g.lineTo(W,i);g.stroke()}
 g.save();g.scale(W/800,H/455);g.strokeStyle='#a9caff';g.lineWidth=2.6;
 const k=(x,y,w,h)=>g.strokeRect(x,y,w,h);
 [[10,9,780,40],[22,18,22,22],[688,17,94,24],[15,76,336,50],[15,133,325,52],[15,184,329,66],[15,351,138,35],[161,351,119,35],[432,146,150,95],[446,339,150,100],[570,106,222,58],[590,120,180,325],[600,225,155,145],[598,396,146,32]].forEach(a=>k(...a));
 g.stroke(new Path2D('M50 29h55M345 29h280M15 280h410M15 299h382M15 318h358M645 290a32 32 0 1 0 64 0a32 32 0 1 0-64 0'));g.restore();
 bingkai(g,'#7fb2ff');label(g,'Rangka','#7fb2ff')});
const kode=tex(W,H,g=>{
 g.fillStyle='rgba(16,19,26,.9)';g.fillRect(0,0,W,H);
 const L=[['<header ','class','="nav">'],['  <a ','class','="logo">AbsenKu</a>'],['</header>'],['<h1>','','Absen jujur. Gaji akurat.'],['  <mark>','','HR tenang.</mark>'],['</h1>'],['<button ','onclick','="absen()">'],['  Absen masuk'],['</button>'],['async function ','absen','() {'],['  const foto = await ','selfie','();'],['  const jarak = await ','cekGPS','();'],['  return ','simpan','({ foto, jarak });'],['}']];
 g.font='600 31px ui-monospace,Consolas,monospace';
 L.forEach((p,i)=>{let x=470;const y=64+i*43;g.fillStyle='#5d6880';g.fillText(i+1,400,y);p.forEach((s,j)=>{g.fillStyle=['#eef2fb','#ff9a4d','#9cc3ff'][j];g.fillText(s,x,y);x+=g.measureText(s).width})});
 bingkai(g,'#ff7a1a');label(g,'Kode','#ff7a1a')});
const desain=tex(W*2,H*2,g=>{g.scale(2,2);g.drawImage(absen,0,0,W,H);bingkai(g,'#fff');label(g,'Tampilan','#fff')});
const layarA=tex(W*2,H*2,g=>g.drawImage(absen,0,0,W*2,H*2)),layarB=tex(W*2,H*2,g=>g.drawImage(kids,0,0,W*2,H*2));
const layarHp=b=>tex(960,1920,g=>{g.imageSmoothingQuality='high';g.scale(2,2);bulat(g,0,0,480,960,62);g.clip();g.fillStyle='#fff6e8';g.fillRect(0,0,480,960);const h=480*b.height/b.width;g.drawImage(b,0,0,480,h);if(h<960)g.drawImage(b,0,b.height-4,b.width,4,0,h-1,480,961-h)});
const tuts=tex(1200,800,g=>{
 g.fillStyle='#12161f';bulat(g,70,40,1060,400,22);g.fill();
 for(let r=0;r<5;r++){const n=14,w=1030/n;for(let i=0;i<n;i++){if(r===4&&i>3&&i<9)continue;g.fillStyle='#2a3142';bulat(g,86+i*w,54+r*75,w-9,66,9);g.fill()}}
 g.fillStyle='#2a3142';bulat(g,86+4*1030/14,354,5*1030/14-9,66,9);g.fill();
 g.fillStyle='#ff7a1a';bulat(g,86+13*1030/14,54,1030/14-9,66,9);g.fill();
 g.strokeStyle='#59637a';g.lineWidth=3;bulat(g,400,480,400,270,20);g.stroke()});
[rangka,kode,desain,tuts].forEach(t=>t.encoding=T.sRGBEncoding);

// ---------- panggung ----------
R.outputEncoding=T.sRGBEncoding;
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,80);
S.fog=new T.Fog(0x10131a,9,24);
const env=new T.Scene();env.add(new T.Mesh(new T.BoxGeometry(20,20,20),new T.MeshBasicMaterial({color:0x1a2130,side:T.BackSide})));
[[0,9,0,12,.2,5,0xffffff],[-9,3,3,.2,7,5,0x9cc3ff],[9,2,2,.2,6,4,0xffb27a],[0,3,9,9,3,.2,0xdfe8ff]].forEach(([x,y,z,w,h,d,c])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);env.add(m)});
S.environment=new T.PMREMGenerator(R).fromScene(env,.03).texture;
const kunci=new T.DirectionalLight(0xffffff,1.1);kunci.position.set(-3,6,5);S.add(kunci);
const tepi=new T.PointLight(0xff7a1a,14,14,2);tepi.position.set(4.5,2.5,-2.5);S.add(tepi);
const biru=new T.PointLight(0x5c9bff,12,14,2);biru.position.set(-4.5,2,-2);S.add(biru);

const papan=(w,h,d,r,m)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:10});g.translate(0,0,-d/2);return new T.Mesh(g,m)};
const logam=new T.MeshStandardMaterial({color:0x8a94a8,metalness:.85,roughness:.32}),hitam=new T.MeshStandardMaterial({color:0x0a0c11,metalness:.4,roughness:.3});
const bidang=(w,h,m)=>new T.Mesh(new T.PlaneGeometry(w,h),m);

// laptop
const dunia=new T.Group();S.add(dunia);
const alas=papan(3.36,2.24,.07,.13,logam);alas.rotation.x=-Math.PI/2;dunia.add(alas);
const kb=bidang(3.2,2.13,new T.MeshStandardMaterial({map:tuts,transparent:true,metalness:.2,roughness:.6}));kb.rotation.x=-Math.PI/2;kb.position.y=.052;dunia.add(kb);
const tutup=new T.Group();tutup.position.set(0,.06,-1.1);dunia.add(tutup);
const badan=papan(3.36,2,.04,.13,logam);badan.position.set(0,1.02,-.02);tutup.add(badan);
const bezel=papan(3.3,1.94,.008,.11,hitam);bezel.position.set(0,1.02,.016);tutup.add(bezel);
const LW=3.14,LH=LW*H/W;
const layar=new T.ShaderMaterial({uniforms:{a:{value:layarA},b:{value:layarB},m:{value:0},n:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D a,b;uniform float m,n;varying vec2 v;void main(){float q=m*1.2-.1;vec4 c=mix(texture2D(a,v),texture2D(b,v),step(v.x,q));float g=exp(-abs(v.x-q)*38.)*step(.001,m)*step(m,.999);c.rgb+=g*vec3(1.,.55,.2);gl_FragColor=vec4(c.rgb*n,1.);}'});
const kaca=bidang(LW,LH,layar);kaca.position.set(0,1.03,.037);tutup.add(kaca);

// lapisan yang terurai
const lapis=[desain,kode,rangka].map((t,i)=>{const m=bidang(LW,LH,new T.MeshBasicMaterial({map:t,transparent:true,side:T.DoubleSide,depthWrite:false,fog:false}));m.position.set(0,1.03,.04);m.renderOrder=i+2;tutup.add(m);return m});

// ponsel
const hp=b=>{const g=new T.Group();g.add(papan(.9,1.8,.07,.14,logam));const z=papan(.87,1.77,.006,.13,hitam);z.position.z=.05;g.add(z);
 const s=bidang(.82,1.64,new T.ShaderMaterial({transparent:true,uniforms:{a:{value:layarHp(b)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D a;varying vec2 v;void main(){gl_FragColor=texture2D(a,v);}'}));s.position.z=.07;g.add(s);dunia.add(g);return g};
const hp1=hp(absenHp),hp2=hp(kidsHp);

// lantai, kurir cahaya, debu
const lantai=new T.GridHelper(60,75,0x141a27,0x0d121c);lantai.position.y=-.75;S.add(lantai);
const kurir=Array.from({length:14},(_,i)=>{const x=i%2,m=new T.Mesh(new T.BoxGeometry(x?.9:.03,.02,x?.03:.9),new T.MeshBasicMaterial({color:i%3?0x7fb2ff:0xff7a1a}));m.userData={x,l:(Math.round(Math.random()*24)-12)*.8,o:Math.random()*30,v:2+Math.random()*3};m.position.y=-.74;S.add(m);return m});
const N=420,ps=new Float32Array(N*3);for(let i=0;i<N;i++){ps[i*3]=(Math.random()-.5)*18;ps[i*3+1]=Math.random()*7-1;ps[i*3+2]=(Math.random()-.5)*14-1}
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(ps,3));
const debu=new T.Points(dg,new T.PointsMaterial({color:0x9cc3ff,size:.028,transparent:true,opacity:.7}));S.add(debu);

// ---------- gerak ----------
let w=0,h=0,jauh=8,lebar=true,vis=true,mx=0,my=0,cx=0,cy=0,ps0=0,mulai=0,mutu=1,lalu=0,jml=0,n=0;
const ukur=()=>{const b=cv.parentNode.getBoundingClientRect();w=b.width;h=b.height;if(!w||!h)return;lebar=w>900;
 R.setPixelRatio(Math.max(1,Math.min(Math.max(devicePixelRatio,1.5),1.75)*mutu));R.setSize(w,h,false);cam.aspect=w/h;
 cam.setViewOffset(w,h,lebar?-w*.2:0,lebar?-h*.03:-h*.13,w,h);
 const t=Math.tan(Math.PI/12)*2;jauh=Math.max((lebar?5:4.5)/(t*cam.aspect*(lebar?.62:.96)),3.6/(t*(lebar?.72:.5)));S.fog.near=jauh*1.36+2.5;S.fog.far=jauh*1.36+17;cam.updateProjectionMatrix()};
const hint=document.querySelector('.hint'),fase=[...document.querySelectorAll('.fs')];
const gambar=now=>{
 const b=sec.getBoundingClientRect(),tuju=calm?0:Math.min(1,Math.max(0,-b.top/Math.max(1,b.height-innerHeight)));
 ps0+=(tuju-ps0)*.12;if(Math.abs(tuju-ps0)<.0005)ps0=tuju;const p=ps0,s=now/1000;
 const e=(a,b)=>{const x=Math.min(1,Math.max(0,(p-a)/(b-a)));return x*x*(3-2*x)};
 cx+=(mx-cx)*.06;cy+=(my-cy)*.06;
 const urai=e(.16,.4)-e(.6,.76),akhir=e(.68,.88),buka=calm?1:1-Math.pow(1-Math.min(1,(now-mulai)/1500),3);
 dunia.rotation.y=-.42-.66*urai+.42*akhir+cx*.16;dunia.rotation.x=.1+.06*urai+cy*.07;
 dunia.position.x=.6*urai;dunia.position.y=-.35+(calm?0:Math.sin(s*.9)*.05);
 tutup.rotation.x=1.15-1.4*buka+.14*urai;
 layar.uniforms.m.value=e(.68,.84);layar.uniforms.n.value=Math.min(1,buka*1.3-.2)*(1-.72*urai);
 lapis.forEach((m,i)=>{m.position.z=.05+urai*(.75+i*1.02);m.material.opacity=Math.min(1,urai*2.2);m.visible=urai>.005});
 const g1=buka*(1-urai);hp1.position.set(2-.2*akhir+2.4*urai,.82-1.2*urai,1.15);hp1.rotation.set(-.06,-.2+Math.sin(s*.7)*.06-urai,.03);hp1.scale.setScalar(Math.max(.001,g1*(1-.12*akhir)));
 hp2.position.set(-1.8-2*(1-akhir),.82,1.1);hp2.rotation.set(-.06,.28+Math.sin(s*.7+1)*.06,-.03);hp2.scale.setScalar(Math.max(.001,akhir*.88));
 kurir.forEach(m=>{const u=m.userData,q=((s*u.v+u.o)%30)-15;u.x?m.position.set(q,-.74,u.l):m.position.set(u.l,-.74,q)});
 debu.rotation.y=s*.012;
 const d=jauh*(1+.34*urai+(lebar?.36:.12)*akhir);cam.position.set(0,1.05+.25*d/8+.3*urai,d);cam.lookAt(0,.55,0);
 const o=[1-e(.1,.18),e(.22,.32)-e(.56,.64),e(.72,.82)];
 fase.forEach((f,i)=>{f.style.opacity=o[i];f.style.transform=`translateY(${(1-o[i])*(i&&p<[0,.4,.9][i]?34:-34)}px)`;f.style.visibility=o[i]>.02?'visible':'hidden'});
 hint.style.opacity=1-e(.02,.07);
 R.render(S,cam)};
// Perangkat lambat: resolusi adegan turun bertahap sampai gerakannya lancar.
const putar=now=>{const dt=now-lalu;lalu=now;
 if(vis){gambar(now);if(now-mulai>1500&&dt<200){jml+=dt;if(++n===40){if(jml/n>22&&mutu>.56){mutu-=.15;ukur();gambar(now)}jml=n=0}}}
 requestAnimationFrame(putar)};
sec.classList.add('gl');ukur();
new ResizeObserver(()=>{ukur();if(calm)gambar(performance.now())}).observe(cv.parentNode);
new IntersectionObserver(x=>vis=x[0].isIntersecting).observe(sec);
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}});
mulai=performance.now();
cv.classList.add('siap');
if(calm){sec.classList.add('diam');ukur();gambar(mulai)}else requestAnimationFrame(putar);
})();
