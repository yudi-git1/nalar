
(function(){
'use strict';
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SH=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const XP={level:20,exam:50},KEYS=['intro','level1','level2','level3','level4','level5'],asset=p=>window.nalarAsset(p);
/* ===== Energi Nalar (WDD 5.7): 10 otak, +1 per 30 menit, Plus = ∞, tidak mengunci Jalur ===== */
const EMAX=10;
function eShow(){const state=window.nalarData.getEnergyStatus(),v=state.isPlus?'∞':state.energy;['topEnergyText','lpEn'].forEach(i=>{const e=$(i);if(e)e.textContent=v});const fill=$('topEnergyFill');if(fill)fill.style.height=(state.isPlus?100:state.energy/EMAX*100)+'%';const b=$('lpBrain');if(b){b.classList.toggle('is-empty',!state.isPlus&&state.energy<1);b.setAttribute('aria-label','Energi otak: '+v)}}
function eTick(){eShow();window.dispatchEvent(new Event('nalar:energy-change'))}
function eLose(){try{window.nalarData.spendEnergy();eShow();window.dispatchEvent(new Event('nalar:energy-change'))}catch(error){console.error('Energi belum dapat disimpan.',error);window.showToast('Energi belum dapat disimpan di perangkat ini.')}}
function syncStats(){const e=$('profileLevelsDone');if(e)e.textContent=[...completedLearningSteps].filter(k=>!/:exam/.test(k)).length}
/* ===== Animasi otak (dari logo-otak.html): retak -> belah -> pecah ===== */
function brainOf(svg){
 const q=s=>svg.querySelector(s),CX=648,CY=590,END=3.2,BOOM=1.9;
 const st=q('.nb-stage'),ut=q('.nb-utuh'),rt=q('.nb-retak'),bl=q('.nb-belah'),pc=q('.nb-pecah'),gl=q('.nb-gel'),pk=q('.nb-percik');
 const hv=[...svg.querySelectorAll('.nb-h')],kp=[...svg.querySelectorAll('.nb-k')];
 const sp=Array.from({length:18},(_,i)=>{const c=document.createElementNS(NS,'path');c.setAttribute('d','M0-26Q5-5 26 0Q5 5 0 26Q-5 5-26 0Q-5-5 0-26Z');c.setAttribute('fill',i%2?'#e24376':'#fc83a6');pk.appendChild(c);return c});
 const cl=v=>Math.max(0,Math.min(1,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,3),back=x=>1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
 const sc=(a,b)=>`translate(${CX} ${CY}) scale(${a} ${b}) translate(${-CX} ${-CY})`,sh=(e,v)=>e.setAttribute('opacity',v);
 function render(t){
  const a=sg(t,.15,.55),sq=Math.sin(a*Math.PI)*.07,cr=sg(t,.5,.85),spl=back(sg(t,.85,1.15));
  sh(ut,t<.85?1:0);sh(rt,t>=.5&&t<.85?1:0);rt.setAttribute('stroke-dashoffset',1-out(cr));sh(bl,t>=.85&&t<BOOM?1:0);
  hv.forEach((h,i)=>{const s=i?1:-1;h.setAttribute('transform',`translate(${s*(-18+18*spl)} 0) rotate(${s*2*Math.sin(Math.PI*sg(t,.85,1.3))} 648 1030)`)});
  const k=sg(t,1.15,BOOM),amp=t<BOOM?k*k*24:0,dx=Math.sin(t*75)*amp,dy=Math.cos(t*61)*amp*.35,gr=t<BOOM?1+k*.06:1,pop=t>=.5&&t<.85?Math.sin(cr*Math.PI)*.035:0;
  st.setAttribute('transform',`translate(${dx} ${dy}) ${sc((1+sq+pop)*gr,(1-sq+pop)*gr)}`);
  const bu=sg(t,BOOM,BOOM+.5),fd=sg(t,2.45,END);sh(pc,t>=BOOM?1:0);
  kp.forEach((g,i)=>{const d=g.dataset,x=+d.x,y=+d.y,m=-.3+.3*back(bu)+fd*.22,rot=(i%2?1:-1)*(bu*5+fd*35),s=1-out(fd)*.85;
   g.setAttribute('transform',`translate(${x*m} ${y*m+fd*fd*90}) translate(${d.cx} ${d.cy}) rotate(${rot}) scale(${s}) translate(${-d.cx} ${-d.cy})`);sh(g,1-fd*fd)});
  const w=sg(t,BOOM,BOOM+.55);gl.setAttribute('r',120+out(w)*500);gl.setAttribute('stroke-width',60*(1-w));sh(gl,w>0&&w<1?1-w:0);
  const u=sg(t,BOOM,BOOM+1);
  sp.forEach((c,i)=>{const ang=i/sp.length*Math.PI*2+.2,r=150+out(u)*(400+(i%3)*70),s=Math.sin(u*Math.PI)*(1+(i%3)*.4);
   c.setAttribute('transform',`translate(${CX+Math.cos(ang)*r} ${CY+Math.sin(ang)*r+u*u*60}) rotate(${u*180}) scale(${s})`);sh(c,u>0&&u<1?1:0)});
 }
 let raf=0,T=0;
 function go(a,b,sec){cancelAnimationFrame(raf);return new Promise(ok=>{if(reduce){T=b;render(b);return ok()}let s;const f=n=>{s??=n;const u=cl((n-s)/1000/sec);T=a+(b-a)*u;render(T);if(u<1)raf=requestAnimationFrame(f);else ok()};raf=requestAnimationFrame(f)})}
 return{set(t){cancelAnimationFrame(raf);T=t;render(t)},crack:()=>go(0,.84,.85),heal:()=>go(T,.15,.5),shatter:()=>go(T,END,2.3)};
}
/* ===== Konten: soal lama quizBank dipakai sebagai soal pertama, soal baru melengkapi ===== */
const SEED=[
{n:'Kenalan dengan klaim',d:'Membedakan klaim dari pertanyaan dan perintah.',sk:'Mengenali klaim',
rd:'Klaim adalah pernyataan yang menyatakan sesuatu itu benar. Pertanyaan, ajakan, dan perintah bukan klaim. Klaim bisa benar atau salah, karena itu perlu diperiksa.',
q:[{t:'c',q:'Mana yang merupakan klaim?',o:['Kereta berangkat jam berapa?','Kereta itu berangkat pukul 07.00.','Tolong tutup pintunya.'],a:1,e:'Hanya kalimat ini yang menyatakan sesuatu yang bisa benar atau salah. Pertanyaan dan perintah tidak.'},
{t:'c',x:'“Teh hijau mencegah semua penyakit. Terbukti!”',q:'Apa klaim utama dalam pesan ini?',o:['Teh hijau mencegah semua penyakit','Teh hijau enak diminum','Pesan ini memakai tanda seru'],a:0,e:'Klaim utamanya adalah manfaat teh hijau. Kata “terbukti” belum otomatis berarti ada buktinya.'},
{t:'m',q:'Tandai semua kalimat yang berisi klaim.',o:['Perpustakaan buka sampai pukul 16.00.','Apakah kamu sudah makan?','Hujan turun sejak pagi tadi.','Mari berangkat bersama.'],a:[0,2],e:'Dua kalimat itu menyatakan sesuatu yang bisa dicek. Pertanyaan dan ajakan bukan klaim.'},
{t:'p',q:'Pasangkan istilah dengan artinya.',o:[['Klaim','Pernyataan yang diajukan sebagai benar'],['Bukti','Hal yang mendukung atau melemahkan klaim'],['Sumber','Asal informasi diperoleh']],e:'Klaim, bukti, dan sumber selalu dipisahkan saat menilai informasi.'}]},
{n:'Fakta atau opini?',d:'Memisahkan hal yang bisa dicek dari penilaian pribadi.',sk:'Membedakan fakta dan opini',
rd:'Fakta bisa dicek dengan bukti atau data. Opini adalah penilaian, selera, atau harapan seseorang, jadi tidak bisa dibuktikan dengan cara yang sama.',
q:[{t:'c',q:'Mana yang fakta?',o:['Film itu membosankan.','Film itu berdurasi 120 menit.','Film itu pasti menang penghargaan.'],a:1,e:'Durasi bisa dicek dari sumber resmi. “Membosankan” adalah penilaian, dan “pasti menang” adalah dugaan.'},
{t:'c',x:'“Kota ini terlalu bising.”',q:'Kalimat ini termasuk apa?',o:['Fakta','Opini'],a:1,e:'“Terlalu bising” bergantung pada penilaian orang. Fakta akan menyebut ukuran, misalnya tingkat kebisingan dalam desibel.'},
{t:'m',q:'Tandai semua kalimat yang bisa dicek sebagai fakta.',o:['Jembatan itu panjangnya 400 meter.','Jembatan itu paling indah di kota.','Jembatan itu dibuka pada 2019.','Semua orang harus melewati jembatan itu.'],a:[0,2],e:'Panjang dan tahun pembukaan bisa dicek lewat data resmi. “Paling indah” dan “harus” adalah penilaian.'},
{t:'c',q:'Mana yang opini?',o:['Aplikasi itu diunduh sejuta kali.','Aplikasi itu desainnya cantik.','Aplikasi itu dirilis tahun lalu.'],a:1,e:'Cantik atau tidak adalah selera. Jumlah unduhan dan waktu rilis bisa dicek.'}]},
{n:'Bagaimana cara mengeceknya?',d:'Memilih cara dan sumber yang tepat untuk memeriksa klaim.',sk:'Memilih cara memeriksa',
rd:'Sebelum bertanya “benar atau salah?”, tanyakan “bagaimana cara mengeceknya?”. Cari sumber asli, data resmi, atau pemeriksa fakta yang transparan, bukan jumlah orang yang membagikannya.',
q:[{t:'c',q:'Klaim: “Hujan deras turun di Kota A kemarin.” Cara cek yang paling tepat?',o:['Menanyakan teman yang melihat status orang','Melihat data pengamatan cuaca dari lembaga resmi','Menghitung berapa kali kabar itu dibagikan'],a:1,e:'Data dari lembaga berwenang lebih bisa dipertanggungjawabkan daripada kabar yang beredar atau jumlah bagikan.'},
{t:'c',x:'Foto banjir viral tanpa keterangan tempat dan tanggal.',q:'Langkah pertama yang paling tepat?',o:['Membagikannya agar orang waspada','Menelusuri asal foto dan tanggal aslinya','Percaya karena banyak yang berkomentar'],a:1,e:'Foto lama sering dipakai ulang dengan keterangan baru. Cek asal dan tanggalnya sebelum percaya atau menyebarkan.'},
{t:'m',q:'Pilih semua sumber yang kuat untuk mengecek angka jumlah penduduk.',o:['Rilis resmi badan statistik','Unggahan anonim di media sosial','Laporan lembaga yang menjelaskan metodenya','Pesan berantai tanpa sumber'],a:[0,2],e:'Sumber yang berwenang dan terbuka tentang metodenya bisa diperiksa ulang. Unggahan anonim dan pesan tanpa sumber tidak.'},
{t:'p',q:'Pasangkan klaim dengan sumber cek yang cocok.',o:[['Prakiraan cuaca besok','Lembaga meteorologi'],['Isi sebuah peraturan','Teks resmi peraturan'],['Kabar viral mencurigakan','Situs pemeriksa fakta']],e:'Pilih sumber yang memang berwenang atau transparan untuk jenis klaimnya.'}]},
{n:'Bisa dicek bukan berarti benar',d:'Memahami bahwa klaim yang bisa dicek belum tentu benar.',sk:'Menimbang hasil pengecekan',
rd:'Klaim yang bisa dicek belum tentu benar. Setelah dicek, hasilnya bisa benar, salah, atau belum cukup bukti. “Belum cukup bukti” adalah kesimpulan yang sah.',
q:[{t:'c',x:'“Setiap orang yang minum jus ini sembuh dalam sehari.”',q:'Bagaimana kedudukan klaim ini?',o:['Fakta, karena bisa dicek','Bisa dicek, tapi belum tentu benar','Opini, karena memakai kata “sembuh”'],a:1,e:'Klaim ini bisa diuji, tetapi hasil pengujiannya bisa saja menunjukkan klaimnya salah.'},
{t:'c',x:'“Kota B adalah kota terpadat di negeri ini.”',q:'Langkah berikutnya yang tepat?',o:['Menganggapnya benar karena terdengar masuk akal','Mencari data kepadatan penduduk lalu membandingkan antarkota','Menganggapnya opini karena ada kata “terpadat”'],a:1,e:'“Terpadat” bisa diukur dengan data, jadi klaim ini perlu dicek dengan membandingkan angkanya.'},
{t:'c',q:'Hasil cek: tidak ada data yang mendukung ataupun membantah klaim. Kesimpulan paling tepat?',o:['Klaim itu benar','Klaim itu salah','Belum cukup bukti'],a:2,e:'Informasi yang buktinya belum cukup tidak boleh dipaksa menjadi benar atau salah.'},
{t:'p',q:'Pasangkan hasil pengecekan dengan artinya.',o:[['Terbukti benar','Bukti kuat mendukung klaim'],['Terbukti salah','Bukti kuat membantah klaim'],['Belum cukup bukti','Bukti belum memadai untuk menyimpulkan']],e:'Tiga hasil ini yang paling sering muncul saat memeriksa sebuah klaim.'}]},
{n:'Opini yang menyamar sebagai fakta',d:'Mengenali opini yang dibungkus kata-kata yang terdengar pasti.',sk:'Mengenali opini berkedok fakta',
rd:'Opini bisa terdengar seperti fakta lewat kata yang terdengar pasti, seperti “jelas”, “semua orang tahu”, atau “terbukti”. Tanyakan: adakah data atau sumber yang bisa ditunjuk?',
q:[{t:'c',x:'“Semua orang tahu aplikasi X paling aman.”',q:'Mengapa kalimat ini meragukan?',o:['Karena menyebut sebuah aplikasi','Karena memakai “semua orang tahu” tanpa data atau sumber','Karena kalimatnya pendek'],a:1,e:'“Semua orang tahu” hanya terdengar pasti. Tidak ada data atau sumber yang bisa dicek.'},
{t:'c',q:'Mana yang opini yang menyamar sebagai fakta?',o:['Survei sekolah pada Maret menemukan 6 dari 10 siswa puas.','Jelas sekali, kampanye hemat air di sekolah itu gagal total.','Kampanye hemat air dimulai bulan lalu.'],a:1,e:'“Jelas sekali” dan “gagal total” adalah penilaian tanpa ukuran. Dua kalimat lain menunjuk hal yang bisa dicek.'},
{t:'m',x:'“Jelas sekali, produk ini terbukti terbaik dan semua orang setuju.”',q:'Tandai frasa yang membuat opini terdengar seperti fakta.',o:['Jelas sekali','terbukti terbaik','semua orang setuju','produk ini'],a:[0,1,2],e:'Ketiga frasa itu terdengar pasti, tetapi tidak menunjuk data atau sumber. “Produk ini” hanya menyebut objek.'},
{t:'c',x:'“Terbukti ampuh!” tertulis di sebuah iklan.',q:'Pertanyaan apa yang paling tepat diajukan?',o:['Terbukti oleh siapa, dengan data apa?','Berapa banyak orang yang menyukai iklannya?','Siapa artis yang membintanginya?'],a:0,e:'Kata “terbukti” hanya berarti jika ada pihak dan data yang bisa diperiksa.'}]},
{n:'Campuran dan alasan',d:'Menggabungkan semua yang sudah dipelajari di Bab 1.',sk:'Menilai klaim secara utuh',
q:[{t:'m',x:'“HEBOH! Rebusan daun ajaib hilangkan semua penyakit. Terbukti! Sebarkan ke 10 grup sebelum jam 12!”',q:'Pilih semua tanda yang perlu dicek lebih dulu.',o:['Klaim “hilangkan semua penyakit”','Kata “terbukti” tanpa sumber','Desakan menyebarkan sebelum jam 12','Pesan ditulis dengan huruf kapital'],a:[0,1,2],e:'Klaim berlebihan, “terbukti” tanpa sumber, dan desakan buru-buru adalah tanda untuk memeriksa dulu. Huruf kapital saja belum menunjukkan pesan itu salah.'},
{t:'c',q:'Urutan langkah mana yang paling masuk akal?',o:['Bagikan dulu, cek belakangan','Temukan klaimnya, cek sumber dan buktinya, baru simpulkan','Lihat jumlah bagikan, lalu percaya'],a:1,e:'Memeriksa dulu baru menyimpulkan mencegah kita ikut menyebarkan informasi yang keliru.'},
{t:'p',q:'Pasangkan kalimat dengan jenisnya.',o:[['Pameran dibuka pukul 09.00','Fakta yang bisa dicek'],['Pameran itu membosankan','Opini'],['Pameran itu pasti ramai besok','Dugaan yang belum bisa dicek']],e:'Waktu buka bisa dicek, “membosankan” adalah penilaian, dan “pasti ramai besok” baru dugaan.'},
{t:'c',q:'Buktinya baru sedikit dan belum cukup kuat. Sikap yang paling tepat?',o:['Menganggapnya benar','Menyimpulkan sementara dan mencari bukti tambahan','Membagikannya agar tidak ketinggalan'],a:1,e:'Kesimpulan boleh sementara, asal jujur tentang keterbatasan buktinya.'}]}
];
SEED[0].q.splice(1,1);SEED[1].q.splice(0,1);SEED[2].q.splice(0,1); /* kembar dengan quizBank */
const LEGE={intro:'Klaim adalah bagian yang menyatakan sesuatu seolah-olah benar. Cara pesan diterima bukan klaim.',
level1:'Suhu didih air bisa diuji dan diverifikasi. “Cara terbaik memulai hari” adalah penilaian pribadi.',
level2:'Klaim viral perlu dilacak ke sumber aslinya, bukan dinilai dari seberapa banyak orang membagikannya.',
level3:'Persentase tanpa jumlah peserta dan cara pengukuran belum bisa dinilai, jadi klaimnya perlu dicek lebih lanjut.'};
const ctx=key=>{const ch=learningChapters.find(c=>c.id===activeChapterId)||learningChapters[0],exam=!!ch.exam&&ch.exam.quizKey===key;return{ch,exam,i:exam?-1:ch.levels.findIndex(l=>l.quizKey===key)}};
const qsOf=i=>{const k=KEYS[i],b=quizBank[k],o=[];if(b)o.push({t:'c',q:b.question,o:b.options.map(x=>x.text),a:b.options.findIndex(x=>x.ok),h:b.hint,e:LEGE[k]});return o.concat(SEED[i].q)};
const hintOf=q=>{if(q.h)return q.h;const r=SEED[q.k].rd;return r?r.split('. ')[0].replace(/\.$/,'')+'.':''};
/* ===== Pemutar Level ===== */
let brain,CT,KEY,ex,Q,p,tot,res,first,redo,sel,lock,mode,pz,a1,a2,ms,cr=0,energyOn;
function openSheet(key){const c=ctx(key),ci=KEYS.indexOf(key);if(!c.exam&&ci<0)return;
 const done=completedLearningSteps.has(c.ch.id+':'+key),sd=SEED[ci],n=c.exam?12:qsOf(ci).length,tt=c.exam?c.ch.examTitle:c.ch.levels[c.i].title,energy=window.nalarData.getEnergyStatus();
 const en=c.exam?'Ujian tidak memakai energi.':done?'Latihan ulang: bebas energi.':energy.isPlus?'NALAR Plus: energi unlimited.':energy.energy>0?'Jawaban salah yang dikunci mengurangi 1 otak (sisa '+energy.energy+').':'Energi habis, kamu tetap bisa belajar.';
 $('lpSh').innerHTML=`<div class="lp-sr"><img src="${asset('/assets/blue-owl-mascot.svg')}" alt="" width="64" height="64"><div><small>${c.exam?'Ujian Bab '+c.ch.id:'Bab '+c.ch.id+' · Level '+(c.i+1)}</small><h3>${tt}</h3></div></div><p>${c.exam?'Campuran seluruh materi Bab '+c.ch.id+', tanpa petunjuk. Lulus jika benar minimal 10 dari 12 soal.':sd.d}</p><p class="lp-mt">${n} soal${!c.exam&&sd.rd?' · 1 Kartu Baca':''} · ${done?'tanpa XP':'+'+(c.exam?XP.exam:XP.level)+' XP'}</p><p class="lp-mt">${en}</p><button type="button" class="lp-btn" id="lpStart">MULAI</button>`;
 $('lpSh').dataset.key=key;$('lpSheet').hidden=false;$('lpStart').focus()}
function start(key){const c=ctx(key),ci=KEYS.indexOf(key);CT=c;KEY=key;ex=c.exam;
 energyOn=!ex&&!completedLearningSteps.has(c.ch.id+':'+key);
 const qs=ex?SH(KEYS.flatMap((k,i)=>qsOf(i).map(q=>({...q,k:i})))).slice(0,12):qsOf(ci).map(q=>({...q,k:ci}));
 Q=[...(!ex&&SEED[ci].rd?[{t:'r',e:SEED[ci].rd,k:ci}]:[]),...qs];p=0;tot=qs.length;res=first=0;redo=[];cr=0;
 activeLearningStep={chapterId:c.ch.id,key:key};
 $('lpSheet').hidden=true;$('lpPlayer').hidden=false;document.documentElement.style.overflow='hidden';
 brain.set(0);eTick();show()}
function show(){const q=Q[p];sel=q.t=='m'?[]:-1;lock=false;q.n=0;
 $('lpBar').style.width=res/tot*100+'%';$('lpCt').textContent=q.t=='r'?'':`${Math.min(res+1,tot)} dari ${tot}`;
 let b;
 if(q.t=='r')b=`<div class="lp-rc"><img src="${asset('/assets/mascot-reading.svg')}" alt="" width="96"><small>Kartu Baca</small><p>${q.e}</p></div>`;
 else{const h=!ex&&appSettings.learningMode==='guided'?hintOf(q):'';
  b=`<h2 class="lp-q">${q.q}</h2>`+(q.x?`<div class="lp-st"><span>Contoh buatan</span>${q.x}</div>`:'')+(h?`<p class="lp-hint"><b>Petunjuk:</b> ${h}</p>`:'');
  if(q.t=='p'){const n=[...q.o.keys()];a1=a2=-1;ms=0;
   b+='<div class="lp-pr">'+['l','r'].map((s,c)=>'<div>'+SH(n).map(k=>`<button type="button" class="lp-op" data-s="${s}" data-k="${k}">${q.o[k][c]}</button>`).join('')+'</div>').join('')+'</div>'}
  else b+=SH([...q.o.keys()]).map((k,n)=>`<button type="button" class="lp-op" data-k="${k}"><span class="lp-k">${q.t=='m'?'':n+1}</span>${q.o[k]}</button>`).join('')}
 $('lpBody').innerHTML=b;$('lpBody').scrollTop=0;foot()}
function foot(){const q=Q[p],g=$('lpGo');mode='check';$('lpFt').className='lp-ft';$('lpFb').innerHTML='';
 g.className='lp-btn';g.disabled=!(q.t=='r'||(q.t=='m'?sel.length:q.t=='c'&&sel>=0));g.textContent=q.t=='r'?'LANJUT':ex?'JAWAB':'PERIKSA'}
function fb(k,t,x,b,c){$('lpFt').className='lp-ft '+k;$('lpFb').innerHTML=`<b>${t}</b><p>${x}</p>`;const g=$('lpGo');g.className='lp-btn '+c;g.disabled=false;g.textContent=b}
function mark(q,rev){document.querySelectorAll('#lpBody .lp-op').forEach(x=>{const k=+x.dataset.k,c=q.t=='m'?q.a.includes(k):k==q.a,m=q.t=='m'?sel.includes(k):k==sel;x.classList.remove('sel');if(rev&&c)x.classList.add('ok');else if(m&&!c)x.classList.add('no','off')})}
function respawn(){const b=$('lpBrainSvg');brain.set(0);b.classList.remove('pop');void b.getBoundingClientRect();b.classList.add('pop')}
function pair(o,q){if(o.classList.contains('ok'))return;const s=o.dataset.s;
 document.querySelectorAll(`#lpBody .lp-op[data-s="${s}"]`).forEach(x=>x.classList.remove('sel'));o.classList.add('sel');
 if(s=='l')a1=+o.dataset.k;else a2=+o.dataset.k;
 if(a1<0||a2<0)return;const sl=document.querySelectorAll('#lpBody .lp-op.sel');
 if(a1==a2){sl.forEach(x=>x.className='lp-op ok');ms++;a1=a2=-1;if(ms==q.o.length)verdict(true)}
 else{window.nalarSfx?.play('wrong');lock=true;sl.forEach(x=>x.classList.add('no'));setTimeout(()=>{sl.forEach(x=>x.className='lp-op');a1=a2=-1;lock=false},700)}}
function verdict(ok){const q=Q[p];lock=true;window.nalarSfx?.play(ok?'correct':'wrong');
 if(ex){res++;if(ok)first++;else redo.push(q);p++;return p<Q.length?show():end()}
 const r=q.r|0;q.n++;
 if(!ok&&q.t!='p'&&!r&&q.n==1){ /* salah pertama: otak retak, boleh coba lagi */
  if(energyOn&&!window.nalarData.getEnergyStatus().isPlus&&window.nalarData.getEnergyStatus().energy>0&&!cr){cr=1;brain.crack()}
  if(q.t=='c')mark(q,0);
  fb('no','Belum tepat',(hintOf(q)?'Petunjuk: '+hintOf(q)+' ':'')+'Coba sekali lagi.','COBA LAGI','r');mode='retry';return}
 if(ok){res++;if(!r&&q.n==1)first++;if(cr){cr=0;brain.heal()}}
 else{if(cr){cr=0;eLose();brain.shatter().then(respawn)} /* salah terkunci: otak pecah, energi -1 */
  if(r<2)Q.push({...q,r:r+1});else{res++;redo.push(q)}}
 mark(q,1);
 const ans=q.t=='c'?q.o[q.a]:q.t=='m'?q.a.map(k=>q.o[k]).join('; '):'';
 fb(ok?'ok':'no',ok?'Tepat!':'Belum tepat',(ok||!ans?'':'Jawaban yang tepat: '+ans+'. ')+q.e,'LANJUT',ok?'g':'r');
 $('lpBar').style.width=res/tot*100+'%';mode='next'}
function end(){const n=ex?12:tot,id=CT.ch.id,pk=id+':'+KEY,wasComplete=completedLearningSteps.has(pk),wasPassed=passedChapterExams.has(id),activityDate=getLocalDateKey(new Date());let xp=0,dirty=false;pz=!ex||first>=10;
 if(pz){if(!wasComplete){completedLearningSteps.add(pk);xp=ex?XP.exam:XP.level;dirty=true}
  if(ex&&!wasPassed){passedChapterExams.add(id);dirty=true}
  if(recordLearningActivity())dirty=true}
 if(dirty&&!saveLearningProgress()){
  if(!wasComplete)completedLearningSteps.delete(pk);
  if(ex&&!wasPassed)passedChapterExams.delete(id);
  learningActivityDates.delete(activityDate);
  close();return;
 }
 renderLearningPath();syncStats();if(xp)addXP(xp,ex?'Ujian Bab':'Jalur Belajar');activeLearningStep=null;
 const wk=[...new Set(redo.map(q=>q.k))].sort(),sk=ex?'':SEED[KEYS.indexOf(KEY)].sk;
 $('lpBar').style.width='100%';$('lpCt').textContent='';
 const resultMascot=ex&&!pz?'/assets/blue-owl-mascot.svg':'/assets/mascot-win.svg',resultAlt=ex&&!pz?'':'Maskot NALAR merayakan kemenangan';
 const celebrate=pz||!ex;if(celebrate)window.nalarSfx?.play('victory');
 $('lpBody').innerHTML=`<div class="lp-sm${celebrate?' is-win':''}"><img src="${asset(resultMascot)}" alt="${resultAlt}" width="180"><h2>${ex?(pz?'Lulus Ujian Bab '+id+'!':'Belum lulus'):'Level selesai!'}</h2><p class="lp-mu">${ex?'Ujian Bab '+id+' · lulus jika benar minimal 10 dari 12':'Bab '+id+' · Level '+(CT.i+1)+' · '+CT.ch.levels[CT.i].title}</p><div class="lp-tl"><div class="lp-t b"><small>XP</small><b data-count-to="${xp}" data-count-prefix="+">+${xp}</b></div><div class="lp-t g"><small>Benar pertama</small><b data-count-to="${first}" data-count-suffix="/${n}">${first}/${n}</b></div><div class="lp-t o"><small>Perlu diulang</small><b data-count-to="${redo.length}">${redo.length}</b></div></div><p>${ex?(pz?'Bab '+(id+1)+' terbuka.':'Pelajari ulang: '+wk.map(k=>'Level '+(k+1)).join(', ')+'.'):'Dilatih: '+sk+'.'}</p>${!ex&&redo.length?'<ul class="lp-rl">'+redo.map(q=>'<li>'+q.q+'</li>').join('')+'</ul>':''}${ex&&!pz?'<button type="button" class="lp-lk" id="lpBk">Kembali ke Jalur</button>':''}</div>`;
 if(celebrate){$('lpBody').querySelectorAll('[data-count-to]').forEach((value,index)=>{const target=Number(value.dataset.countTo),prefix=value.dataset.countPrefix||'',suffix=value.dataset.countSuffix||'';if(!Number.isFinite(target))return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){value.textContent=prefix+target+suffix;return}const started=performance.now(),duration=1000;value.parentElement.style.setProperty('--lp-win-index',index);const tick=now=>{const progress=Math.min((now-started)/duration,1),eased=1-Math.pow(1-progress,3);value.textContent=prefix+Math.round(target*eased)+suffix;if(progress<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)})}
 $('lpFt').className='lp-ft';$('lpFb').innerHTML='';const g=$('lpGo');g.className='lp-btn';g.disabled=false;g.textContent=ex&&!pz?'COBA LAGI':'SELESAI';mode='fin'}
function close(){$('lpPlayer').hidden=true;$('lpSheet').hidden=true;document.documentElement.style.overflow='';activeLearningStep=null;brain.set(0);eShow()}
window.addEventListener('nalar:account-change',function(){if(!$('lpPlayer').hidden||!$('lpSheet').hidden)close()});
$('lpBody').onclick=e=>{if(e.target.id=='lpBk')return close();const o=e.target.closest('.lp-op');if(!o||lock)return;const q=Q[p];
 if(q.t=='p')return pair(o,q);
 const k=+o.dataset.k;
 if(q.t=='m'){sel=sel.includes(k)?sel.filter(v=>v!=k):[...sel,k];o.classList.toggle('sel')}
 else{sel=k;document.querySelectorAll('#lpBody .lp-op').forEach(x=>x.classList.toggle('sel',x==o))}
 foot()};
$('lpGo').onclick=()=>{const q=Q[p];
 if(mode=='fin')return(!ex||pz)?close():start(KEY);
 if(mode=='next'){p++;return p<Q.length?show():end()}
 if(mode=='retry'){lock=false;sel=q.t=='m'?[]:-1;document.querySelectorAll('#lpBody .lp-op').forEach(x=>{x.classList.remove('sel');if(q.t=='m')x.classList.remove('no','off')});return foot()}
 if(q.t=='r'){p++;return show()}
 verdict(q.t=='m'?[...sel].sort().join()==q.a.join():sel==q.a)};
$('lpClose').onclick=close;
$('lpSheet').onclick=e=>{if(e.target.id=='lpSheet')e.target.hidden=true;if(e.target.id=='lpStart')start($('lpSh').dataset.key)};
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!$('lpSheet').hidden)$('lpSheet').hidden=true;else if(!$('lpPlayer').hidden)close()});
window.openQuiz=openSheet;
brain=brainOf($('lpBrainSvg'));eTick();syncStats();setInterval(eTick,3e4);
window.nalarEnergy={
 get:function(){return window.nalarData.getEnergyStatus().energy},
 spend:function(){const energy=window.nalarData.spendEnergy();eShow();window.dispatchEvent(new Event('nalar:energy-change'));return energy},
 review:function(){const state=window.nalarData.getEnergyStatus(),energy=state.isPlus?state.energy:window.nalarData.restoreEnergy(1);eShow();window.dispatchEvent(new Event('nalar:energy-change'));return energy},
 getStatus:function(){const state=window.nalarData.getEnergyStatus();return{energy:state.energy,max:state.max,isPlus:state.isPlus,nextRefillInMs:state.energy>=state.max?0:state.nextRefillInMs}}
};
})();
