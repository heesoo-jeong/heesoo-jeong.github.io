const projects=[
{id:'moly',title:'MOLY',video:'assets/moly.mp4',mobileVideo:'assets/moly-mobile.mp4',poster:'assets/moly-first.webp',type:'Autonomous home & station',tag:'Graduation project · 2026',ko:'자율주행 주거와 스테이션',desc:'2050년의 주거는 한곳에 머물러야 할까? MOLY는 거주자와 함께 이동하고, 필요에 따라 확장되거나 다른 유닛과 연결되는 자율주행 주택이다. 전기·물·생활 인프라를 공유하는 스테이션과 함께, 고정된 소유물에서 이동하는 서비스로서의 건축을 제안한다.',pages:[20,21,22,15,16,17,18,19,24,25,26,27,28,29,30,31,32,33],captions:['MOLY / On the road','A home in the landscape','Connected living']},
{id:'archive',tour:'tour/index.html?embed=hero&v=c',title:'Remodeling Archive',type:'Adaptive reuse · Mokpo',tag:'Architecture · Adaptive reuse',ko:'목포 리모델링 아카이브',desc:'목포를 배경으로 한 리모델링 아카이브 프로젝트. 기존 공간과 새롭게 삽입되는 구조의 관계를 배치, 단면, 내부 공간의 시퀀스로 살펴본다.',pages:[34,35,36,37,38,39,40,41,42,43,44],captions:['Remodeling Archive / Mokpo','Site & context','Site plan','Ground floor plan','Section','Street elevation','Interior perspective','Structure & light','Interior perspective','Axonometric study','Upper floor plans']},
{id:'cat',title:'Cat House',type:'House for a YouTuber',tag:'Architecture · Housing',ko:'유튜버를 위한 고양이 집',desc:'사람과 고양이의 생활을 함께 담는 주택 계획. 외부 이미지와 평면을 통해 주거 공간의 구성을 살펴본다.',pages:[46,47],captions:['Cat House / Exterior','Floor plan']},
{id:'library',title:'L maze',type:'University library',tag:'Architecture · Library',ko:'미로 같은 도서관',desc:'“Library like maze.” 도서관을 미로와 같은 공간으로 풀어낸 계획. 분절된 매스와 그 사이의 이동 경로를 통해 공간의 관계를 탐색한다.',pages:['library-spread-1','library-spread-2'],captions:['L maze / Concept spread','L maze / Drawings & spatial study']},
{id:'housing',title:'Gileum Housing',type:'Collective housing',tag:'Architecture · Housing',ko:'길음 주거 계획',desc:'집합주거의 공간 구성에 관한 작업. 서로 다른 레벨과 단위 공간의 관계를 도면과 공간 이미지로 기록한다.',pages:[],captions:[]},
{id:'structure',title:'Office + Exhibition',type:'Building structure',tag:'Architecture · Structure',ko:'오피스와 전시 공간',desc:'오피스와 전시 공간의 결합을 구조와 외피, 평면과 단면으로 구체화한 작업.',pages:['structure-spread-1','structure-spread-2'],captions:['Office + Exhibition / Plans & axonometric','Office + Exhibition / Structure & details']},
{id:'pavilion',title:'Pavilion',type:'Spatial & structural study',tag:'Architecture · Pavilion',ko:'파빌리온',desc:'유기적인 곡면과 구조 프레임이 만나는 파빌리온. 계단과 브리지를 통해 형태의 내부와 사이를 이동하며 공간을 경험하도록 계획했다.',pages:['pavilion-spread-1'],captions:['Pavilion / Concept & studies']},
{id:'concrete',title:'Concrete & Frame',type:'Material & construction study',tag:'Study · Concrete',ko:'콘크리트의 구축',desc:'도면과 모형, 디테일을 통해 콘크리트의 형태와 구축 방식을 살펴보는 작업.',pages:['concrete-spread-1','concrete-spread-2'],captions:['Tailoring Concrete / Complete spread','Re:Frame / Complete spread']},
{id:'introvert',title:'introvert project',type:'',pages:[],captions:[],video:'assets/introvert.mp4',poster:'assets/introvert.webp',heroOnly:true},
{id:'papertrain',title:'paper train',type:'Personal project',pages:[],captions:[],video:'assets/paper-train.mp4',mobileVideo:'assets/paper-train-mobile.mp4',poster:'assets/paper-train.webp',heroOnly:true}
];
const $=s=>document.querySelector(s);let current=0,activeProject=null,imageIndex=0,returnFocus=null;
let lastContentHash='';
function imageSource(page){return 'assets/'+(typeof page==='number'?'p'+page:page)+'.webp'}
function goHome(){select(0);if(location.hash==='#'||!location.hash)route();else location.hash='';}
document.querySelectorAll('[data-home]').forEach(link=>link.onclick=e=>{e.preventDefault();goHome()});
$('#index-list').innerHTML=projects.map((p,i)=>`<a class="index-row" href="${p.heroOnly?'#feature/'+p.id:'#project/'+p.id}"><h2>${p.title}</h2><span class="menu-project-number">${String(i+1).padStart(2,'0')}</span></a>`).join('');
const featuredProjects=projects.filter(p=>p.pages.length||p.video);
function select(n){current=(n+featuredProjects.length)%featuredProjects.length;const p=featuredProjects[current],film=$('#film');const tour=$('#tour'),isTour=!!p.tour;$('.hero').classList.toggle('interactive-hero',isTour);if(isTour&&!tour.getAttribute('src'))tour.src=p.tour;tour.hidden=!isTour;if(isTour){film.pause();film.hidden=true;$('#cover').hidden=true}else{} $('.hero').classList.toggle('cinema-frame',['introvert','papertrain'].includes(p.id));if(isTour){}else if(p.video){const src=(p.mobileVideo&&matchMedia('(max-width: 800px)').matches)?p.mobileVideo:p.video;if(film.getAttribute('src')!==src){film.src=src;film.load()}film.poster=p.poster||'';film.hidden=false;$('#cover').hidden=true;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)film.play().catch(()=>{})}else{film.pause();film.hidden=true;$('#cover').src=typeof p.pages[0]==='string'?imageSource(p.pages[0]):'assets/'+p.id+'.webp';$('#cover').classList.toggle('spread-cover',typeof p.pages[0]==='string');$('#cover').classList.toggle('contain-cover',['archive','cat'].includes(p.id));$('#cover').alt=p.title;$('#cover').hidden=false}$('#project-title').textContent=p.title;$('#project-title').href=$('#hero-link').href=(p.heroOnly?'#feature/':'#project/')+p.id;$('#hero-link').setAttribute('aria-label',p.title);$('#count').innerHTML='<span>'+(current+1)+'</span><span>/</span><span>'+featuredProjects.length+'</span>'}
$('#count-button').onclick=()=>select(current+1);
document.querySelectorAll('.close-panel').forEach(b=>b.onclick=()=>location.hash=lastContentHash);
let heroStart=null;$('.hero').addEventListener('touchstart',e=>heroStart=e.changedTouches[0].clientX,{passive:true});$('.hero').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-heroStart;if(Math.abs(dx)>60){e.preventDefault();select(current+(dx<0?1:-1))}},{passive:false});
function route(){
const hash=decodeURIComponent(location.hash);if(hash.startsWith('#feature/')){const featuredIndex=featuredProjects.findIndex(p=>p.id===hash.slice(9));if(featuredIndex>=0)select(featuredIndex)}if(!hash||hash==='#'||hash.startsWith('#project/')||hash.startsWith('#feature/'))lastContentHash=hash;document.body.classList.toggle('menu-open',['#index','#about','#contact'].includes(hash));document.body.classList.toggle('contact-view',hash==='#contact');const isAbout=hash==='#about'||hash==='#contact';
$('#index').hidden=hash!=='#index';$('#about').hidden=!isAbout;
document.body.classList.toggle('no-scroll',hash==='#index'||isAbout);
const id=hash.startsWith('#project/')?hash.slice(9):null,p=projects.find(x=>x.id===(id==='reframe'?'concrete':id));
$('#home').hidden=!!p;$('#project').hidden=!p;document.body.classList.toggle('project-view',!!p);
if(p){activeProject=p;imageIndex=0;const detail=projectSlides[p.id];p.slides=detail?detail.slides:p.pages.map((pg,i)=>({t:'img',src:imageSource(pg),cap:p.captions[i]||p.title}));const name=detail?detail.name:p.title,n=p.slides.length;
$('#project').innerHTML=`<div class="detail-masthead"><a class="detail-name" href="#index">heesoo</a><nav aria-label="프로젝트 메뉴"><a href="#index">Projects List</a><span>/</span><a href="#about">About</a><span>/</span><a href="#contact">Contact</a><span>/</span><a href="#" data-home>Home</a></nav></div><article class="project-slider" aria-label="${name} 갤러리"><div class="slide-stage ${n?'':'is-empty'}"><div class="frame" id="frame">${n?'':`<div class="empty-project">준비 중</div>`}</div><button class="slide-zone slide-left" id="slide-previous" aria-label="이전"><span>←</span></button><button class="slide-zone slide-right" id="slide-next" aria-label="다음"><span>→</span></button></div><div class="slide-caption"><h1>${name}</h1><div class="slide-status" aria-live="polite"><span id="slide-count"></span><span id="slide-label"></span></div></div></article>`;
$('#project').querySelector('[data-home]').onclick=e=>{e.preventDefault();goHome()};
$('#slide-previous').onclick=()=>changeSlide(-1);$('#slide-next').onclick=()=>changeSlide(1);
let slideStart=null;$('.slide-stage').addEventListener('touchstart',e=>slideStart=e.changedTouches[0].clientX,{passive:true});$('.slide-stage').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-slideStart;if(Math.abs(dx)>50){e.preventDefault();changeSlide(dx<0?1:-1)}},{passive:false});
if(n)renderSlide(0);
window.scrollTo(0,0);$('#film').pause();document.title=name+' — heesoo';
}else{document.title='heesoo — Selected Works';if(featuredProjects[current].video&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#film').play().catch(()=>{})}
}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function slideHTML(s,i){
if(s.t==='img')return `<img class="plate" src="${esc(s.src)}" alt="${esc(s.cap)}"${i===0?' fetchpriority="high"':''}>`;
if(s.t==='video'){const src=(s.mobile&&matchMedia('(max-width: 800px)').matches)?s.mobile:s.src;return `<video class="plate" src="${esc(src)}"${s.poster?` poster="${esc(s.poster)}"`:''} autoplay muted loop playsinline preload="auto" aria-label="${esc(s.cap)}"></video>`}
if(s.t==='embed')return `<iframe class="plate" src="${esc(s.src)}" title="${esc(s.cap)}" loading="lazy" allowfullscreen></iframe>`;
const rows=(s.rows||[]).map(r=>`<div class="tp-row"><span>${esc(r[0])}</span><p>${esc(r[1])}</p></div>`).join('');
const body=(s.body||[]).map(b=>`<p>${esc(b)}</p>`).join('');
return `<div class="plate text-plate">${s.kicker?`<p class="tp-kicker">${esc(s.kicker)}</p>`:''}<h2>${esc(s.title)}</h2>${s.sub?`<p class="tp-sub">${esc(s.sub)}</p>`:''}${rows?`<div class="tp-rows">${rows}</div>`:''}${body?`<div class="tp-body">${body}</div>`:''}</div>`}
function renderSlide(direction){
const p=activeProject,s=p.slides[imageIndex],f=$('#frame');
f.innerHTML=slideHTML(s,imageIndex);$('.slide-stage').classList.toggle('interactive',s.t==='embed');
$('#slide-count').textContent=(imageIndex+1)+' / '+p.slides.length;$('#slide-label').textContent=s.t==='text'?'':(s.cap||'');
const nx=p.slides[(imageIndex+1)%p.slides.length];if(nx&&nx.t==='img'){const im=new Image();im.src=nx.src}
if(direction&&!matchMedia('(prefers-reduced-motion: reduce)').matches){f.getAnimations().forEach(a=>a.cancel());f.animate([{opacity:0,transform:'translateX('+direction*25+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:220,easing:'ease-out'})}
}
function changeSlide(direction){
if(!activeProject||!activeProject.slides||!activeProject.slides.length||$('#project').hidden)return;
imageIndex=(imageIndex+direction+activeProject.slides.length)%activeProject.slides.length;renderSlide(direction);
}
function updateImage(){const p=activeProject;if(imageIndex===-1){$('#large-image').src='assets/'+p.id+'.webp';$('#large-image').alt=p.title;$('#image-caption').textContent=p.title;return}$('#large-image').src=imageSource(p.pages[imageIndex]);$('#large-image').alt=p.captions[imageIndex]||p.title+' 도면 및 이미지';$('#image-caption').textContent=`${imageIndex+1} / ${p.pages.length} — ${p.captions[imageIndex]||p.title}`}
function openImage(n,b){imageIndex=n;returnFocus=b;updateImage();$('#lightbox').showModal();document.body.classList.add('no-scroll')}
$('#lightbox-close').onclick=()=>$('#lightbox').close();$('#lightbox').onclose=()=>{document.body.classList.remove('no-scroll');returnFocus?.focus()};$('#image-prev').onclick=()=>{imageIndex=imageIndex<0?activeProject.pages.length-1:(imageIndex-1+activeProject.pages.length)%activeProject.pages.length;updateImage()};$('#image-next').onclick=()=>{imageIndex=(imageIndex+1)%activeProject.pages.length;updateImage()};document.addEventListener('keydown',e=>{if($('#lightbox').open){if(e.key==='ArrowLeft')$('#image-prev').click();if(e.key==='ArrowRight')$('#image-next').click()}else if(document.body.classList.contains('project-view')){if(e.key==='ArrowLeft')changeSlide(-1);if(e.key==='ArrowRight')changeSlide(1)}else if(e.key==='Escape'&&['#about','#contact','#index'].includes(location.hash))location.hash='';else if(!location.hash||location.hash.startsWith('#feature/')){if(e.key==='ArrowLeft')select(current-1);if(e.key==='ArrowRight')select(current+1)}});
window.addEventListener('hashchange',route);select(0);route();
