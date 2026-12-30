/// <reference path="./window.d.ts" />
/*
 * Fungsi: mengatur perpindahan landing, auth, onboarding, aplikasi, dan halaman legal.
 * Dipakai oleh: App.tsx setelah seluruh runtime legacy dimuat.
 * Data: membaca hash, status akun, locale, dan onboarding; menulis riwayat/DOM serta menyimpan sesi dan onboarding lewat layanan NALAR.
 */
import { getNalarPageTitle } from '../config/brand';
import type { Onboarding } from '../data/types';
import type { TranslationKey } from '../i18n';
// Input: tidak ada. Proses: validasi kerangka view, siapkan state, lalu daftarkan route dan event handler.
// Hasil: router aktif; efek samping: mengubah global window, riwayat browser, DOM, dan dapat menulis data onboarding.
export function initRouteController(): void {
// Input: ID elemen kerangka wajib. Hasil: elemen yang ditemukan atau error agar router tidak berjalan dengan DOM parsial.
function requireElement(id: string): HTMLElement {
 const element = document.getElementById(id);
 if (!element) throw new Error(`Kerangka NALAR tidak lengkap: #${id}.`);
 return element;
}
const landing=requireElement('landingView'),auth=requireElement('authView'),app=requireElement('appView'),authScreen=requireElement('authScreenView'),onboardingScreen=requireElement('onboardingScreenView');
type OnboardingChoice = { id: string; label: TranslationKey };
const goals: OnboardingChoice[]=[
 {id:'critical-thinking',label:'onboarding.goal.critical.name'},
 {id:'broaden-knowledge',label:'onboarding.goal.insight.name'},
 {id:'information-literacy',label:'onboarding.goal.literacy.name'},
 {id:'academic-skills',label:'onboarding.goal.academic.name'},
 {id:'new-perspectives',label:'onboarding.goal.perspectives.name'},
 {id:'other-goal',label:'onboarding.goal.other.name'}
];
const topics: OnboardingChoice[]=[
 {id:'critical-thinking',label:'onboarding.topic.critical.name'},
 {id:'information-literacy',label:'onboarding.topic.literacy.name'},
 {id:'science-technology',label:'onboarding.topic.science.name'},
 {id:'society-culture',label:'onboarding.topic.social.name'},
 {id:'environment',label:'onboarding.topic.environment.name'},
 {id:'economics-finance',label:'onboarding.topic.economics.name'},
 {id:'arts-creativity',label:'onboarding.topic.arts.name'},
 {id:'health-lifestyle',label:'onboarding.topic.health.name'},
 {id:'other-topic',label:'onboarding.topic.other.name'}
];
const onboardingSteps: {label: TranslationKey}[]=[
 {label:'onboarding.step.welcome'},
 {label:'onboarding.step.goal'},
 {label:'onboarding.step.interests'},
 {label:'onboarding.step.summary'}
];
let onboardingStep=1,onboardingGoal='',onboardingInterests: string[]=[],onboardingMessage:TranslationKey|'',onboardingName='',onboardingTransitioning=false,onboardingTransitionId=0;
let onboardingMascotRig:NalarMascotRig|null=null;
// Input: key terjemahan dan parameter opsional. Proses: baca locale saat ini lalu panggil layanan i18n.
// Hasil: teks pada locale tersimpan; tidak mengubah preferensi bahasa.
function tr(key:TranslationKey,params?:Readonly<Record<string,string|number|Date>>):string{return window.nalarI18n.t(key,window.nalarData.getSnapshot().settings.language,params);}
function stopOnboardingMascot(){onboardingMascotRig?.setPlaying(false);}
// Input: hash tujuan. Proses: tambah riwayat hanya jika URL belum sama; efek samping: mengubah history browser.
function route(hash: string){if(location.hash!==hash)history.pushState({nalar:true},'',hash);}
// Slug route disimpan di URL, sedangkan nama view internal dipakai runtime navigasi.
const appRouteNames: Record<string,string>={jalur:'learning-path',lab:'lab',jelajah:'explore',liga:'league',profil:'profile',pengaturan:'settings',plus:'plus',streak:'streak'};
const appRouteViews: Record<string,string>=Object.entries(appRouteNames).reduce<Record<string,string>>((views,[view,slug])=>{views[slug]=view;return views;},{});
const legacyAppRouteViews: Record<string,string>={'jalur-belajar':'jalur','lab-nalar':'lab',jelajah:'jelajah',rank:'liga'};
Object.assign(appRouteViews,legacyAppRouteViews);
// Input: hash URL. Proses: cocokkan slug baru atau alias lama ke nama view internal.
// Hasil: nama view (slug tak dikenal diarahkan ke jalur) atau null jika bukan route aplikasi.
function appViewFromHash(hash: string): string|null{const match=hash.match(/^#\/app\/([^/?#]+)/);return match?appRouteViews[match[1]]||'jalur':null;}
window.nalarSetAppRoute=function(viewName: string,addHistory?: boolean){const slug=appRouteNames[viewName];if(!slug||addHistory===false)return;if(location.hash!=='#/app/'+slug)route('#/app/'+slug);};
// Input: teks dinamis untuk markup onboarding. Hasil: teks dengan karakter HTML di-escape agar tetap menjadi teks.
function escapeHtml(value: string): string{return value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]??char));}
function legalUrl(kind: 'terms'|'privacy'): string{return kind==='terms'?'#/legal/terms':'#/legal/privacy';}
function legalDocumentFromHash(hash: string): 'terms'|'privacy'|null{if(hash==='#/legal/privacy')return'privacy';if(hash==='#/legal/terms')return'terms';return null;}
// closeLegal/showLegal mengatur visibilitas dan route dokumen hukum tanpa mengubah pilihan bahasa.
// showLegal menerima jenis dokumen dan opsi riwayat; hasilnya view legal aktif dengan judul tab, efek sampingnya DOM, history, event, dan scroll.
function closeLegal(){const legalView=document.getElementById('legalView');if(legalView)legalView.hidden=true;window.dispatchEvent(new Event('nalar:legal-close'));}
function showLegal(kind: 'terms'|'privacy',addHistory?: boolean){const legal=kind;if(addHistory!==false)route(legalUrl(legal));const legalView=document.getElementById('legalView');if(!legalView)throw new Error('Kerangka halaman legal NALAR tidak ditemukan.');stopOnboardingMascot();landing.hidden=true;auth.hidden=true;app.hidden=true;legalView.hidden=false;document.body.className='landing-page';document.title=getNalarPageTitle(legal==='terms'?'Terms of Use':'Privacy Policy');window.dispatchEvent(new CustomEvent('nalar:legal-open',{detail:{document:legal}}));window.scrollTo(0,0);}
// Input: jenis auth. Proses: normalisasi ke login/daftar/lupa sandi dan kirim event render.
// Hasil: layar auth yang diminta; efek samping: mengganti view, judul tab, event, dan posisi scroll.
function renderAuth(type: string){
 stopOnboardingMascot();
 closeLegal();
 const page=['login','register','forgot'].includes(type)?type:'login';
 landing.hidden=true;authScreen.hidden=false;onboardingScreen.hidden=true;auth.hidden=false;app.hidden=true;
 document.body.className='auth-mode';
 document.title=getNalarPageTitle(tr(page==='register'?'auth.title.register':page==='forgot'?'auth.title.forgot':'auth.title.login'));
 window.dispatchEvent(new CustomEvent('nalar:auth-render',{detail:{type:page}}));
 window.scrollTo(0,0);
}
function readOnboarding(): Onboarding|null{return window.nalarData.getOnboarding();}
// Input: nama pengguna opsional dan opsi riwayat. Proses: pastikan sesi valid, pulihkan pilihan tersimpan, lalu mulai langkah pertama.
// Hasil: onboarding tampil; efek samping: state lokal, rig maskot, DOM, route, judul, dan scroll diperbarui.
function showNalarOnboarding(name?: string,addHistory?: boolean){if(!window.nalarCloud.isSignedIn()){window.openNalarAuth('login');return;}closeLegal();if(addHistory!==false)route('#/onboarding');onboardingName=name||'';const saved=readOnboarding();const savedGoal=saved?.goal??'';onboardingGoal=goals.some(item=>item.id===savedGoal)?savedGoal:'';onboardingInterests=saved?.interests.filter(value=>topics.some(item=>item.id===value))??[];onboardingStep=1;onboardingMessage='';onboardingTransitioning=false;onboardingTransitionId++;onboardingMascotRig?.reset();renderOnboarding('hopIn','initial');landing.hidden=true;authScreen.hidden=true;onboardingScreen.hidden=false;auth.hidden=false;app.hidden=true;document.body.className='auth-mode';document.title=getNalarPageTitle(tr('onboarding.title'));window.scrollTo(0,0);}
// Input: reaksi maskot dan jenis transisi. Proses: bangun konten sesuai langkah, perbarui progres, lalu sinkronkan rig maskot.
// Hasil: DOM onboarding sesuai state aktif; efek samping: perubahan class, timer animasi, dan pembuatan maskot sekali.
function renderOnboarding(reaction?:string,transition?:'initial'|'next'|'back'){
 const step=onboardingSteps[onboardingStep-1];
 let content='';
 if(onboardingStep===1){content='<section class="onboarding-welcome onboarding-welcome-compact"><h1>'+tr('onboarding.welcomeTitle')+'</h1><p class="onboarding-description">'+tr('onboarding.welcomeDescription')+'</p><div class="onboarding-actions welcome-actions"><button class="onboarding-primary" type="button" data-action="next">'+tr('onboarding.start')+'</button></div></section>';}
 else if(onboardingStep===2||onboardingStep===3){
  const goalStep=onboardingStep===2,items=goalStep?goals:topics,selected=goalStep?onboardingGoal:onboardingInterests;
  const choices=items.map(item=>{const active=goalStep?selected===item.id:selected.includes(item.id);return '<button class="choice-card '+(active?'is-selected':'')+'" type="button" data-select="'+(goalStep?'goal':'interest')+'" data-value="'+item.id+'" aria-pressed="'+active+'"><span class="choice-icon" aria-hidden="true"></span><span class="choice-copy"><b>'+escapeHtml(tr(item.label))+'</b></span></button>';}).join('');
  content='<section class="onboarding-panel onboarding-panel-compact"><h1>'+tr(goalStep?'onboarding.goalHeading':'onboarding.interestsHeading')+'</h1><p class="panel-description">'+tr(goalStep?'onboarding.chooseOne':'onboarding.chooseMultiple')+'</p><div class="choice-grid '+(goalStep?'goal-grid':'interest-grid')+'">'+choices+'</div><p class="onboarding-validation" role="alert">'+(onboardingMessage?escapeHtml(tr(onboardingMessage)):'')+'</p><div class="onboarding-actions"><button class="onboarding-primary" type="button" data-action="next">'+tr('onboarding.continue')+'</button></div></section>';
 }else{
  const goalLabel=goals.find(item=>item.id===onboardingGoal);
  const interestText=onboardingInterests.map(id=>topics.find(item=>item.id===id)).filter((item):item is OnboardingChoice=>Boolean(item)).map(item=>tr(item.label)).join(', ');
  const summary=tr('onboarding.summary',{goal:goalLabel?tr(goalLabel.label):tr('onboarding.notSelected'),topics:interestText||tr('onboarding.notSelected')});
  content='<section class="onboarding-finish onboarding-finish-compact"><h1>'+tr('onboarding.summaryHeading')+'</h1><p class="onboarding-description onboarding-summary-inline">'+escapeHtml(summary)+'</p><button class="onboarding-primary finish-primary" type="button" data-action="finish">'+tr('onboarding.finish')+'</button></section>';
 }
 if(!onboardingScreen.querySelector('.onboarding-page')){
  onboardingScreen.innerHTML='<main class="onboarding-page"><span class="onboarding-corner onboarding-corner-top" aria-hidden="true"></span><span class="onboarding-corner onboarding-corner-bottom" aria-hidden="true"></span><header class="onboarding-header"><a class="brand" href="#top" data-auth-home><span class="nl" role="img" aria-label="NALAR"><svg viewBox="0 0 466 371" aria-hidden="true" focusable="false"><use href="#nl-owl"/></svg><span aria-hidden="true">NALAR</span></span></a><div class="onboarding-progress" role="progressbar" aria-label="'+tr('onboarding.progressLabel')+'" aria-valuemin="1" aria-valuemax="4"></div></header><div class="onboarding-layout"><section class="onboarding-art-wrap"><div class="mascot-stage onboarding-mascot-stage" id="mascot-stage"><div class="mascot-floating owl-placement onboarding-mascot-floating place-welcome" id="onboarding-owl-placement"></div></div></section><div class="onboarding-content"></div></div></main>';
 }
 const page=onboardingScreen.querySelector<HTMLElement>('.onboarding-page');
 const progressHost=onboardingScreen.querySelector<HTMLElement>('.onboarding-progress');
 const scene=onboardingScreen.querySelector<HTMLElement>('.onboarding-mascot-stage');
 const host=onboardingScreen.querySelector<HTMLElement>('.onboarding-mascot-floating');
 const contentHost=onboardingScreen.querySelector<HTMLElement>('.onboarding-content');
 if(!page||!progressHost||!scene||!host||!contentHost)throw new Error('Kerangka onboarding NALAR tidak lengkap.');
 page.className='onboarding-page onboarding-step-'+onboardingStep;
 scene.dataset.step=String(onboardingStep);
 const progress=onboardingSteps.map((item,index)=>'<span class="progress-step '+(index+1<onboardingStep?'completed ':'')+(index+1===onboardingStep?'active':'')+'" aria-hidden="true"></span>').join('');
 progressHost.setAttribute('aria-valuenow',String(onboardingStep));
 progressHost.setAttribute('aria-valuetext',tr('onboarding.progressValue',{step:onboardingStep,label:tr(step.label)}));
 progressHost.innerHTML=progress;
 contentHost.innerHTML=content;
 contentHost.className='onboarding-content'+(transition==='initial'?' is-initial-entry':transition==='next'?' is-entering-next':transition==='back'?' is-entering-back':'');
 if(transition){const entrance=transition==='initial'?'is-entering':'is-step-entering';scene.classList.remove('is-entering','is-step-entering');void scene.offsetWidth;scene.classList.add(entrance);window.setTimeout(()=>scene.classList.remove(entrance),transition==='initial'?1200:700);}
 if(!onboardingMascotRig){
  const source=document.getElementById('nalaOwl');
  if(!(source instanceof SVGSVGElement))throw new Error('SVG maskot Nala tidak tersedia untuk onboarding.');
  const idPrefix='onboarding-';
  const owl=source.cloneNode(true) as SVGSVGElement;
  const elements=[owl,...Array.from(owl.querySelectorAll<SVGElement>('*'))];
  const ids=new Map<string,string>();
  elements.forEach(element=>{const id=element.getAttribute('id');if(!id)return;ids.set(id,idPrefix+id);element.setAttribute('id',idPrefix+id);});
  elements.forEach(element=>Array.from(element.attributes).forEach(attribute=>{let value=attribute.value.replace(/url\(#([^)]+)\)/g,(_,id)=>'url(#'+(ids.get(id)||id)+')');if(attribute.name==='href'||attribute.name==='xlink:href')value=value.replace(/^#(.+)$/,_match=>'#'+(ids.get(_match.slice(1))||_match.slice(1)));if(value!==attribute.value)element.setAttribute(attribute.name,value);}));
  ['left','right'].forEach(side=>{
   const lid=owl.querySelector<SVGGElement>('#'+idPrefix+'lid-'+side);
   if(!lid)throw new Error('Lapisan mata Nala tidak lengkap: '+side+'.');
   if(owl.querySelector('#'+idPrefix+'smile-shape-'+side))return;
   const shape=document.createElementNS('http://www.w3.org/2000/svg','path');
   shape.setAttribute('id',idPrefix+'smile-shape-'+side);
   shape.setAttribute('fill','var(--white)');
   const edge=document.createElementNS('http://www.w3.org/2000/svg','path');
   edge.setAttribute('id',idPrefix+'smile-edge-'+side);
   edge.setAttribute('fill','none');
   edge.setAttribute('stroke','var(--navy)');
   edge.setAttribute('stroke-width','5');
   edge.setAttribute('stroke-linecap','round');
   edge.setAttribute('opacity','0');
   lid.append(shape,edge);
  });
  owl.setAttribute('id','owl-svg');
  owl.setAttribute('aria-label',tr('onboarding.mascotAlt'));
  host.appendChild(owl);
  onboardingMascotRig=window.nalarCreateMascotRig(scene,owl,idPrefix);
 }
 onboardingMascotRig.setPlacement(onboardingStep===4?'celebrate':onboardingStep===2||onboardingStep===3?'compact':'welcome');
 onboardingMascotRig.setMood(onboardingStep===2?'thinking':onboardingStep===4?'happy':'curious');
 if(reaction)onboardingMascotRig.playExclusive(reaction);
}
// Input: langkah tujuan, arah, dan reaksi. Proses: cegah transisi bersamaan lalu animasikan pergantian langkah.
// Hasil: onboarding berpindah langkah; efek samping: state lokal, class DOM, timer, dan animasi maskot berubah.
function moveOnboardingStep(nextStep:number,direction:'next'|'back',reaction:string){const contentHost=onboardingScreen.querySelector<HTMLElement>('.onboarding-content');if(!contentHost||onboardingTransitioning)return;onboardingTransitioning=true;const transitionId=++onboardingTransitionId;contentHost.classList.add(direction==='next'?'is-leaving-next':'is-leaving-back');window.setTimeout(()=>{if(onboardingTransitionId!==transitionId||onboardingScreen.hidden){if(onboardingTransitionId===transitionId)onboardingTransitioning=false;return;}onboardingStep=nextStep;onboardingMessage='';renderOnboarding(reaction,direction);window.setTimeout(()=>{if(onboardingTransitionId!==transitionId)return;onboardingScreen.querySelector('.onboarding-content')?.classList.remove('is-entering-next','is-entering-back');onboardingTransitioning=false;},320);},220);}
// Input: penanda onboarding dilewati. Proses: simpan goal/minat dan tandai selesai.
// Hasil: berpindah ke aplikasi; efek samping: menulis onboarding dan route, atau menampilkan error bila penyimpanan gagal.
function completeOnboarding(skipped: boolean){const value={goal:onboardingGoal,interests:onboardingInterests,completed:true,skipped:!!skipped,updatedAt:new Date().toISOString()};try{window.nalarData.saveOnboarding(value);stopOnboardingMascot();window.showNalarApp('','',true);}catch(error){console.error('Preferensi pengenalan tidak dapat disimpan.',error);onboardingMessage='onboarding.saveError';onboardingStep=4;renderOnboarding();}}
// Input: identitas, nama, dan status pendaftaran. Proses: tetapkan sesi lalu periksa status onboarding tersimpan.
// Hasil: pengguna diarahkan ke onboarding baru atau aplikasi; efek samping: menulis sesi akun dan route.
function afterAuth(email: string,name: string,registered: boolean){window.nalarCloud.setSessionUser(email,name||'');const saved=readOnboarding();if(registered||!saved||saved.completed!==true)window.showNalarOnboarding(name||'',true);else window.showNalarApp('','',true);}
// Input: jenis auth dan opsi riwayat. Proses: validasi jenis, lalu tampilkan form terkait.
// Hasil: layar auth aktif; efek samping: route dan DOM berubah.
window.openNalarAuth=function(type,addHistory){const page=['login','register','forgot'].includes(type)?type:'login';if(addHistory!==false)route('#/'+page);renderAuth(page);};
// Input: opsi riwayat. Proses: hentikan maskot onboarding dan tampilkan landing.
// Hasil: landing aktif; efek samping: route, view, judul tab, dan scroll diperbarui.
window.showNalarLanding=function(addHistory){stopOnboardingMascot();closeLegal();if(addHistory!==false)route('#top');landing.hidden=false;auth.hidden=true;app.hidden=true;document.body.className='landing-page';document.title=getNalarPageTitle();window.scrollTo(0,0);};
window.showNalarOnboarding=showNalarOnboarding;
// Input: email/nama opsional dan opsi riwayat. Proses: siapkan sesi, inisialisasi akun, lalu buka view dari hash.
// Hasil: aplikasi aktif; efek samping: sinkronisasi akun/pengaturan, route, judul, resize, dan scroll.
window.showNalarApp=async function(email,name,addHistory){closeLegal();if(addHistory!==false){const requested=appViewFromHash(location.hash)||'jalur';route('#/app/'+appRouteNames[requested]);}if(email)window.nalarCloud.setSessionUser(email,name||'');landing.hidden=true;auth.hidden=true;app.hidden=false;document.body.className='app-mode';document.title=getNalarPageTitle('Learning Path');const account=await window.nalarCloud.initialize();if(account.session&&window.applyCloudSettings)window.applyCloudSettings(account);else if(window.updateAccountUI)window.updateAccountUI(null,null);const requestedView=appViewFromHash(location.hash)||'jalur';if(typeof window.navigateTo==='function')window.navigateTo(requestedView,false);window.dispatchEvent(new Event('resize'));window.scrollTo(0,0);};
// Submit auth membaca field form lalu memilih alur login/daftar; reset sandi tetap ditangani UI tanpa sesi.
auth.addEventListener('submit',function(event){const form=event.target;if(!(form instanceof HTMLFormElement)||form.id!=='authForm')return;event.preventDefault();const data=new FormData(form),type=form.dataset.form,status=form.querySelector('.form-message');if(type==='forgot')return;if(type==='register'){afterAuth(String(data.get('identity')||'').trim(),String(data.get('name')||'').trim(),true);return;}afterAuth(String(data.get('identity')||'').trim(),'',false);});
// Klik auth mengatur visibilitas kata sandi dan alur onboarding; pilihan wajib dicek sebelum langkah berikutnya.
auth.addEventListener('click',function(event){const target=event.target instanceof Element?event.target:null;if(!target)return;const eye=target.closest('.eye-button') as HTMLButtonElement|null;if(eye){const input=eye.parentElement?.querySelector('input') as HTMLInputElement;input.type=input.type==='password'?'text':'password';return;}const home=target.closest('[data-auth-home]') as HTMLElement|null;if(home){event.preventDefault();window.showNalarLanding();return;}const action=target.closest('[data-action]') as HTMLElement|null;if(action){const name=action.dataset.action;if(name==='skip'){if(!onboardingTransitioning)completeOnboarding(true);return;}if(name==='back'){if(onboardingTransitioning)return;const nextStep=Math.max(1,onboardingStep-1);if(nextStep===onboardingStep)return;moveOnboardingStep(nextStep,'back',nextStep===1?'wave':nextStep===2?'curiousTilt':'nod');return;}if(name==='next'){if(onboardingTransitioning)return;if(onboardingStep===2&&!onboardingGoal){onboardingMessage='onboarding.goalRequired';renderOnboarding();return;}if(onboardingStep===3&&onboardingInterests.length===0){onboardingMessage='onboarding.interestRequired';renderOnboarding();return;}const nextStep=Math.min(4,onboardingStep+1);moveOnboardingStep(nextStep,'next',nextStep===2?'curiousTilt':nextStep===3?'wingsFlutter':nextStep===4?'celebrate':'');return;}if(name==='finish'){if(!onboardingTransitioning)completeOnboarding(false);return;}}
 const choice=target.closest('[data-select]') as HTMLElement|null;if(choice){if(onboardingTransitioning)return;const value=choice.dataset.value;if(!value)return;if(choice.dataset.select==='goal')onboardingGoal=value;else if(onboardingInterests.includes(value))onboardingInterests=onboardingInterests.filter(item=>item!==value);else onboardingInterests=onboardingInterests.concat(value);onboardingMessage='';renderOnboarding();}});
// Delegasi link global mengarahkan auth/legal dan mengembalikan link bagian legal ke landing.
document.addEventListener('click',function(event){const target=event.target instanceof Element?event.target:null;if(!target)return;const authLink=target.closest('a[href^="#/login"],a[href^="#/register"],a[href^="#/forgot"]') as HTMLAnchorElement|null;if(authLink){event.preventDefault();const hash=authLink.getAttribute('href')??'';window.openNalarAuth(hash.endsWith('register')?'register':hash.endsWith('forgot')?'forgot':'login');return;}const legalSectionLink=target.closest('#legalView a[href="#top"],#legalView a[href="#fitur"],#legalView a[href="#alur"],#legalView a[href="#tentang"]') as HTMLAnchorElement|null;if(legalSectionLink){event.preventDefault();const sectionId=legalSectionLink.hash.slice(1);window.showNalarLanding();if(sectionId!=='top')window.requestAnimationFrame(function(){const section=document.getElementById(sectionId);if(section)section.scrollIntoView({behavior:'smooth'});});return;}const legalLink=target.closest('a[href^="#/legal/"]') as HTMLAnchorElement|null;if(legalLink){event.preventDefault();const href=legalLink.getAttribute('href');showLegal(href==='#/legal/terms'?'terms':'privacy',true);}},true);
// Input: hash route aplikasi. Proses: wajibkan sesi, kanonisasi slug, lalu pilih onboarding atau view tersimpan.
// Hasil: route aplikasi atau login; efek samping: history/state browser dan tampilan halaman berubah.
function openAppRoute(hash: string){if(!window.nalarCloud.isSignedIn()){window.openNalarAuth('login',false);return;}const requested=appViewFromHash(hash)||'jalur';const slug=appRouteNames[requested]||appRouteNames.jalur;if(location.hash!=='#/app/'+slug)history.replaceState({nalar:true},'','#/app/'+slug);const saved=readOnboarding();if(saved&&saved.completed)window.showNalarApp('','',false);else window.showNalarOnboarding('',false);}
// Popstate dan pemeriksaan awal menerjemahkan URL browser menjadi view yang sesuai.
// Efek samping: memasang listener serta menjalankan tepat satu alur awal berdasarkan hash dan sesi.
window.addEventListener('popstate',function(){const hash=location.hash,legalDocument=legalDocumentFromHash(hash);if(legalDocument){showLegal(legalDocument,false);return;}if(appViewFromHash(hash)){openAppRoute(hash);}else if(hash==='#/onboarding'&&window.nalarCloud.isSignedIn())window.showNalarOnboarding('',false);else if(hash==='#/register')window.openNalarAuth('register',false);else if(hash==='#/forgot')window.openNalarAuth('forgot',false);else if(hash==='#/login')window.openNalarAuth('login',false);else window.showNalarLanding(false);});
const initial=location.hash,initialLegalDocument=legalDocumentFromHash(initial);if(initialLegalDocument)showLegal(initialLegalDocument,false);else if(initial==='#/register')window.openNalarAuth('register',false);else if(initial==='#/forgot')window.openNalarAuth('forgot',false);else if(initial==='#/login')window.openNalarAuth('login',false);else if(initial==='#/onboarding'&&window.nalarCloud.isSignedIn())window.showNalarOnboarding('',false);else if(appViewFromHash(initial)){openAppRoute(initial);}else window.showNalarLanding(false);
}
