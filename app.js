{
// ===== UBAH DATA DI SINI =====
// Nomor WhatsApp format 628xxxx.
const nomorWA='6285820218107';
const kontak=[
 {nama:'WhatsApp',teks:'0858-2021-8107',url:'https://wa.me/'+nomorWA},
 {nama:'Email',teks:'bahrulfahmi591@gmail.com',url:'mailto:bahrulfahmi591@gmail.com'},
 {nama:'Instagram',teks:'@m.b_fahmi',url:'https://www.instagram.com/m.b_fahmi'},
 {nama:'TikTok',teks:'@rexmedia_',url:'https://www.tiktok.com/@rexmedia_'}
];
const jasa=['Website','Aplikasi web','Landing page','Video produk','Reels dan TikTok','Profil usaha'];
// ===== AKHIR DATA =====

const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
$('mq').innerHTML=[...jasa,...jasa,...jasa,...jasa].map(j=>`<span>${j}</span>`).join('');
$('kon').innerHTML=kontak.map(k=>`<li><span>${k.nama}</span><a href="${esc(k.url)}">${esc(k.teks)}</a></li>`).join('');

// Header: menyusut saat digulir, garis progres, penanda bagian aktif, menu ponsel
const tautan=[...$('lk').querySelectorAll('a')],bagian=tautan.map(a=>$(a.hash.slice(1)));
const tuju=a=>{$('ind').style.width=a?a.offsetWidth+'px':0;if(a)$('ind').style.transform=`translateX(${a.offsetLeft}px)`};
let aktif=null;
const gulir=()=>{const m=document.documentElement.scrollHeight-innerHeight,lewat=b=>b.getBoundingClientRect().top<innerHeight*.45;
 $('hdr').classList.toggle('on',scrollY>60);$('prg').style.transform=`scaleX(${m>0?scrollY/m:0})`;
 let n=-1;bagian.forEach((b,i)=>{if(lewat(b))n=i});if(n===2&&lewat($('brief')))n=-1;if(m-scrollY<4)n=bagian.length-1;
 const a=tautan[n]||null;if(a!==aktif){aktif=a;tautan.forEach(x=>x.classList.toggle('at',x===a));tuju(a)}};
addEventListener('scroll',gulir,{passive:true});addEventListener('resize',()=>{gulir();tuju(aktif)});gulir();
tautan.forEach(a=>a.onmouseenter=()=>tuju(a));$('lk').onmouseleave=()=>tuju(aktif);
const menu=v=>{$('lk').classList.toggle('open',v);$('mn').setAttribute('aria-expanded',v)};
$('mn').onclick=()=>menu(!$('lk').classList.contains('open'));
$('lk').onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
addEventListener('pointerdown',e=>{if(!$('hdr').contains(e.target))menu(false)});

if(!calm){
 // Tepi kartu menyala di dekat kursor
 const kartu=[...document.querySelectorAll('.bn>li')];
 document.querySelector('.bn').onpointermove=e=>kartu.forEach(k=>{const r=k.getBoundingClientRect();k.style.setProperty('--mx',e.clientX-r.left+'px');k.style.setProperty('--my',e.clientY-r.top+'px')});
 // Bingkai karya miring mengikuti kursor
 for(const a of document.querySelectorAll('.fr')){
  a.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=a.parentNode.getBoundingClientRect();a.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');a.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*12+'deg')};
  a.onpointerleave=()=>{a.style.removeProperty('--rx');a.style.removeProperty('--ry')}}
 // Tombol besar sedikit tertarik ke kursor
 for(const b of document.querySelectorAll('.row .btn,.pj .btn')){
  b.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.16}px ${(e.clientY-r.top-r.height/2)*.25}px`};
  b.onpointerleave=()=>b.style.translate=''}
 // Judul terurai seperti sandi lalu terbaca, sekali saja
 const huruf='01<>/{}[]#=+';
 const sandi=new IntersectionObserver(x=>x.forEach(({isIntersecting,target:h})=>{if(!isIntersecting)return;sandi.unobserve(h);
  const asli=h.textContent,t0=performance.now();h.setAttribute('aria-label',asli);h.style.minHeight=h.offsetHeight+'px';
  const jalan=n=>{const q=Math.min(1,(n-t0)/650);h.textContent=[...asli].map((c,i)=>c===' '||i/asli.length<q?c:huruf[Math.random()*huruf.length|0]).join('');if(q<1)requestAnimationFrame(jalan);else{h.textContent=asli;h.style.minHeight=''}};
  requestAnimationFrame(jalan)}),{threshold:.6});
 document.querySelectorAll('.sec h2').forEach(h=>sandi.observe(h));
}

// Perakit brief
const chip=(box,type,arr,on)=>$(box).innerHTML=arr.map((v,i)=>`<label><input type="${type}" name="${box}" id="${box}-${i}" value="${v}"${i===on?' checked':''}><span>${v}</span></label>`).join('');
chip('q1','checkbox',['Konten media sosial','Video promosi','Landing page','Website usaha','Aplikasi web'],3);
chip('q2','radio',['Menambah penjualan','Mengenalkan usaha','Meluncurkan produk','Memperbarui tampilan usaha'],0);
chip('q3','radio',['Secepatnya','Dalam sebulan','Tidak buru-buru'],1);
const pick=n=>[...document.querySelectorAll(`[name=${n}]:checked`)].map(x=>x.value).join(', ');
const data=()=>[['Nama',$('b-nama').value.trim()],['Usaha',$('b-usaha').value.trim()],['Kebutuhan',pick('q1')],['Tujuan',pick('q2')],['Target selesai',pick('q3')],['Catatan',$('b-cat').value.trim()]].filter(x=>x[1]);
const teks=()=>'Halo RexMedia, saya mau tanya soal proyek.\n\n'+data().map(x=>x.join(': ')).join('\n');
const upd=()=>{$('dl').innerHTML=data().map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');$('wa').href=`https://wa.me/${nomorWA}?text=${encodeURIComponent(teks())}`};
$('fm').oninput=upd;$('fm').onchange=upd;$('fm').onsubmit=e=>e.preventDefault();upd();
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(teks());$('ms').textContent='Pesan tersalin. Tempel di chat atau email.'}catch{$('ms').textContent='Tidak bisa menyalin otomatis. Pilih teksnya lalu salin manual.'}};
}
