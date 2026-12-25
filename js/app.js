const T={
en:{home:'Home',products:'Products',contact:'Contact',about:'About',tagline:'Your passion, framed.',badge:'Premium Canvas Prints | Delivery Across Algeria',h1a:'Turn your walls',h1b:'into art.',sub:'Discover unique canvas prints inspired by anime, gaming, movies, and creative art. Make your space reflect your personality.',explore:'Explore Collection',discover:'Discover Our Art',note:'custom orders too!',catT:'Explore our art',catD:'Find the perfect artwork for your space.',colT:'Our collection',colD:'Discover artwork that makes every space unique.',search:'Search by name',sort:'Sort products',sDef:'Featured',sAz:'Name: A to Z',sZa:'Name: Z to A',sLo:'Price: low to high',sHi:'Price: high to low',all:'All Products',game:'Gaming',anime:'Anime',art:'Art',casual:'Casual',gameD:'Video games, gaming culture and iconic characters.',animeD:'Anime-inspired canvas prints and illustrations.',artD:'Graphic art, artistic compositions and visual designs.',casualD:'Aesthetic, everyday decor for homes, cafés and shops.',view:'View Details',count:'artworks',none:'No artwork matches. Try another name or category.',reset:'Show all products',cur:'DZD',sample:'Demo catalogue: product names and prices are samples.',desc:'Digitally printed on canvas. Sizes and custom versions can be discussed on Instagram.',order:'Ask about it on Instagram',close:'Close',abT:'About ART CADRE DZ',abP:'ART CADRE DZ brings creativity to your walls through unique digital canvas printing. From anime and gaming to graphic art and your favorite TV shows, we turn your interests into personalized decorations.',f1:'Home Decoration',f2:'Custom Canvas Printing',f3:'Personalized Artwork',f4:'Delivery Across Algeria',coT:'Your idea, on canvas',coP:'Send us the picture or theme you have in mind on Instagram: @art.cadre.dz',ig:'Message us on Instagram',deliver:'Delivery to the 58 wilayas of Algeria',top:'Back to top'},
ar:{home:'الرئيسية',products:'المنتجات',contact:'اتصل بنا',about:'من نحن',tagline:'شغفك في إطار',badge:'لوحات كانفاس فاخرة | توصيل في كل الجزائر',h1a:'حوّل جدرانك',h1b:'إلى فن.',sub:'اكتشف لوحات كانفاس مميزة مستوحاة من الأنمي والألعاب والأفلام والفن الإبداعي، واجعل مساحتك تعبّر عن شخصيتك.',explore:'تصفّح المجموعة',discover:'اكتشف فننا',note:'ونطبع حسب الطلب!',catT:'استكشف فننا',catD:'اعثر على اللوحة المثالية لمساحتك.',colT:'مجموعتنا',colD:'أعمال فنية تجعل كل مساحة فريدة.',search:'ابحث بالاسم',sort:'ترتيب المنتجات',sDef:'المختارة',sAz:'الاسم: تصاعدي',sZa:'الاسم: تنازلي',sLo:'السعر: من الأقل',sHi:'السعر: من الأعلى',all:'كل المنتجات',game:'الألعاب',anime:'الأنمي',art:'الفن',casual:'ديكور يومي',gameD:'ألعاب الفيديو وثقافة اللاعبين وشخصيات أيقونية.',animeD:'لوحات ورسومات مستوحاة من الأنمي.',artD:'فن غرافيكي وتكوينات وتصاميم إبداعية.',casualD:'ديكور أنيق للمنازل والمقاهي والمحلات.',view:'عرض التفاصيل',count:'عمل فني',none:'لا توجد نتائج. جرّب اسمًا أو فئة أخرى.',reset:'عرض كل المنتجات',cur:'دج',sample:'كتالوج تجريبي: أسماء المنتجات وأسعارها أمثلة فقط.',desc:'طباعة رقمية على قماش الكانفاس. يمكن الاتفاق على المقاسات والتعديلات عبر إنستغرام.',order:'استفسر عنها على إنستغرام',close:'إغلاق',abT:'من نحن',abP:'ART CADRE DZ تضيف الإبداع إلى جدرانك عبر طباعة رقمية مميزة على الكانفاس. من الأنمي والألعاب إلى الفن الغرافيكي ومسلسلاتك المفضلة، نحوّل اهتماماتك إلى ديكور خاص بك.',f1:'ديكور المنزل',f2:'طباعة كانفاس حسب الطلب',f3:'أعمال فنية بلمستك',f4:'توصيل في كل الجزائر',coT:'فكرتك على الكانفاس',coP:'أرسل لنا الصورة أو الموضوع الذي تريده على إنستغرام: ‎@art.cadre.dz',ig:'راسلنا على إنستغرام',deliver:'التوصيل إلى 58 ولاية جزائرية',top:'العودة إلى الأعلى'}};
/* id | image | category | price (DZD, demo) | English name | Arabic name | English description | Arabic description */
const P=`ac-01|demon-slayer-moonlit|anime|3500|Demon Slayer Moonlit Poster|بوستر قاتل الشياطين تحت ضوء القمر|Tanjiro and Nezuko among sweeping blue waves under a moonlit sky.|تانجيرو ونيزوكو وسط أمواج زرقاء تحت سماء مقمرة.
ac-02|solo-leveling-shadow|anime|3500|Solo Leveling Shadow Portrait|بورتريه الظل من سولو ليفلينغ|A shadowy profile with a glowing eye, wrapped in violet-blue flames.|ملامح في الظل بعين متوهجة وسط لهب بنفسجي مزرق.
ac-03|gojo-violet-infinity|anime|3600|Gojo’s Violet Infinity Poster|بوستر غوجو واللانهاية البنفسجية|Gojo reaching forward through swirls of violet energy.|غوجو يمد يده وسط دوامات من الطاقة البنفسجية.
ac-04|luffy-joyful-adventure|anime|3400|Luffy’s Joyful Adventure Poster|بوستر مغامرة لوفي المرحة|Luffy laughing under a bright blue sky, the pirate flag behind him.|لوفي يضحك تحت سماء زرقاء وخلفه علم القراصنة.
ac-05|madara-blood-moon|anime|3500|Madara Under the Blood Moon|مادارا تحت القمر الدموي|Madara in deep reds and black beneath a huge blood moon.|مادارا بألوان الأحمر الداكن والأسود تحت قمر دموي ضخم.
ac-06|naruto-ember-moon|anime|3500|Naruto Under the Ember Moon|ناروتو تحت قمر الجمر|Naruto against a warm orange moon and the Hidden Leaf village.|ناروتو أمام قمر برتقالي دافئ وقرية الورق.
ac-07|sukuna-blood-moon|anime|3600|Sukuna Beneath the Blood Moon|سوكونا تحت القمر الدموي|Sukuna surrounded by crimson smoke under a red moon.|سوكونا يحيط به دخان قرمزي تحت قمر أحمر.
ac-08|cod-warzone|game|3200|Call of Duty: Warzone Poster|بوستر كول أوف ديوتي: وارزون|A masked operator in a gritty grey and red battle scene.|جندي مقنّع في مشهد قتالي بالرمادي والأحمر.
ac-09|gta-v|game|3600|Grand Theft Auto V Poster|بوستر جي تي إيه 5|Michael, Franklin and Trevor against the Los Santos skyline.|مايكل وفرانكلين وتريفور أمام أفق لوس سانتوس.
ac-10|gta-vi-neon|game|3800|Neon GTA VI Poster|بوستر جي تي إيه 6 بألوان النيون|Neon pinks and purples, palm trees and a sunset city mood.|ألوان نيون وردية وبنفسجية ونخيل وأجواء الغروب.
ac-11|san-andreas-sunset|game|3200|San Andreas Sunset Poster|بوستر غروب سان أندرياس|CJ in the orange glow of a Los Santos sunset.|سي جي في وهج غروب لوس سانتوس البرتقالي.
ac-12|mercedes-benz-showroom|art|3000|Mercedes-Benz Showroom Poster|بوستر صالة عرض مرسيدس بنز|A black Mercedes-Benz under an illuminated star.|سيارة مرسيدس سوداء تحت النجمة المضيئة.
ac-13|rustic-pizza|casual|2600|Rustic Pizza Cheese Pull Poster|بوستر البيتزا الريفية بالجبن الممدود|A stretchy cheese slice, made for pizzerias and kitchens.|شريحة بجبن ممدود، مناسبة للمطاعم والمطابخ.
ac-14|vintage-barber-shop|casual|2800|Vintage Barber Shop Wall Art|لوحة صالون الحلاقة الكلاسيكي|A classic barber pole and chair in warm lamplight.|عمود الحلاقة والكرسي الكلاسيكي تحت ضوء دافئ.`.split('\n').map(l=>{const[id,img,cat,price,en,ar,den,dar]=l.split('|');return{id,img,cat,price:+price,en,ar,den,dar}});
const $=s=>document.querySelector(s),src=n=>`assets/img/products/${n}.webp`,art=n=>`assets/img/art/${n}.webp`;
const store=(s,k,v)=>{try{return v===undefined?s().getItem(k):s().setItem(k,v)}catch{return null}};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,G=window.gsap;
let lang=store(()=>localStorage,'lang')||'en',filter='all';
const t=k=>T[lang][k],money=n=>`${n.toLocaleString('en-US')} ${t('cur')}`;

function setFilter(f){filter=f;render()}
function render(){
  const q=$('#q').value.trim().toLowerCase(),s=$('#sort').value;
  let L=P.filter(p=>(filter==='all'||p.cat===filter)&&(p.en+' '+p.ar).toLowerCase().includes(q));
  if(s)L.sort((a,b)=>s==='lo'?a.price-b.price:s==='hi'?b.price-a.price:(s==='az'?1:-1)*a[lang].localeCompare(b[lang],lang));
  $('#filters').innerHTML=['all','game','anime','art','casual'].map(c=>`<button type="button" data-f="${c}" aria-pressed="${c===filter}">${t(c)}</button>`).join('');
  $('#count').textContent=L.length?`${L.length} ${t('count')}`:t('none');
  $('#grid').innerHTML=L.length?L.map(p=>`<article class="item"><div class="pic"><img src="${src(p.img)}" alt="${p[lang]}" loading="lazy" decoding="async" width="800" height="1200"></div><h3>${p[lang]}</h3><p><span>${t(p.cat)}</span><strong>${money(p.price)}</strong></p><button type="button" class="btn" data-p="${p.id}">${t('view')}</button></article>`).join(''):`<button type="button" class="btn yellow" data-reset>${t('reset')}</button>`;
  if(G&&!still)G.from('#grid>*',{opacity:0,y:20,duration:.35,stagger:.03,clearProps:'all'});
}
function apply(){
  const d=document.documentElement;d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  $('#lang').textContent=lang==='en'?'العربية':'English';
  $('#q').placeholder=t('search');$('#q').ariaLabel=t('search');$('#sort').ariaLabel=t('sort');
  $('#cats').innerHTML=[['game','gta-v'],['anime','gojo-violet-infinity'],['art','mercedes-benz-showroom'],['casual','rustic-pizza']].map(([c,i])=>`<button type="button" class="cat" data-c="${c}"><img src="${art(i)}" alt="" loading="lazy"><span><b>${t(c)}</b>${t(c+'D')}</span></button>`).join('');
  render();
}
$('#lang').onclick=()=>{lang=lang==='en'?'ar':'en';store(()=>localStorage,'lang',lang);apply()};
$('#q').oninput=$('#sort').onchange=render;
const menu=open=>{$('#menu').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)};
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const modal=$('#modal');
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-f],[data-c],[data-p],[data-reset],#menu a');
  if(e.target===modal||e.target.closest('.x'))return modal.close();
  if(!el)return;
  if(el.matches('#menu a'))menu(false);
  if(el.dataset.f)setFilter(el.dataset.f);
  if(el.dataset.c){$('#q').value='';setFilter(el.dataset.c);$('#products').scrollIntoView()}
  if('reset'in el.dataset){$('#q').value='';setFilter('all')}
  if(el.dataset.p){
    const p=P.find(x=>x.id===el.dataset.p);
    modal.innerHTML=`<div class="detail"><img src="${src(p.img)}" alt="${p[lang]}"><div><button type="button" class="x" aria-label="${t('close')}">×</button><span>${t(p.cat)}</span><h3>${p[lang]}</h3><strong>${money(p.price)}</strong><p>${p['d'+lang]}</p><p>${t('desc')}</p><a class="btn yellow" target="_blank" rel="noopener" href="https://www.instagram.com/art.cadre.dz/?hl=en">${t('order')}</a></div></div>`;
    modal.showModal();
    if(G&&!still)G.from(modal.firstElementChild,{y:40,opacity:0,duration:.35,clearProps:'all'});
  }
});
const onScroll=()=>$('#nav').classList.toggle('solid',scrollY>20);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Curved draggable gallery, adapted from the original hero */
const row=$('#row'),ART=['demon-slayer-moonlit','gta-vi-neon','luffy-joyful-adventure','mercedes-benz-showroom','gojo-violet-infinity','san-andreas-sunset','naruto-ember-moon','vintage-barber-shop','madara-blood-moon','cod-warzone','sukuna-blood-moon','rustic-pizza'];
const cards=ART.map(n=>{const el=document.createElement('div');el.className='card';el.innerHTML=`<img src="${art(n)}" alt="" draggable="false">`;row.append(el);return el});
let offset=0,vel=0,drag=null,seen=true,last=0;
function draw(){
  const W=row.clientWidth,H=row.clientHeight,pitch=H*.55,span=pitch*cards.length,half=Math.max(W/2,1);
  cards.forEach((el,i)=>{
    const x=(((i*pitch-offset+span/2)%span)+span)%span-span/2;
    const d=Math.min(Math.abs(x)/half,1.4),w=pitch*(.86+.16*d*d),h=H*(.74+.24*d*d);
    const edge=e=>H*(.74+.24*Math.min(Math.abs(e)/half,1.4)**2);
    const a=(h-edge(x-w/2))/2,b=(h-edge(x+w/2))/2;
    Object.assign(el.style,{width:w+'px',height:h+'px',transform:`translate(${W/2+x*(1+.07*d*d)-w/2}px,${(H-h)/2}px)`,clipPath:`polygon(0 ${a}px,100% ${b}px,100% ${h-b}px,0 ${h-a}px)`});
  });
}
row.onpointerdown=e=>{drag={x:e.clientX,t:e.timeStamp};vel=0;row.setPointerCapture(e.pointerId)};
row.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x;offset-=dx;vel=-dx/Math.max(e.timeStamp-drag.t,8)*1000;drag={x:e.clientX,t:e.timeStamp}};
row.onpointerup=row.onpointercancel=e=>{if(drag&&e.timeStamp-drag.t>80)vel=0;drag=null};
new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(row);
requestAnimationFrame(function tick(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(seen){if(!drag){offset+=(still?0:vel+40)*dt;vel*=Math.pow(.05,dt)}draw()}
  requestAnimationFrame(tick);
});
apply();

/* Intro: once per tab session, click or press a key to skip */
(function(){
  const intro=$('#intro'),logo=$('#introLogo'),root=document.documentElement;
  const off=()=>{root.classList.remove('play-intro');intro.remove()};
  if(!G||still||location.hash.length>1||store(()=>sessionStorage,'intro'))return off();
  store(()=>sessionStorage,'intro','1');
  intro.style.display='grid';
  const target=$('#navLogo');G.set(target,{opacity:0});
  const centre=el=>{const r=el.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,w:r.width}};
  /* wait for the PNG so the entrance never animates an empty box */
  logo.decode().catch(()=>{}).then(()=>{
    let tl;
    const skip=()=>tl.progress(1),done=()=>{off();G.set(target,{opacity:1});removeEventListener('keydown',skip);removeEventListener('resize',skip)};
    tl=G.timeline({onComplete:done});
    tl.fromTo(logo,{scale:.8,y:24,rotation:-7,opacity:0},{scale:1,y:0,rotation:0,opacity:1,duration:.9,ease:'power3.out'},.15)
      .fromTo('#intro p',{y:14,opacity:0},{y:0,opacity:1,duration:.45},'-=.3')
      .to('#intro p',{opacity:0,duration:.25},'+=.8')
      .to(logo,{x:()=>centre(target).x-centre(logo).x,y:()=>centre(target).y-centre(logo).y,scale:()=>centre(target).w/centre(logo).w,duration:.8,ease:'power3.inOut'})
      .to('#intro .wipe',{yPercent:-100,duration:.8,ease:'power3.inOut'},'<')
      .from('.badge,h1 span,.sub,#row,.ctas',{y:30,opacity:0,duration:.55,stagger:.08,clearProps:'all'},'-=.35');
    intro.onclick=skip;addEventListener('keydown',skip);addEventListener('resize',skip);
  });
})();
