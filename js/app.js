(function(){
var C=window.CONFIG,P=window.PRODUCTS,$=function(s){return document.querySelector(s)};
var P1=C.PRICES[0][1];
function wa(t){return 'https://wa.me/'+(C.WA_NUMBER||'')+'?text='+encodeURIComponent(t)}
function img(s){return C.IMG+s+C.EXT}
function G(x){return x?T(x):''}
function rtl(){return LANG=='ar'}
function card(p){return '<a class="card" href="#/p/'+p.slug+'"><div class="im"><img loading="lazy" src="'+(p.image||img(p.slug))+'" alt="'+p.en+'"></div><div class="bd"><div class="br">'+p.brand+'</div><div class="nm">'+NM(p)+'</div><div class="pr">'+T('ميني 30 مل')+' · <b>'+M(P1)+'</b></div></div></a>'}
function offer(){var items=['<b>'+T('العرض ساري 24 ساعة')+'</b>',NFOR(1,299),NFOR(2,550),NFOR(3,750),T('شحن سريع'),T('دفع عند الاستلام')];var one=items.map(function(x){return '<span>'+x+'</span><i>✦</i>'}).join('');$('#offer').innerHTML='<div class="mq"><div class="mt">'+one+one+one+one+'</div></div>'}
var HERO=[['yumyum','ريحة <em>التريند</em>','Armaf Yum Yum، الأكثر طلبًا دلوقتي.'],['billie','غيّري <em>المعتاد</em>','Billie Eilish، فانيليا دافية بطابع مختلف.'],['labelle','أنوثة <em>جريئة</em>','La Belle Le Parfum، حضور لا يُنسى.'],['homme','حضورك <em>يسبقك</em>','برفانات أصلية بحجم ميني. اختار ريحتك وركّب باقتك.'],['libre','ريحتك <em>المفضلة</em> بحجم ميني','30 مل من الأصلي، تجرب وتغيّر براحتك.'],['bleu','جرّب أكتر <em>وادفع أقل</em>','باقات من 2 لحد 50 قطعة بسعر أوفر.'],['missdior','هدية <em>تليق</em> بيها','باقة 10 قطع فأكتر معاها هدية.']];
function catName(id){return T(id=='all'?'الكل':id=='men'?'رجالي':id=='women'?'حريمي':'نيش')}
function home(){
 var hs=HERO.map(function(h,i){return '<div class="slide'+(i?'':' on')+'"><img src="img/cut/'+h[0]+'.webp" alt=""><div class="kick">The Mini Collection</div><h1>'+T(h[1])+'</h1><p>'+T(h[2])+'</p><div><a class="btn" href="#shop">'+T('اكتشف المجموعة')+'</a></div></div>'}).join('');
 var cats=[['men','dior_sauvage'],['women','miss_dior'],['niche','lattafa_khamrah']].map(function(c){return '<a class="cat" href="#/c/'+c[0]+'"><img src="'+img(c[1])+'" alt=""><span>'+catName(c[0])+'</span></a>'}).join('');
 var best=P.filter(function(p){return p.best}).map(card).join('');
 var builderH='<section class="lil" id="builder"><div class="wrap"><div class="kick">Build Your Box</div><h2>'+T('ابني بوكسك بنفسك')+'</h2><div class="sub">'+T('اختار عدد القطع، وحط ريحاتك، والسعر والتوفير بيتحسبوا قدامك.')+'</div><div class="bsizes" id="bsizes"></div><div class="bl"><div class="bpanel" id="bpanel"></div><div class="bpick"><div class="chips" id="bchips"></div><div class="bgrid" id="bgrid"></div></div></div></div></section>';
 var BR=window.BRANDS||[];var brands=BR.length?'<section class="hband"><div class="wrap"><div class="kick">Arabic Houses</div><h2>'+T('بيوت العطور العربية')+'</h2><div class="houses">'+BR.map(function(b){return '<div class="house"><img src="'+b.image+'" alt="'+b.en+'" loading="lazy"></div>'}).join('')+'</div></div></section>':'';
 var BX=window.BOXES||[];var boxes=BX.length?'<section id="boxes"><div class="wrap"><div class="kick">Gift Boxes</div><h2>'+T('عروض البوكسات')+'</h2><div class="sub">'+T('بوكسات جاهزة للهدية أو للتجربة. الأسعار على نفس سلم الباقات.')+'</div><div class="grid">'+BX.map(function(b){return '<div class="card"><div class="im box"><img src="'+b.image+'" alt=""></div><div class="bd"><div class="nm">'+T(b.title)+'</div><div class="pr">'+T(b.items||'')+'</div><div class="pr"><b>'+M(b.price)+'</b></div><a class="btn bsm" target="_blank" rel="noopener" href="'+wa(T('السلام عليكم، عايز أطلب')+' '+T(b.title)+' ('+T(b.items||'')+')')+'">'+T('اطلب الآن')+'</a>'+(b.n?'<a class="blink" href="#/build/'+b.n+'">'+T('اختار ريحاتك بنفسك')+'</a>':'')+'</div></div>'}).join('')+'</div></div></section>':'';
 var tiers=C.PRICES.map(function(t){return '<div class="tier'+(t[2]?' big':'')+'"><div class="n">'+PC(t[0])+'</div><div class="p">'+M(t[1])+'</div><div class="g">'+G(t[2])+'</div></div>'}).join('');
 var cmpRows=[['الأصالة','برفان أصلي بحجم ميني','اسم تجاري مقلد'],['الثبات','ثبات البرفان الأصلي','غالباً أقل'],['الفوحان','فوحان الريحة الحقيقية','غالباً أخف'],['الزيوت','تركيز البرفان الأصلي','زيوت مخففة'],['الدفع','عربون 50% والباقي عند الاستلام','غالباً دفع كامل مقدماً']].map(function(r){return '<div class="cl">'+T(r[0])+'</div><div class="cv us">'+T(r[1])+'</div><div class="cv">'+T(r[2])+'</div>'}).join('');
 var faq=[['البرفان أصلي؟','أيوه، كلها برفانات أصلية بحجم ميني 30 مل.'],['إزاي أطلب؟','ابعت اسم البرفانات، والاسم والعنوان والتليفون على واتساب.'],['الدفع إزاي؟','50% عربون لتأكيد الطلب، والباقي كاش عند الاستلام.'],['العرض لحد إمتى؟','العرض ساري 24 ساعة'],['ينفع أركّب باقة من ريحات مختلفة؟','أيوه، اختار أي ريحات وهنحسبها على سعر الباقة.']].map(function(f){return '<details><summary>'+T(f[0])+'</summary><p>'+T(f[1])+'</p></details>'}).join('');
 var steps=[['اختار ريحتك','من الموقع أو ابعت لنا الأسماء على واتساب.'],['ابعت بياناتك','الاسم، العنوان، ورقم التليفون.'],['ادفع 50% عربون','العربون بيأكد الطلب. الباقي كاش عند الاستلام.']].map(function(s,i){return '<div class="step"><div class="no">'+(i+1)+'</div><div><b>'+T(s[0])+'</b><span>'+T(s[1])+'</span></div></div>'}).join('');
 var trust=[['أصلي 100%','برفانات أصلية بحجم ميني 30 مل.'],['الدفع كاش','50% عربون والباقي عند الاستلام.'],['باقات مرنة','من قطعة واحدة لحد 50 قطعة.'],['طلب سهل','كله على واتساب بدون تسجيل.']].map(function(s){return '<div class="tr"><b>'+T(s[0])+'</b><span>'+T(s[1])+'</span></div>'}).join('');
  var nx=rtl()?'›':'‹',pv=rtl()?'‹':'›';
 return '<div class="hero" id="hero">'+hs+'<div class="dots">'+HERO.map(function(_,i){return '<i class="'+(i?'':'on')+'"></i>'}).join('')+'</div></div>'+builderH+
 '<section><div class="wrap"><div class="kick">Categories</div><h2>'+T('تسوق حسب القسم')+'</h2><div class="cats">'+cats+'</div></div></section>'+
'<section class="lil"><div class="wrap"><div class="kick">Best Sellers</div><h2>'+T('الأكثر طلباً')+'</h2><div class="sub">'+T('اختيارات العملاء')+'</div><div class="car"><button class="cb p" data-d="1" aria-label="'+T('التالي')+'">'+nx+'</button><div class="scroller" id="bs">'+best+'</div><button class="cb n" data-d="-1" aria-label="'+T('السابق')+'">'+pv+'</button></div><div class="cprog"><i id="cp"></i></div></div></section>'+
 boxes+'<section id="shop"><div class="wrap"><div class="kick">The Collection</div><h2>'+T('كل الريحات')+'</h2><input class="search" id="q" placeholder="'+T('ابحث عن اسم أو ماركة')+'"><div class="chips" id="chips"></div><div class="grid" id="grid"></div><button class="btn ghost more" id="more">'+T('عرض المزيد')+'</button></div></section>'+
 '<section class="band" id="bundles"><div class="wrap"><div class="kick">Bundles</div><h2>'+T('الباقات')+'</h2><div class="sub">'+T('كل ما تزود العدد، السعر بيوفر. ')+T('العرض ساري 24 ساعة')+'.</div><div class="tiers">'+tiers+'</div><p style="text-align:center;margin-top:18px"><a class="btn" id="bw" target="_blank" rel="noopener">'+T('اطلب باقتك الآن')+'</a></p></div></section>'+
 '<section><div class="wrap"><div class="kick">How it works</div><h2>'+T('الطلب بسيط')+'</h2><div class="steps">'+steps+'</div></div></section>'+
 '<section class="lil"><div class="wrap"><div class="kick">Why Farida</div><h2>'+T('ليه فريدة؟')+'</h2><div class="trust">'+trust+'</div></div></section>'+
 '<section><div class="wrap"><div class="kick">Compare</div><h2>'+T('إحنا vs غيرنا')+'</h2><div class="sub">'+T('ليه الأوريجينال ميني أحسن من التقليد.')+'</div><div class="cmp"><div class="ch"></div><div class="ch us">'+T('فريدة')+'</div><div class="ch">'+T('التقليد')+'</div>'+cmpRows+'</div></div></section>'+
 '<section><div class="wrap"><div class="kick">FAQ</div><h2>'+T('أسئلة شائعة')+'</h2>'+faq+'</div></section>'+brands}
function filt(cat,q){return P.filter(function(p){return !p.hidden&&(cat=='all'||p.cats.indexOf(cat)>-1)&&(!q||(p.en+' '+p.ar).toLowerCase().indexOf(q.toLowerCase())>-1)})}
function shop(cat0){var cat=cat0||'all',n=12,q='';
 var ch=$('#chips');ch.innerHTML=C.CATS.map(function(c){return '<button class="chip'+(c[0]==cat?' on':'')+'" data-c="'+c[0]+'">'+catName(c[0])+'</button>'}).join('');
 function draw(){var l=filt(cat,q);$('#grid').innerHTML=l.slice(0,n).map(card).join('');$('#more').style.display=l.length>n?'':'none'}
 ch.onclick=function(e){var c=e.target.dataset.c;if(!c)return;cat=c;n=12;[].forEach.call(ch.children,function(b){b.classList.toggle('on',b.dataset.c==c)});draw()};
 $('#q').oninput=function(e){q=e.target.value;n=12;draw()};$('#more').onclick=function(){n+=12;draw()};draw()}
function product(slug){var p=P.filter(function(x){return x.slug==slug})[0];if(!p)return '<div class="wrap"><p style="padding:60px 0">'+T('المنتج غير موجود.')+' <a href="#/" style="color:var(--pu)">'+T('الرئيسية')+'</a></p></div>';
 var rel=P.filter(function(x){return x.slug!=slug&&x.cats[0]==p.cats[0]}).slice(0,8).map(card).join('');
 var rows=C.PRICES.map(function(t){var sv=t[0]*P1-t[1];return '<tr><td>'+PC(t[0])+(t[2]?' '+G(t[2]):'')+(sv>0?'<small class="sv">'+T('توفر ')+M(sv)+'</small>':'')+'</td><td>'+M(t[1])+'</td></tr>'}).join('');
 return '<div class="wrap"><div class="crumb"><a href="#/">'+T('الرئيسية')+'</a> / '+p.brand+'</div><div class="pd"><div class="big"><img src="'+(p.image||img(p.slug))+'" alt="'+p.en+'"><svg class="stamp" viewBox="0 0 100 100"><defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text font-size="9.5" letter-spacing="2.2" fill="#7035A5" font-family="Almarai" font-weight="800"><textPath href="#c">ORIGINAL · MINI 30ML · ORIGINAL · MINI 30ML ·</textPath></text><circle cx="50" cy="50" r="20" fill="#7035A5"/><text x="50" y="55" text-anchor="middle" font-size="13" fill="#fff" font-family="Corm" font-weight="700">30</text></svg></div><div><div class="kick">'+p.brand+'</div><h1>'+NM(p)+'</h1><div class="en">'+(rtl()?p.en:p.ar)+'</div><span class="size">'+T('ميني 30 مل · أصلي')+'</span><table class="pt">'+rows+'</table><a class="btn" id="pw" target="_blank" rel="noopener" style="width:100%">'+T('اطلب الآن')+'</a>'+socialRow('sm on-light')+'<div class="note">'+T('50% عربون لتأكيد الطلب والباقي كاش عند الاستلام. ')+T('العرض ساري 24 ساعة')+'.</div><div class="pfaq"><details><summary>'+T('البرفان أصلي؟')+'</summary><p>'+T('أيوه، أصلي بحجم ميني 30 مل.')+'</p></details><details><summary>'+T('إزاي أطلب؟')+'</summary><p>'+T('اضغط اطلب الآن وهيفتح واتساب برسالة جاهزة، وابعت الاسم والعنوان والتليفون.')+'</p></details><details><summary>'+T('الدفع إزاي؟')+'</summary><p>'+T('50% عربون يأكد الطلب والباقي كاش عند الاستلام.')+'</p></details></div></div></div><section style="padding-top:0"><h2>'+T('ممكن يعجبك كمان')+'</h2><div class="scroller">'+rel+'</div></section></div>';
}
var BS={n:3,sel:[],cat:'all'};
function ladder(n){return C.PRICES.filter(function(x){return x[0]==n})[0]}
function pname(s){return NM(P.filter(function(x){return x.slug==s})[0])}
function builder(){
 var sizes=[3,5,6,10,20,50];var sz=$('#bsizes');if(!sz)return;
 sz.innerHTML=sizes.map(function(n){return '<button class="chip'+(n==BS.n?' on':'')+'" data-n="'+n+'">'+PC(n)+'</button>'}).join('');
 sz.onclick=function(e){var n=+e.target.dataset.n;if(!n)return;BS.n=n;BS.sel=BS.sel.slice(0,n);builder()};
 $('#bchips').innerHTML=C.CATS.map(function(c){return '<button class="chip'+(c[0]==BS.cat?' on':'')+'" data-c="'+c[0]+'">'+catName(c[0])+'</button>'}).join('');
 $('#bchips').onclick=function(e){var c=e.target.dataset.c;if(!c)return;BS.cat=c;builder()};
 $('#bgrid').innerHTML=filt(BS.cat,'').map(function(p){var on=BS.sel.indexOf(p.slug)>-1;return '<button class="bi'+(on?' on':'')+'" data-s="'+p.slug+'"><div class="bim"><img loading="lazy" src="'+(p.image||img(p.slug))+'" alt=""></div><span>'+NM(p)+'</span></button>'}).join('');
 $('#bgrid').onclick=function(e){var b=e.target.closest('.bi');if(!b)return;var s=b.dataset.s,i=BS.sel.indexOf(s);if(i>-1)BS.sel.splice(i,1);else if(BS.sel.length<BS.n)BS.sel.push(s);builder()};
 panel()}
function panel(){
 var t=ladder(BS.n),price=t[1],single=BS.n*P1,save=single-price,left=BS.n-BS.sel.length;
 var slots='';for(var i=0;i<BS.n;i++){var s=BS.sel[i];slots+='<div class="slot'+(s?' f':'')+'">'+(s?'<img src="'+((P.filter(function(x){return x.slug==s})[0]||{}).image||img(s))+'" alt=""><button data-r="'+s+'" aria-label="'+T('حذف')+'">×</button>':'<span>'+(i+1)+'</span>')+'</div>'}
 var names=BS.sel.map(pname);
 var msg=T('السلام عليكم، عايز أطلب')+' '+({ar:'بوكس',en:'a box of',pt:'um box de',es:'una caja de'}[LANG])+' '+PC(BS.n)+' '+T('ميني 30 مل')+' ('+M(price)+(t[2]?' '+G(t[2]):'')+'):\n'+names.map(function(n,i){return (i+1)+'. '+n}).join('\n');
 var el=$('#bpanel');
 el.innerHTML='<h3>'+T('بوكسك')+'</h3><div class="slots n'+BS.n+'">'+slots+'</div><div class="bprog"><i style="width:'+(BS.sel.length/BS.n*100)+'%"></i></div><div class="bmsg">'+(left?T('فاضل ')+PC(left):T('البوكس جاهز'))+'</div><div class="brow"><span>'+T('سعر البوكس')+'</span><b>'+M(price)+'</b></div><div class="brow"><span>'+T('لو اشتريتهم لوحدهم')+'</span><s>'+M(single)+'</s></div><div class="brow sv"><span>'+T('توفيرك')+'</span><b>'+M(save)+'</b></div>'+(t[2]?'<div class="gift">'+G(t[2])+' '+T('مجاناً مع البوكس')+'</div>':'')+(left?'<button class="btn" disabled style="width:100%;opacity:.5">'+T('أكمل اختيار القطع')+'</button>':'<a class="btn" target="_blank" rel="noopener" style="width:100%" href="'+wa(msg)+'">'+T('اطلب الآن')+'</a>')+'<div class="note">'+T('50% عربون والباقي عند الاستلام.')+'</div>';
 el.onclick=function(e){var r=e.target.dataset.r;if(!r)return;BS.sel.splice(BS.sel.indexOf(r),1);builder()}
}
function carousel(){var s=$('#bs');if(!s)return;var p=$('#cp');function up(){var m=s.scrollWidth-s.clientWidth;var r=m?Math.abs(s.scrollLeft)/m:1;p.style.width=Math.max(12,r*100)+'%'}s.addEventListener('scroll',up);up();document.querySelectorAll('.cb').forEach(function(b){b.onclick=function(){s.scrollBy({left:-(+b.dataset.d)*s.clientWidth*0.8,behavior:'smooth'})}})}
var timer;
function route(){clearInterval(timer);var h=location.hash,a=$('#app'),m;
 if(m=h.match(/^#\/p\/(.+)/)){a.innerHTML=product(m[1]);var p=P.filter(function(x){return x.slug==m[1]})[0];if(p)$('#pw').href=wa(T('السلام عليكم، عايز أطلب')+' '+NM(p)+' ('+T('ميني 30 مل')+')');document.title=(p?NM(p)+' | ':'')+T('فريدة استور');window.scrollTo(0,0)}
 else{a.innerHTML=home();document.title=T('فريدة استور | برفانات أصلية ميني 30 مل');var cm=h.match(/^#\/c\/(.+)/);shop(cm&&cm[1]);carousel();builder();var bd=h.match(/^#\/build\/(\d+)/);if(bd){BS.n=+bd[1];BS.sel=[];builder();setTimeout(function(){$('#builder').scrollIntoView()},50)}if(cm)setTimeout(function(){$('#shop').scrollIntoView()},50);var bm=h.match(/^#\/b\/(.+)/);if(bm){var b=(window.BRANDS||[]).filter(function(x){return x.id==bm[1]})[0];if(b){var qi=$('#q');qi.value=b.en;qi.dispatchEvent(new Event('input'));setTimeout(function(){$('#shop').scrollIntoView()},50)}}
  var s=document.querySelectorAll('.slide'),d=document.querySelectorAll('.dots i'),i=0;timer=setInterval(function(){s[i].classList.remove('on');d[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on');d[i].classList.add('on')},4500);
  $('#bw').href=wa(T('السلام عليكم، عايز أطلب باقة ميني 30 مل'))}
}
function chrome(){var L=LANGS.filter(function(x){return x[0]==LANG})[0];document.documentElement.lang=LANG;document.documentElement.dir=L[2];
 var meta=document.querySelector('meta[name=description]');if(meta)meta.content=T('برفانات أصلية بحجم ميني 30 مل. اطلب الآن وادفع 50% عربون والباقي عند الاستلام.');
 document.querySelectorAll('[data-i18n]').forEach(function(e){e.textContent=T(e.dataset.i18n)});
 document.querySelectorAll('.logo .ar').forEach(function(e){e.textContent=rtl()?'فريدة استور':'Farida Store'});
 var g=wa(T('السلام عليكم، عايز أطلب من فريدة استور'));$('#fab').href=g;$('#waFoot').href=g;offer()}
var sel=$('#lang');sel.innerHTML=LANGS.map(function(l){return '<option value="'+l[0]+'"'+(l[0]==LANG?' selected':'')+'>'+l[1]+'</option>'}).join('');
sel.onchange=function(){LANG=sel.value;localStorage.setItem('farida_lang',LANG);chrome();route()};
$('#menuBtn').onclick=function(){location.hash='#shop'};
window.addEventListener('hashchange',function(){if(location.hash=='#shop'){if(!$('#shop'))location.hash='#/';else $('#shop').scrollIntoView();return}route()});
chrome();route();
})();

/* social icons */
function socialRow(cls){
 var S=(window.CONFIG&&CONFIG.SOCIAL)||{},h='';
 var IC={fb:'<svg viewBox="0 0 24 24"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>',
         ig:'<svg viewBox="0 0 24 24"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
         tt:'<svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>'};
 [['fb','فيسبوك'],['ig','إنستجرام'],['tt','تيك توك']].forEach(function(x){
  if(S[x[0]])h+='<a href="'+S[x[0]]+'" aria-label="'+x[1]+'" target="_blank" rel="noopener">'+IC[x[0]]+'</a>'});
 return h?'<div class="social '+cls+'">'+h+'</div>':'';
}
function wireFooterSocial(){
 var box=document.getElementById('socialFoot'); if(!box)return;
 var S=(window.CONFIG&&CONFIG.SOCIAL)||{},n=0;
 [['fb','facebook'],['ig','instagram'],['tt','tiktok']].forEach(function(x){
  var el=box.querySelector('[data-s="'+x[1]+'"]'); if(!el)return;
  if(S[x[0]]){el.href=S[x[0]];el.hidden=false;n++;}else{el.hidden=true;}
 });
 box.hidden=(n===0);
}
wireFooterSocial();
