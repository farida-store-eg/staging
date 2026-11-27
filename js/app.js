(function(){
var C=window.CONFIG,P=window.PRODUCTS,$=function(s){return document.querySelector(s)};
var P1=C.PRICES[0][1];
function wa(t){return 'https://wa.me/'+(C.WA_NUMBER||'')+'?text='+encodeURIComponent(t)}
function img(s){return C.IMG+s+C.EXT}
function G(x){return x?T(x):''}
function rtl(){return LANG=='ar'}
function card(p){return '<a class="card" href="#/p/'+p.slug+'"><div class="im"><img loading="lazy" src="'+(p.image||img(p.slug))+'" alt="'+p.en+'"></div><div class="bd"><div class="br">'+p.brand+'</div><div class="nm">'+NM(p)+'</div><div class="pr">'+T('ميني 30 مل')+' · <b>'+M(P1)+'</b></div></div></a>'}
function offer(){var items=['<b>'+T('العرض ساري 24 ساعة')+'</b>',NFOR(1,299),NFOR(2,550),NFOR(3,750),T('شحن سريع'),T('دفع عند الاستلام')];var one=items.map(function(x){return '<span>'+x+'</span><i>✦</i>'}).join('');$('#offer').innerHTML='<div class="mq"><div class="mt">'+one+one+one+one+'</div></div>'}
var HERO=[['homme','حضورك <em>يسبقك</em>','برفانات أصلية بحجم ميني. اختار ريحتك وركّب باقتك.'],['libre','ريحتك <em>المفضلة</em> بحجم ميني','30 مل من الأصلي، تجرب وتغيّر براحتك.'],['bleu','جرّب أكتر <em>وادفع أقل</em>','باقات من 2 لحد 50 قطعة بسعر أوفر.'],['missdior','هدية <em>تليق</em> بيها','باقة 10 قطع فأكتر معاها هدية.']];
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
  var nw=P.filter(function(p){return p.new});
 var newSec=nw.length?'<section><div class="wrap"><div class="kick">New In</div><h2>'+T('وصل حديثًا من المورد')+'</h2><div class="sub">'+T('ميني 30 مل من عساف وابراك وBM9 وكايالي، بصور حقيقية من شغل المورد.')+'</div><div class="nstrip"><img src="img/new/tray.jpg" alt="" loading="lazy"><img src="img/new/shelf.jpg" alt="" loading="lazy"><img src="img/new/coffret.jpg" alt="" loading="lazy"></div><div class="scroller">'+nw.map(card).join('')+'</div></div></section>':'';
 var nx=rtl()?'›':'‹',pv=rtl()?'‹':'›';
 return builderH+'<div class="hero" id="hero">'+hs+'<div class="dots">'+HERO.map(function(_,i){return '<i class="'+(i?'':'on')+'"></i>'}).join('')+'</div></div>'+
 '<section><div class="wrap"><div class="kick">Categories</div><h2>'+T('تسوق حسب القسم')+'</h2><div class="cats">'+cats+'</div></div></section>'+
'<section class="lil"><div class="wrap"><div class="kick">Best Sellers</div><h2>'+T('الأكثر طلباً')+'</h2><div class="sub">'+T('اختيارات العملاء')+'</div><div class="car"><button class="cb p" data-d="1" aria-label="'+T('التالي')+'">'+nx+'</button><div class="scroller" id="bs">'+best+'</div><button class="cb n" data-d="-1" aria-label="'+T('السابق')+'">'+pv+'</button></div><div class="cprog"><i id="cp"></i></div></div></section>'+
 newSec+boxes+'<section id="shop"><div class="wrap"><div class="kick">The Collection</div><h2>'+T('كل الريحات')+'</h2><input class="search" id="q" placeholder="'+T('ابحث عن اسم أو ماركة')+'"><div class="chips" id="chips"></div><div class="grid" id="grid"></div><button class="btn ghost more" id="more">'+T('عرض المزيد')+'</button></div></section>'+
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
 return '<div class="wrap"><div class="crumb"><a href="#/">'+T('الرئيسية')+'</a> / '+p.brand+'</div><div class="pd"><div class="big"><img src="'+(p.image||img(p.slug))+'" alt="'+p.en+'"><svg class="stamp" viewBox="0 0 100 100"><defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><text font-size="9.5" letter-spacing="2.2" fill="#7035A5" font-family="Almarai" font-weight="800"><textPath href="#c">ORIGINAL · MINI 30ML · ORIGINAL · MINI 30ML ·</textPath></text><circle cx="50" cy="50" r="20" fill="#7035A5"/><text x="50" y="55" text-anchor="middle" font-size="13" fill="#fff" font-family="Corm" font-weight="700">30</text></svg></div><div><div class="kick">'+p.brand+'</div><h1>'+NM(p)+'</h1><div class="en">'+(rtl()?p.en:p.ar)+'</div><span class="size">'+T('ميني 30 مل · أصلي')+'</span><table class="pt">'+rows+'</table><a class="btn" id="pw" target="_blank" rel="noopener" style="width:100%">'+T('اطلب الآن')+'</a><div class="note">'+T('50% عربون لتأكيد الطلب والباقي كاش عند الاستلام. ')+T('العرض ساري 24 ساعة')+'.</div><div class="pfaq"><details><summary>'+T('البرفان أصلي؟')+'</summary><p>'+T('أيوه، أصلي بحجم ميني 30 مل.')+'</p></details><details><summary>'+T('إزاي أطلب؟')+'</summary><p>'+T('اضغط اطلب الآن وهيفتح واتساب برسالة جاهزة، وابعت الاسم والعنوان والتليفون.')+'</p></details><details><summary>'+T('الدفع إزاي؟')+'</summary><p>'+T('50% عربون يأكد الطلب والباقي كاش عند الاستلام.')+'</p></details></div></div></div><section style="padding-top:0"><h2>'+T('ممكن يعجبك كمان')+'</h2><div class="scroller">'+rel+'</div></section></div>';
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
