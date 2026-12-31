'use strict';{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const P={ana:'<path d="M3 11.2 12 4l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',kes:'<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z"/>',ara:'<circle cx="11" cy="11" r="6.7"/><path d="m16 16 4.6 4.6"/>',lis:'<path d="M6 4h12a1 1 0 0 1 1 1v15.5l-7-4.6-7 4.6V5a1 1 0 0 1 1-1z"/>',pro:'<circle cx="12" cy="8.3" r="4"/><path d="M4.2 20.4c1-4 4.2-5.7 7.8-5.7s6.800 1.700 7.800 5.700"/>',
oyn:'<path d="M7 4.600v14.800a.8.8 0 0 0 1.220.680l11.800-7.400a.8.8 0 0 0 0-1.360L8.220 3.920A.8.8 0 0 0 7 4.600z"/>',dur:'<path d="M7 4.500h3.200v15H7zM13.800 4.500H17v15h-3.200z"/>',geri:'<path d="m15 5-7 7 7 7"/>',asa:'<path d="m5 9 7 7 7-7"/>',sag:'<path d="m9 5 7 7-7 7"/>',art:'<path d="M12 5v14M5 12h14"/>',eks:'<path d="M5 12h14"/>',tik:'<path d="m5 12.500 4.600 4.600L19.500 7"/>',car:'<path d="M6 6l12 12M18 6 6 18"/>',fra:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.300 9.300 4.700 2.700-4.700 2.700z"/>',kay:'<path d="M4 7h16M4 12h16M4 17h9"/><circle cx="18" cy="17" r="2.300"/>',
g10:'<path d="M4.500 8.500A8.500 8.500 0 1 1 3.500 13"/><path d="M4 3.800v5h5"/><text x="12.300" y="16" font-size="7.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',i10:'<path d="M19.500 8.500A8.500 8.500 0 1 0 20.500 13"/><path d="M20 3.800v5h-5"/><text x="11.700" y="16" font-size="7.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',kil:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7.700a4 4 0 0 1 8 0v2.800"/>',alt:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 11h4M14 11h3M7 15h9"/>',ses:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.300 4.300 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>',kal:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',hiz:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/>',isi:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',dos:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',bag:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>',zar:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 15.500h.01M12 12h.01M15.500 8.500h.01M8.500 15.500h.01" stroke-width="2.700"/>'};
const I=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
P.buy='<path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"/>';P.kuc='<path d="M9 4v4a1 1 0 0 1-1 1H4M15 4v4a1 1 0 0 0 1 1h4M9 20v-4a1 1 0 0 0-1-1H4M15 20v-4a1 1 0 0 1 1-1h4"/>';P.eke='<rect x="4" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.800"/>';P.ign='<path d="M9 4h6l-1 6 3.500 3.500h-11L10 10zM12 13.500V21"/>';P.ayr='<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>';P.guc='<path d="M7 6.500a8 8 0 1 0 10 0M12 3v9"/>';P.bil='<circle cx="12" cy="12" r="9"/><path d="M12 11.500V16M12 8h.01"/>';

const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('sine.'+k))??d}catch{return d}},put=(k,v)=>{const s=JSON.stringify(v);try{localStorage.setItem('sine.'+k,s)}catch{try{Object.keys(localStorage).filter(x=>x.startsWith('sine.c:')).forEach(x=>localStorage.removeItem(x));localStorage.setItem('sine.'+k,s)}catch{}}};
const A=window.Android,D0=Object.assign({list:[],hist:{},son:[],pin:[]},get('s',{}));const Z=D0;Z.set=Object.assign({oto:1},Z.set);const save=()=>put('s',Z);let key=get('key','');
let tt;const toast=m=>{const t=$('#to');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2300)};
const tr1=v=>v.toFixed(1).replace('.',','),hm=s=>{s=Math.max(0,s|0);const h=s/3600|0,m=(s%3600)/60|0;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')},dk=n=>{n=Math.max(1,Math.round(n));return n>=60?`${n/60|0} sa${n%60?` ${n%60} dk`:''}`:n+' dk'};
const S=window.S={toast};

/* ---------- Kodi hattı ---------- */
let sno=0,hat=false,servis=false;const bek=new Map,ilkBag=[];
function K(m,p={},sure=90000){return new Promise((ok,ret)=>{const id=++sno;const t=setTimeout(()=>{bek.delete(id);ret(new Error('sure'))},sure);bek.set(id,{ok,ret,t});A?.gonder(JSON.stringify({jsonrpc:'2.0',id,method:m,params:p}))})}
const sine=v=>K('JSONRPC.NotifyAll',{sender:'sine',message:'sine',data:v}).catch(()=>{}),yap=(...b)=>sine({b});
S.al=t=>{let j;try{j=JSON.parse(t)}catch{return}if(j.id!=null&&bek.has(j.id)){const b=bek.get(j.id);bek.delete(j.id);clearTimeout(b.t);j.error?b.ret(Object.assign(new Error(j.error.message),{k:j.error.code})):b.ok(j.result);return}const f=olay[j.method];f&&f(j.params?.data||{},j.params)};
S.bagli=b=>{hat=b;if(!b){servis=false;bek.forEach(x=>{clearTimeout(x.t);x.ret(new Error('hat'))});bek.clear();return}sine({is:'durum'});basla()};
S.bosluk=(u,a,l,r,k)=>{const s=document.documentElement.style;for(const[n,v]of[['--ss',u],['--sb',k>0?0:a],['--sl',l],['--sr',r],['--kl',k]])s.setProperty(n,v+'px');document.body.classList.toggle('im',k>0);requestAnimationFrame(yer)};
let yol={home:'',xbmc:''};try{yol=JSON.parse(A.yollar())}catch{}
const res=u=>{if(!u)return'';if(u.startsWith('image://'))u=decodeURIComponent(u.slice(8).replace(/\/$/,''));if(/^image:\/\/|^(video|music)@/.test(u)||/^Default|^Overlay/.test(u))return'';u=u.split('|')[0];if(u.startsWith('special://home/'))u='file://'+yol.home+u.slice(15);else if(u.startsWith('special://xbmc/'))u='file://'+yol.xbmc+u.slice(15);else if(u[0]==='/')u='file://'+u;return/^(https?|file):/.test(u)?u.replace(/ /g,'%20').replace(/#/g,'%23'):''};
const duz=s=>String(s||'').replace(/\[\/?(?:B|I|LIGHT|UPPERCASE|LOWERCASE|CAPITALIZE)\]|\[\/?COLOR[^\]]*\]/gi,'').replace(/\[CR\]/gi,'\n').trim();
const ALAN=['title','plot','year','rating','genre','season','episode','showtitle','art','thumbnail','fanart','runtime','resume','file','customproperties','streamdetails'];
/* Eklentinin verdiği öğeyi olduğu gibi, yalnızca ekrana uygun biçimde alır */
function cev(f){const a=f.art||{},g=(...n)=>{for(const x of n){const r=res(a[x]);if(r)return r}return''},ep=f.episode>0&&f.showtitle;const x={k:f.file,n:duz(f.label||f.title)||'Adsız',h:duz(f.title)||duz(f.label),dir:f.filetype==='directory',p:g('poster','tvshow.poster','season.poster'),b:g('fanart','tvshow.fanart')||res(f.fanart),l:g('landscape','thumb')||res(f.thumbnail),lg:g('clearlogo','tvshow.clearlogo'),ic:g('icon','thumb')||res(f.thumbnail),y:f.year>1800?String(f.year):'',v:f.rating||0,o:duz(f.plot),gn:(f.genre||[]).slice?.(0,2).join(', ')||'',S:f.season>0?f.season:0,B:f.episode>0?f.episode:0,dz:duz(f.showtitle),sr:f.runtime||0,oy:f.filetype!=='directory'&&(!f.file.startsWith('plugin://')||f.customproperties?.isplayable==='true'||f.customproperties?.IsPlayable==='true')};if(!x.p&&!ep&&x.ic&&!x.l)x.p='';return x}
const dzb=new Map;function dizin(y){return new Promise((ok,ret)=>{const id=++sno,t=setTimeout(()=>{dzb.delete(id);ret(new Error('sure'))},180000);dzb.set(id,{ok,ret,t});sine({dizin:[id,y,ALAN]})})}
const kl=new Map;async function klasor(y,yeni){const o=kl.get(y);if(o&&!yeni&&Date.now()-o.t<6e5)return o.l;const j=await dizin(y);const l=(j.files||[]).filter(f=>f.label!=='..').map(cev);kl.set(y,{t:Date.now(),l});if(kl.size>60)kl.delete(kl.keys().next().value);return l}

/* ---------- TMDB ---------- */
const TT=6*36e5,mem=new Map;async function T(p,q={},k=key){const v4=k.length>60,u=new URL('https://api.themoviedb.org/3'+p);u.search=new URLSearchParams({language:'tr-TR',...q,...(v4?{}:{api_key:k})});const c='c:'+p+JSON.stringify(q);if(mem.has(c))return mem.get(c);const d=get(c);if(d&&Date.now()-d.t<TT)return d.d;const z=fetch(u,v4?{headers:{Authorization:'Bearer '+k}}:{}).then(async r=>{if(!r.ok)throw Object.assign(new Error('tmdb'),{s:r.status});const j=await r.json();if(!q.append_to_response&&!q.query)put(c,{t:Date.now(),d:j});return j});mem.set(c,z);z.catch(()=>mem.delete(c));return z}
const im=(p,s)=>p?`https://image.tmdb.org/t/p/${s}${p}`:'';
const tm=(x,t)=>{t=x.media_type||t||(x.title?'movie':'tv');return{k:`tmdb:${t}/${x.id}`,t,id:x.id,n:x.title||x.name||'',h:x.title||x.name||'',p:im(x.poster_path,'w342'),b:im(x.backdrop_path,'w1280'),l:im(x.backdrop_path,'w780'),y:(x.release_date||x.first_air_date||'').slice(0,4),v:x.vote_average||0,o:x.overview||''}},tms=(l,t)=>(l||[]).map(x=>tm(x,t)).filter(x=>x.t!=='person'&&(x.p||x.b));

/* ---------- ortak parçalar ---------- */
const reg=new Map,R=l=>(l.forEach(x=>reg.set(x.k,x)),l),pic=(u,a='')=>u?`<img data-s="${E(u)}" alt="${E(a)}" decoding="async">`:`<em class="x">${E(a)}</em>`;
const io=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const i=e.target;i.onload=()=>i.classList.add('on');i.onerror=()=>{const x=document.createElement('em');x.className='x';x.textContent=i.alt;i.replaceWith(x)};i.src=i.dataset.s}),{rootMargin:'400px 600px'}),look=r=>$$('img[data-s]:not([src])',r).forEach(i=>io.observe(i));
const pu=x=>x.v?tr1(x.v):'',ad=x=>x.B&&x.dz?`${x.dz}  S${x.S} B${x.B}`:x.n;
const po=x=>`<button class="p" data-d="${E(x.k)}"><i>${pic(x.p||x.l||x.ic,x.n)}${pu(x)?`<span class="n">${pu(x)}</span>`:''}</i><b>${E(x.n)}</b><small>${x.y||'&nbsp;'}</small></button>`;
const row=(h,l,y)=>l.length?`<section class="s">${y?`<button class="bas" data-kl="${E(y)}" data-n="${E(h)}"><h2>${E(h)}</h2>${I('sag')}</button>`:`<h2>${E(h)}</h2>`}<div class="r">${R(l).map(po).join('')}</div></section>`:'';
const bos=(i,b,p,t='')=>`<div class="em">${I(i)}<b>${b}</b>${p}${t}</div>`,DN='<span class="dn"></span>';
const kare=e=>`<button data-kl="plugin://${E(e.addonid)}/" data-n="${E(duz(e.name))}"><i>${pic(res(e.thumbnail),duz(e.name))}</i>${E(duz(e.name))}</button>`;
let ekl=[];const eklenti=async()=>{try{ekl=((await K('Addons.GetAddons',{type:'xbmc.addon.video',content:'video',enabled:true,properties:['name','thumbnail']})).addons||[]).sort((a,b)=>duz(a.name).localeCompare(duz(b.name),'tr'))}catch{}return ekl};
const baslik=x=>x.lg?`<img class="lg" data-s="${E(x.lg)}" alt="${E(x.n)}">`:`<h1 class="bs">${E(x.dz&&x.B?x.dz:x.h||x.n)}</h1>`;

/* ---------- ana sayfa ---------- */
const nav=[['ana','Ana Sayfa'],['kes','Keşfet'],['lis','Listem'],['pro','Profil']];let cur='ana';
$('#nav').innerHTML=nav.map(([k,n])=>`<button data-v="${k}" class="${k==='ana'?'on':''}">${I(k)}${n}</button>`).join('');$('#tara').innerHTML=I('ara');
const gec=()=>Object.values(Z.hist).filter(h=>h.c>60&&h.c/h.d<.94).sort((a,b)=>b.a-a.a);
const HZ=[['Bu hafta gündemde','/trending/all/week'],['Popüler filmler','/movie/popular','movie'],['Popüler diziler','/tv/popular','tv'],['Klasikler','/movie/top_rated','movie']];
let hs=[],hi=0,ht;
async function ana(){const v=$('#v-ana');v.innerHTML=`<div id="hero"><div id="hr"></div><div id="ht"></div></div><div id="dev"></div><div id="sat"></div>`;devam();
 const g=[...Z.pin.map(p=>({h:p.n,y:p.y,f:()=>klasor(p.y)})),...(key?HZ.map(([h,u,t])=>({h,f:async()=>tms((await T(u)).results,t)})):[])];const s=$('#sat');s.innerHTML=g.map(()=>'<div></div>').join('')+'<div id="kay"></div>';
 kahraman(gec().map(h=>h.x));g.forEach(async(r,i)=>{try{const l=(await r.f()).slice(0,30),e=s.children[i];if(!e?.isConnected)return;e.innerHTML=row(r.h,l,r.y);look(e);if(hs.length<6)kahraman([...hs,...l.filter(x=>x.b).slice(0,6-hs.length)])}catch(e){if(e.s===401)toast('TMDB anahtarı kabul edilmedi')}});
 await eklenti();const k=$('#kay');if(!k)return;k.innerHTML=(ekl.length?`<section class="s"><h2>Kaynakların</h2><div class="r kr">${ekl.map(kare).join('')}</div></section>`:'')+(!key||!ekl.length?`<section class="s" style="padding:0 20px">${bos('eke',ekl.length?'Afişli satırlar için TMDB’yi bağla':'İlk kaynağını ekle',ekl.length?'Gündemdekiler, popüler filmler ve klasikler kendiliğinden gelir.':'Eklentilerini Kodi ekranından bir kez kurman yeterli.')}<div style="display:grid;gap:10px;margin-top:-28px">${key?'':'<button class="B" data-z="tmdb">TMDB’yi bağla</button>'}<button class="B d" data-z="kur">Eklenti kur</button></div></section>`:'');look(k)}
function kahraman(l){const u=[],g=new Set;for(const x of l)if((x.b||x.p)&&!g.has(x.k)){g.add(x.k);u.push(x)}const once=hs.map(x=>x.k).join();hs=R(u.slice(0,6));const h=$('#hero');if(!h)return;h.hidden=!hs.length;$('#v-ana').style.paddingTop=hs.length?'0':'calc(70px + var(--ss))';if(once===hs.map(x=>x.k).join())return;
 $('#hr').innerHTML=hs.map(x=>{const y=Z.hist[x.k],q=y&&y.c>60&&y.c/y.d<.94;return`<div>${pic(innerWidth<innerHeight&&x.k.startsWith('tmdb')?(x.p||x.b).replace('w342','w780'):x.b||x.p,x.n)}<div class="hi sol">${baslik(x)}<div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}${x.B?`<span>S${x.S} B${x.B}</span>`:''}${x.y?`<span>${x.y}</span>`:''}${q?`<span>${dk(y.d/60)}</span>`:''}${x.gn?`<span>${E(x.gn)}</span>`:''}</div>${q?`<div class="pg"><s><i style="width:${y.c/y.d*100}%"></i></s>${dk((y.d-y.c)/60)} kaldı</div>`:''}<div class="hb"><button class="B" ${q?`data-oy="${E(x.k)}"`:`data-d="${E(x.k)}"`}>${I('oyn')}${q?'Devam et':'İncele'}</button><button class="B d" data-l="${E(x.k)}" aria-label="Listeme ekle">${I(ln(x)?'tik':'art')}</button><button class="B d" data-d="${E(x.k)}" aria-label="Bilgi">${I('bil')}</button></div></div></div>`}).join('');$('#ht').innerHTML=hs.length>1?hs.map(()=>'<i></i>').join(''):'';look(h);
 let z;$('#hr').onscroll=()=>{clearTimeout(z);z=setTimeout(()=>{const i=Math.round($('#hr').scrollLeft/$('#hr').clientWidth);if(i!==hi){hi=i;isaret()}},110)};hi=0;isaret()}
function isaret(){$$('#ht i').forEach((e,j)=>e.className=j<hi?'gc':j===hi?'a':'');$$('#hr>div').forEach((e,j)=>e.classList.toggle('a',j===hi));clearTimeout(ht);if(hs.length>1)ht=setTimeout(()=>{const h=$('#hr');if(!h)return;if(cur==='ana'&&!ust.length&&!document.hidden&&$('#v-ana').scrollTop<200&&!M){hi=(hi+1)%hs.length;h.scrollTo({left:h.clientWidth*hi,behavior:'smooth'})}isaret()},7000)}
$('#v-ana').addEventListener('scroll',()=>{const y=$('#v-ana').scrollTop;$('#top').style.cssText=hs.length?`opacity:${clamp(1-y/160,0,1)};visibility:${y>160?'hidden':'visible'}`:''},{passive:true});
function devam(){const e=$('#dev');if(!e)return;const l=gec().slice(0,20);R(l.map(h=>h.x));e.innerHTML=l.length?`<section class="s"><h2>İzlemeye devam et</h2><div class="r">${l.map(h=>`<button class="w" data-oy="${E(h.x.k)}" data-uz="${E(h.x.k)}"><i>${pic(h.x.b||h.x.l||h.x.p,h.x.n)}<q>${I('oyn')}</q><em><s style="width:${h.c/h.d*100}%"></s></em></i><b>${E(ad(h.x))}</b><small>${dk((h.d-h.c)/60)} kaldı</small></button>`).join('')}</div></section>`:'';look(e)}

/* ---------- keşfet, listem, profil ---------- */
let ks='kay';async function kes(){const v=$('#v-kes'),n=ks;v.innerHTML=`<div class="hd"><h1>Keşfet</h1></div><div class="r" style="padding-top:0">${[['kay','Kaynaklar'],['fav','Favoriler'],...(key?[['movie','Film türleri'],['tv','Dizi türleri']]:[])].map(([k,a])=>`<button class="c ${ks===k?'on':''}" data-ks="${k}">${a}</button>`).join('')}</div><div id="ki">${DN}</div>`;const e=$('#ki');let h='';
 try{if(ks==='kay'){await eklenti();h=ekl.length?`<div class="kt">${ekl.map(kare).join('')}</div><button class="ro" data-z="kur"><div>Yeni eklenti kur<small>Kodi’nin eklenti ekranı açılır</small></div>${I('sag')}</button>`:bos('eke','Henüz kaynak yok','Kurduğun video eklentileri burada görünür.','<button class="B" data-z="kur" style="margin-top:22px">Eklenti kur</button>')}
 else if(ks==='fav'){const l=((await K('Favourites.GetFavourites',{properties:['window','windowparameter','thumbnail','path']})).favourites||[]);h=l.length?l.map(f=>`<button class="ls" ${f.type==='window'&&f.windowparameter?`data-kl="${E(f.windowparameter)}" data-n="${E(duz(f.title))}"`:f.type==='media'?`data-fo="${E(f.path)}"`:'data-yok'}><i>${pic(res(f.thumbnail))}</i><div><b>${E(duz(f.title))}</b></div>${I('sag')}</button>`).join(''):bos('lis','Favorin yok','Kodi’de favorilere eklediklerin burada görünür.')}
 else{const g=(await T(`/genre/${ks}/list`)).genres;h=g.map(x=>`<button class="ls" data-tu="${ks}:${x.id}" data-n="${E(x.name)}"><div><b>${E(x.name)}</b></div>${I('sag')}</button>`).join('')}}catch{h=bos('bag','Yüklenemedi','Tekrar dene.')}
 if(ks===n&&e.isConnected){e.innerHTML=h;look(e)}}
function lis(){const l=R(Z.list);$('#v-lis').innerHTML=`<div class="hd"><h1>Listem</h1></div>${l.length?`<div class="gr" style="padding-top:2px">${l.map(po).join('')}</div>`:bos('lis','Listen boş','Bir filmin sayfasında Listem’e dokunarak ekle.')}`;look($('#v-lis'))}
function pro(){const sn=Object.values(Z.hist).reduce((a,h)=>a+(h.w||0),0);$('#v-pro').innerHTML=`<div class="hd"><h1>Profil</h1></div><div style="padding:0 20px"><button class="B" data-rd>Real-Debrid hesabı</button></div><div class="st"><div><b>${Object.keys(Z.hist).length}</b><small>açılan</small></div><div><b>${Z.list.length}</b><small>listede</small></div><div><b>${sn>=3600?tr1(sn/3600):Math.round(sn/60)}</b><small>${sn>=3600?'saat':'dakika'}</small></div></div>
 ${[['tmdb','TMDB bağlantısı',key?'Bağlı':'Afişli satırlar ve film bilgileri için','bag'],['satir','Ana sayfa satırları',Z.pin.length?Z.pin.map(p=>p.n).join(', '):'Eklentindeki bir listeyi raptiye ile ekle','ign'],['kur','Eklenti kur ve yönet','Kodi’nin eklenti ekranı','eke'],['kodi','Kodi’yi aç','Bütün Kodi menüleri ve ayarları','fra'],['oynat','Oynatıcı ve altyazı ayarları','Dil, yazı boyutu, renk','alt'],['sil','İzleme geçmişini temizle','Kaldığın yerler silinir','car'],['cik','Kapat','Kodi’yi tamamen kapatır','guc']].map(([k,b,a,i])=>`<button class="ro" data-z="${k}">${I(i)}<div>${b}<small>${E(a)}</small></div>${I('sag')}</button>`).join('')}<p class="fo">Film bilgileri ve görseller TMDB’den gelir. Bu ürün TMDB API’sini kullanır ancak TMDB tarafından onaylanmamış veya sertifikalandırılmamıştır. Sine, açık kaynaklı Kodi 21.3 üzerine kuruludur; Kodi Vakfı ile bağlantısı yoktur.</p>`}
const sayfa={ana:devam,kes,lis,pro};function gitS(k){if(k===cur){while(ust.length)geri();$('#v-'+k).scrollTo({top:0,behavior:'smooth'});return}while(ust.length)geri();cur=k;$$('.v').forEach(v=>v.classList.toggle('on',v.id==='v-'+k));$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===k));$('#top').hidden=k!=='ana';sayfa[k]()}

/* ---------- üst üste açılan sayfalar ---------- */
const ust=[],ek=f=>ust.push(f),geri=()=>{const f=ust.pop();f&&f();return!!f};
S.geri=()=>{if($('#dg').classList.contains('on')){dgKapat();return true}if(sac)return geri();if(PL.classList.contains('on')){if(PL.classList.contains('lock'))return true;if(tamE)tam(false);else if(M?.ac)durdur();else kucult();return true}if(ust.length)return geri();if(cur!=='ana'){gitS('ana');return true}return false};
let sac=0;function sheet(h){const d=$('#sh>div');d.innerHTML=h;d.scrollTop=0;look(d);if(!sac){sac=1;$('#sh').classList.add('on');ust.push(shK)}}const shK=()=>{sac=0;$('#sh').classList.remove('on')},kapa=()=>{if(sac){const i=ust.lastIndexOf(shK);i>=0&&ust.splice(i,1);shK()}};$('#sh>button').onclick=kapa;
function acS(h){const o=document.createElement('section');o.className='o';o.innerHTML=h;$('#ds').append(o);look(o);o.offsetWidth;o.classList.add('on');ek(()=>{o.classList.remove('on');setTimeout(()=>o.remove(),380)});return o}
const ln=x=>Z.list.some(y=>y.k===x.k);function liste(x){if(ln(x)){Z.list=Z.list.filter(y=>y.k!==x.k);toast('Listenden çıkarıldı')}else{Z.list.unshift(x);toast('Listene eklendi')}save();$$('[data-l]').filter(b=>b.dataset.l===x.k).forEach(b=>{b.classList.toggle('on',ln(x));if(b.classList.contains('d'))$('svg',b).outerHTML=I(ln(x)?'tik':'art')});if(cur==='lis')lis()}

/* Eklenti klasörü: afişi olanlar ızgara, diğerleri liste */
async function klasorAc(y,n){const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>${E(n)}</h2><button data-pin aria-label="Ana sayfaya ekle">${I('ign')}</button></div><div class="ic">${DN}</div>`),pin=$('[data-pin]',o);const pb=()=>pin.classList.toggle('on',Z.pin.some(p=>p.y===y));pb();
 pin.onclick=()=>{if(Z.pin.some(p=>p.y===y)){Z.pin=Z.pin.filter(p=>p.y!==y);toast('Ana sayfadan kaldırıldı')}else{Z.pin.unshift({n,y});toast('Ana sayfaya eklendi')}save();pb();ana()};
 const ciz=async yeni=>{const e=$('.ic',o);try{const l=R(await klasor(y,yeni));if(!o.isConnected)return;const af=l.filter(x=>x.p).length>l.length*.6;e.innerHTML=!l.length?bos('dos','Burada bir şey yok','Eklenti boş liste gönderdi ya da kendi penceresini açtı.','<button class="B d" data-ye style="margin-top:22px">Yenile</button>'):af?`<div class="gr" style="padding-top:4px">${l.map(po).join('')}</div>`:l.map(sat).join('');look(e)}catch(x){if(o.isConnected)e.innerHTML=bos('bag',x.message==='sure'?'Eklenti yanıt vermedi':'Liste açılamadı','Eklenti hata verdi ya da internet yok.','<button class="B d" data-ye style="margin-top:22px">Tekrar dene</button>')}const q=$('[data-ye]',e);if(q)q.onclick=()=>{e.innerHTML=DN;ciz(1)}};ciz()}
const sat=x=>{const g=!x.dir&&x.l||x.B;return`<button class="ls" data-d="${E(x.k)}"><i class="${g?'g':''}">${(g?x.l||x.b:x.ic)?pic(g?x.l||x.b:x.ic):I(x.dir?'dos':'oyn')}</i><div><b>${E(x.n)}</b>${x.o?`<small>${E(x.o)}</small>`:''}</div>${x.dir?I('sag'):''}</button>`};
function dokun(x){if(!x)return;if(x.imdb&&!x.rd)return torrentAc(x);if(x.k.startsWith('tmdb:'))return detay(x);if(x.dir)return klasorAc(x.k,x.n);if(!x.oy){yap(`RunPlugin("${x.k.replace(/"/g,'%22')}")`);mesgul('Eklenti çalışıyor',2500);return}if(x.B&&x.dz)return oynat(x);kart(x)}
/* Oynatılabilir film sayfası */
function kart(x){const h=Z.hist[x.k],q=h&&h.c>60&&h.c/h.d<.94;acS(`<button class="bk" data-ge aria-label="Geri">${I('geri')}</button><div class="dt" style="margin-top:-44px">${pic(x.b||x.p||x.l,x.n)}<div class="hi">${baslik(x)}<div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}${x.y?`<span>${x.y}</span>`:''}${x.sr?`<span>${dk(x.sr/60)}</span>`:''}${x.gn?`<span>${E(x.gn)}</span>`:''}</div></div></div><div style="padding:16px 20px 0;display:grid;gap:10px"><button class="B" data-oy="${E(x.k)}">${I('oyn')}${q?`Devam et, ${hm(h.c)}`:'Oynat'}</button>${q?`<button class="B d" data-bas="${E(x.k)}">Baştan başlat</button>`:''}</div><div class="ac"><button data-l="${E(x.k)}" class="${ln(x)?'on':''}">${I('lis')}Listem</button></div><p class="tx">${E(x.o||'')}</p>`)}
/* TMDB film sayfası */
async function detay(x){const o=acS(`<button class="bk" data-ge aria-label="Geri">${I('geri')}</button><div class="dt" style="margin-top:-44px">${pic(x.b||x.p,x.n)}<div class="hi"><h1 class="bs" style="text-align:center">${E(x.n)}</h1></div></div><div class="ic">${DN}</div>`);
 try{const d=await T(`/${x.t}/${x.id}`,{append_to_response:'credits,videos,images,recommendations',include_image_language:'tr,en,null',include_video_language:'tr,en'});if(!o.isConnected)return;const L=d.images?.logos||[],lg=(L.find(l=>l.iso_639_1==='tr')||L.find(l=>l.iso_639_1==='en')||L[0])?.file_path;x={...tm(d,x.t),lg:im(lg,'w500')};R([x]);const sr=x.t==='tv'?d.number_of_seasons+' sezon':d.runtime?dk(d.runtime):'',vd=(d.videos?.results||[]).filter(v=>v.site==='YouTube'),fr=vd.find(v=>v.type==='Trailer'&&v.iso_639_1==='tr')||vd.find(v=>v.type==='Trailer')||vd[0];
 $('.dt',o).innerHTML=`${pic(x.b||x.p,x.n)}<div class="hi">${x.lg?`<img class="lg" data-s="${E(x.lg)}" alt="${E(x.n)}">`:`<h1 class="bs" style="text-align:center">${E(x.n)}</h1>`}<div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}<span>${x.y}</span><span>${sr}</span></div><div class="mt" style="color:var(--g)">${(d.genres||[]).slice(0,3).map(g=>E(g.name)).join(', ')}</div></div>`;
 $('.ic',o).innerHTML=`<div style="padding:16px 20px 0"><button class="B" data-ka="${E(x.n)}">${I('ara')}Kaynakta ara</button><button class="B" style="margin-top:10px;background:#282828;color:white" data-torrent="${E(x.k)}">Torrent tara</button></div><div class="ac"><button data-y="${fr?E(fr.key):''}">${I('fra')}Fragman</button><button data-l="${E(x.k)}" class="${ln(x)?'on':''}">${I('lis')}Listem</button></div><p class="tx k">${E(d.overview||'Türkçe özet henüz eklenmemiş.')}</p>${(d.credits?.cast||[]).length?`<section class="s"><h2>Oyuncular</h2><div class="r">${d.credits.cast.slice(0,14).map(c=>`<div class="ca"><i>${c.profile_path?pic(im(c.profile_path,'w185'),c.name):E(c.name[0])}</i>${E(c.name)}<small>${E(c.character)}</small></div>`).join('')}</div></section>`:''}${row('Benzerleri',tms(d.recommendations?.results,x.t).slice(0,15))}`;look(o);$('.tx.k',o).onclick=e=>e.target.classList.toggle('k')}catch(e){if(o.isConnected)$('.ic',o).innerHTML=bos('bag','Bilgiler gelmedi','İnternetini kontrol et.')}}
async function turAc(k,n){const[t,g]=k.split(':');const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>${E(n)}</h2></div><div class="gr" style="padding-top:4px"></div><div class="so" style="height:1px"></div>`);let s=1,m=0,var2=new Set;const yk=async()=>{if(m)return;m=1;try{const j=await T('/discover/'+t,{with_genres:g,page:s++,sort_by:'popularity.desc','vote_count.gte':50}),l=R(tms(j.results,t).filter(x=>!var2.has(x.k)&&var2.add(x.k)));$('.gr',o).insertAdjacentHTML('beforeend',l.map(po).join(''));look(o);m=j.total_pages<s?1:0}catch{m=1}};new IntersectionObserver(l=>l[0].isIntersecting&&yk(),{root:o,rootMargin:'900px'}).observe($('.so',o))}

/* ---------- arama ---------- */
/* yazı kutusuna geçer ve telefonun kendi klavyesini açar */
const yaz=i=>setTimeout(()=>{if(!i?.isConnected)return;i.focus();A?.klavye?.()},140);
let bekA=null;function aramaAc(){const o=acS(`<div class="st2" style="padding-right:20px"><button data-ge aria-label="Geri">${I('geri')}</button><form class="se" style="margin:0;flex:1;height:50px">${I('ara')}<input type="search" enterkeyhint="search" autocomplete="off" placeholder="Film ya da dizi"></form></div><div class="as"></div>`),q=$('input',o),e=$('.as',o);let z,n=0;
 const bul=async()=>{const s=q.value.trim(),b=++n;if(s.length<2){e.innerHTML=Z.son.length?`<section class="s"><h2>Son aradıkların</h2><div class="r" style="flex-wrap:wrap">${Z.son.map(t=>`<button class="c" data-as="${E(t)}">${E(t)}</button>`).join('')}</div></section>`:'';return}
 const alt=`<section class="s"><h2>Kaynakta ara</h2><div class="r kr">${ekl.map(a=>`<button data-ke="${E(a.addonid)}" data-q="${E(s)}"><i>${pic(res(a.thumbnail),duz(a.name))}</i>${E(duz(a.name))}</button>`).join('')||'<p style="color:var(--g)">Kurulu eklenti yok</p>'}</div></section>`;if(!$('.kr',e)){e.innerHTML='<div class="s1"></div>'+alt}else $$('[data-ke]',e).forEach(x=>x.dataset.q=s);look(e);
 if(!key){
   const area=$('.s1',e);
   area.innerHTML='<p class="no">Cinemeta’da aranıyor…</p>';
   const results=await Promise.allSettled(['movie','series'].map(async type=>{
     const c=new AbortController(),timer=setTimeout(()=>c.abort(),6500);
     try{
       const res=await fetch('https://v3-cinemeta.strem.io/catalog/'+type+'/top/search='+encodeURIComponent(s)+'.json',{credentials:'omit',signal:c.signal});
       if(!res.ok)throw Error();
       const data=await res.json();
       return data.metas.filter(m=>/^tt\d+$/.test(m.id)).slice(0,24).map(m=>({
         k:'imdb:'+m.id,imdb:m.id,t:type==='series'?'tv':'movie',n:m.name,h:m.name,
         y:String(m.releaseInfo||'').slice(0,4),p:'https://images.metahub.space/poster/small/'+m.id+'/img'
       }));
     }finally{clearTimeout(timer)}
   }));
   if(b!==n||!area.isConnected)return;
   area.innerHTML=row('Filmler',results[0].value||[])+row('Diziler',results[1].value||[])||
     '<p class="no">Cinemeta sonucu yok. Özgün adıyla tekrar dene.</p>';
   look(area);
   return;
 }
 if(key)try{const l=R(tms((await T('/search/multi',{query:s,include_adult:false})).results));if(b===n&&$('.s1',e)){$('.s1',e).innerHTML=l.length?row('Filmler ve diziler',l):'';look(e)}}catch{}};
 $('form',o).onsubmit=v=>{v.preventDefault();q.blur();const s=q.value.trim();if(s){Z.son=[s,...Z.son.filter(t=>t!==s)].slice(0,10);save()}};q.oninput=()=>{clearTimeout(z);z=setTimeout(bul,260)};o.addEventListener('click',v=>{const b=v.target.closest('[data-as]');if(b){q.value=b.dataset.as;bul()}});if(!ekl.length)eklenti();bul();yaz(q)}
function kaynakta(q){if(!ekl.length)return sheet(`<h2>Kurulu eklenti yok</h2><p class="no">Film açabilmek için önce bir video eklentisi kur.</p><div style="padding:0 20px"><button class="B" data-z="kur">Eklenti kur</button></div>`);sheet(`<h2>${E(q)}</h2><p class="no">Hangi kaynakta aransın?</p><div class="kt" style="padding-top:4px">${ekl.map(a=>`<button data-ke="${E(a.addonid)}" data-q="${E(q)}"><i>${pic(res(a.thumbnail),duz(a.name))}</i>${E(duz(a.name))}</button>`).join('')}</div>`)}
function rdAccount(){
 const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>Real-Debrid</h2></div>
 <div class="trm"><p role="status"></p><p>Hesabına tarayıcıda giriş yap. Kişisel API anahtarını kopyala ve Android penceresine yapıştır. Anahtarını kimseyle paylaşma.</p>
 <button class="B">API anahtarımı aç ↗</button><button class="B">Hesabı bağla</button><button class="B">Bağlantıyı kontrol et</button><button class="B">Bu cihazdan kaldır</button></div>`);
 const [open,login,check,logout]=$$('.B',o), status=$('[role=status]',o);
 const refresh=()=>{check.hidden=logout.hidden=!window.RD?.connected();login.textContent=logout.hidden?'Hesabı bağla':'Anahtarı değiştir'};
 refresh();
 status.textContent=logout.hidden?'Hesap bağlı değil.':window.RD?.temporary?.()?'Hesap yalnızca bu oturumda bağlı.':'Bu cihazda anahtar kayıtlı.';
 open.onclick=()=>A?.ac('https://real-debrid.com/apitoken');
 async function action(op){
   login.disabled=check.disabled=logout.disabled=true;
   status.textContent=op==='logout'?'Kayıt siliniyor…':'Real-Debrid hesabı doğrulanıyor…';
   try{
     const user=await Debrid.call(op);
     status.textContent=op==='logout'?'Anahtar cihazdan kaldırıldı.':(user.type==='premium'?'Premium hesap bağlı.':'Hesap bağlı. Premium üyeliğini kontrol et.')+
       (user.host?' · '+user.host:'')+(user.temporary?' Android şifreli kaydı tamamlayamadı. Bu oturumda izleyebilirsin. Uygulamayı yeniden açınca tekrar bağlan.':'');
   }catch(e){status.textContent=e.message}
   finally{refresh();login.disabled=check.disabled=logout.disabled=false}
 }
 check.onclick=()=>action('check');
 login.onclick=()=>action('login');
 logout.onclick=()=>action('logout');
}
function rdPlay(x,item,bas){
 if(!window.RD?.connected())return rdAccount();
 const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>Real-Debrid</h2></div>
 <div class="trm"><h2>${E(x.n)}</h2><p role="status">Bağlantı yenileniyor…</p><div class="bul"></div></div>`);
 const check=()=>{if(!o.classList.contains('on'))throw Error('İptal edildi.')};
 const show=s=>{$('[role=status]',o).textContent=s};
 const choose=files=>new Promise(resolve=>{
   show('Oynatılacak dosyayı seç');
   const list=$('.bul',o);
   for(const f of files){
     const b=document.createElement('button');
     b.textContent=f.path+' · '+(f.bytes/1073741824).toFixed(2)+' GB';
     b.onclick=()=>{list.replaceChildren();show('Dosya seçiliyor…');resolve(f)};
     list.append(b);
   }
 });
 Debrid.resolve(item,{check,show,choose}).then(url=>{
   check();
   if(o!==$('#ds').lastElementChild)return;
   geri();
   oynat({...x,k:x.rd?x.k:'rd:'+item.hash+':'+(item.fileId??item.link.split('/').pop()),rd:item.link,oy:1},bas,url);
 }).catch(e=>show(e.message));
}
const providerSession=new Map();
function providerMenu(o,tv){
 const presets=[
   ['Torrentio','torrentio.strem.fun'],[tv?'EZTV':'YTS',null],
   ['TorrentsDB','torrentsdb.com'],['MediaFusion','mediafusion.elfhosted.com','/app/configure'],
   ['Comet','comet.elfhosted.com','/configure'],
   ['AIOStreams','aiostreams.elfhosted.com','/stremio/configure',true],
   ['Jackettio','jackettio.elfhosted.com','/configure',true]
 ];
 const root=$('.sources',o),field=$('textarea',o);
 const key='saglayici.'+(tv?'tv':'movie');
 const defaults=presets.slice(0,3).map(address);
 function address([name,host]){return host?'https://'+host+'/manifest.json':name}
 const saved=get(key,get('saglayici',defaults));
 const current=new Set(saved);
 if(!get(key+'.v2',false)&&saved.length)current.add(defaults[2]);
 const extra=[...current].filter(s=>!presets.some(p=>address(p)===s));
 field.value=extra.join('\n');
 const lines=[];
 for(const p of presets){
   const [name,host,config,required]=p;
   const row=document.createElement('div');
   row.innerHTML=`<label><input type="checkbox">${name}</label>${config?'<button>Kur ↗</button><button>Yapıştır</button>':''}<small></small>`;
   root.append(row);
   const box=$('input',row),note=$('small',row);
   const reset=()=>{
     const custom=providerSession.has(name);
     box.disabled=!!required&&!custom;
     box.checked=custom||(!required&&current.has(address(p)));
     note.textContent=custom?'Özel bağlantı · Bu oturum':required?'Kurulum gerekli':'';
     if(config)$$('button',row)[1].textContent=custom?'Kaldır':'Yapıştır';
   };
   if(config){
     const [setup,paste]=$$('button',row);
     setup.onclick=()=>A?.ac('https://'+host+config);
     paste.onclick=()=>{
       if(providerSession.delete(name))return reset();
       try{
         const value=(A?.pano()||'').trim().replace(/^stremio:\/\//i,'https://');
         const u=new URL(Tarama.adres(value));
         if(u.host!==host||u.pathname==='/')throw Error();
         providerSession.set(name,value);
         reset();
       }catch{note.textContent='Bu servisin özel manifest.json adresini kopyala.'}
     };
   }
   reset();
   lines.push({name,box,note,url:address(p)});
 }
 return ()=>{
   const active=lines.filter(l=>l.box.checked);
   const extra=field.value.split('\n').map(s=>s.trim()).filter(Boolean);
   extra.forEach(Tarama.adres);
   if(extra.includes(tv?'YTS':'EZTV'))throw Error();
   put(key,[...active.filter(l=>!providerSession.has(l.name)).map(l=>l.url),...extra.filter(s=>!s.includes('/')||new URL(s).pathname==='/manifest.json')]);
   put(key+'.v2',true);
   const urls=[...new Set([...active.map(l=>providerSession.get(l.name)||l.url),...extra])];
   const names=urls.map(url=>active.find(l=>(providerSession.get(l.name)||l.url)===url)?.name||new URL(Tarama.adres(url)).host);
   return {urls,names};
 };
}
function torrentAc(x){
 const tv=x.t==='tv';
 const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2> Torrent taraması</h2></div>
 <div class="trm"><h2>${E(x.n)} · ${E(x.y)}</h2>
 ${tv?'<label>Sezon <input type="number" min="0" value="1"></label> <label>Bölüm <input type="number" min="1" value="1"></label>':''}
 <details><summary>Sağlayıcılar</summary>
 <div class="sources"></div>
 <p>Kur ile servisi aç. Manifest adresini kopyalayıp ilgili satıra yapıştır. Özel adresler yalnızca bu oturumda kullanılır. Servisler IMDb kodunu alır. Sine, Real-Debrid anahtarını otomatik paylaşmaz. Üçüncü taraflara verdiğin anahtarlar onların erişimine açılır.</p>
 <p>Jackettio herkese açık sunucusu 1 Ocak 2027 için kapanış duyurdu. Ek HTTPS adreslerini alt alta gir.</p>
 <textarea rows="5" spellcheck="false" aria-label="Sağlayıcı adresleri" placeholder="https://example.org/manifest.json"></textarea></details>
 <button class="B">Taramayı başlat</button>
 <p>Doğrudan bağlantılar sağlayıcı üzerinden açılır. Diğer sonuçlarda torrent Real-Debrid hesabına eklenir. Hazır olması zaman alabilir. Geri dönmek hesaptaki işlemi silmez. <button data-rd>Hesabı yönet ↗</button></p>
 <select aria-label="Kalite"><option value="0">Tüm çözünürlükler</option><option value="2160">4K</option><option value="1080">1080p</option><option value="720">720p</option></select>
 <p role="status"></p><div class="bul"></div></div>`);
 const status=$('[role=status]',o), list=$('.bul',o);
 const sources=providerMenu(o,tv);
 let active;
 const observer=new MutationObserver(()=>{if(!o.classList.contains('on')){active?.abort();observer.disconnect()}});
 observer.observe(o,{attributes:true,attributeFilter:['class']});
 $('.trm .B',o).onclick=async()=>{
   active?.abort();
   const run=active=new AbortController();
   list.replaceChildren();
   let urls,names;
   try{({urls,names}=sources())}catch{return status.textContent='Sağlayıcı adreslerini kontrol et.'}
   $('select',o).onchange=null;
   if(!urls.length){$('details',o).open=true;return status.textContent='Önce bir sağlayıcı ekle.'}
   const inputs=$$('input[type=number]',o);
   if(inputs.some(i=>!i.value||!i.validity.valid))return status.textContent='Sezon ve bölüm numarasını kontrol et.';
   const items=new Map();
   let limit=40;
   const episode=tv?inputs.map(i=>Number(i.value)):null;
   const suffix=inputs.map(i=>':'+Number(i.value)).join('');
   status.textContent='IMDb kodu aranıyor…';
   try{
     const {imdb_id:id}=x.imdb?{imdb_id:x.imdb}:await T(`/${x.t}/${x.id}/external_ids`);
     if(run.signal.aborted)return;
     if(!/^tt\d+$/.test(id))return status.textContent='IMDb kodu bulunamadı.';
     status.textContent='Sağlayıcılar taranıyor…';
     await Tarama.tara(urls,`stream/${tv?'series':'movie'}/${id}${suffix}.json`,run.signal,(rows,n,failed,stats)=>{
       status.textContent=`${n}/${urls.length} tamamlandı · ${rows.length} alternatif`+
         ' · '+stats.map((v,i)=>names[i]+' '+(v??'…')).join(' / ');

       const quality=$('select',o);
       quality.onchange=()=>{limit=40;render()};
       function render(){
       const filtered=rows.filter(r=>!Number(quality.value)||r.quality===Number(quality.value));
       list.replaceChildren(...filtered.slice(0,limit).map(r=>{
         const b=document.createElement('button');
         if(r.direct){
           b.innerHTML=`<strong>${E(r.title)}</strong><small>${E([...r.hosts][0])} · Doğrudan oynat</small>`;
           b.onclick=()=>oynat({...x,temporary:true},true,r.direct);
           return b;
         }
         b.innerHTML=`<strong>${E(r.title)}</strong><small>${E([...r.hosts].join(' · '))} · ${r.hash.slice(0,8)}${r.file!==''?' · Dosya '+r.file:''} · Real-Debrid ile oynat</small>`;
         const id=r.hash+':'+r.file;
         if(!items.has(id))items.set(id,{hash:r.hash,episode,filename:r.filename});
         b.onclick=()=>rdPlay({...x,n:x.n+(tv?' S'+episode[0]+'E'+episode[1]:'')},items.get(id));
         return b;
       }));
       if(!filtered.length)list.textContent='Bu seçimde sonuç yok.';
       if(filtered.length>limit){
         const more=document.createElement('button');
         more.textContent='Daha fazla göster · '+(filtered.length-limit);
         more.onclick=()=>{limit+=40;render()};
         list.append(more);
       }
       }
       render();
     });
   }catch{if(!run.signal.aborted)status.textContent='Tarama tamamlanamadı. Tekrar dene.'}
 };
}
function eklentide(id,q){kapa();bekA={q,t:Date.now()};const a=ekl.find(x=>x.addonid===id);klasorAc(`plugin://${id}/`,duz(a?.name)||id);toast('Eklentide Ara’ya dokun, ad kendiliğinden yazılır')}

/* ---------- oynatıcı ---------- */
const PL=$('#pl'),SAH=$('#sah');let M=null,tamE=false,uit,pol;const ORN=()=>M?.ar||16/9;
S.durum=()=>({M:M&&{...M,x:M.x?.n},tamE,hat,ust:ust.length});
/* Kodi'nin görüntüsü saydam bırakılan kutunun arkasına oturur */
function yer(){if(!A)return;document.body.classList.toggle('yan2',innerWidth>innerHeight);const e=M?.mini?$('#mini .h'):PL.classList.contains('on')?SAH:null;if(PL.classList.contains('on')&&!tamE)SAH.style.height=clamp(innerWidth/ORN(),innerWidth/2.4,innerHeight*.56)+'px';if(!e)return;const r=e.getBoundingClientRect();let w=r.width,h=r.height;const o=ORN();if(w/h>o)w=h*o;else h=w/o;A.kutu(r.left+(r.width-w)/2,r.top+(r.height-h)/2,w,h,o)}
addEventListener('resize',()=>{yer();setTimeout(yer,250)});
function oynat(x,bas,url){if(x.rd&&!url)return rdPlay(x,{link:x.rd},bas);const h=Z.hist[x.k];kapa();baslat(x,!bas&&h&&h.c>60&&h.c/h.d<.94?h.c:0);K('Player.Open',{item:{file:url||x.k}},180000).catch(e=>{if(M?.ac){durdur();toast(e.message==='sure'?'Kaynak yanıt vermedi':'Bu kaynak açılamadı')}})}
function baslat(x,c){M={x,c:0,d:0,on:true,ac:true,git:c,mini:0,w:0};goster();$('#kap').classList.remove('yok');$('#kap b').textContent='Açılıyor';const g=x.b||x.l||x.p;$('#kap img')?.remove();if(g){const i=new Image;i.onload=()=>i.classList.add('on');i.src=g;$('#kap').prepend(i)}bilgiC()}
function goster(){M.mini=0;$('#mini').classList.remove('on');document.body.classList.add('film-acik');PL.className='on '+(tamE?'yan':'dik');yer();ui(1);ciz()}
function bilgiC(){const x=M.x;$('.pt b').textContent=x.B&&x.dz?x.dz:x.h||x.n;$('.pt small').textContent=x.B?`S${x.S} B${x.B}  ${x.h||''}`:x.y||'';$('#mini b').textContent=ad(x);
 $('#alt').innerHTML=`<h2>${E(x.B&&x.dz?x.dz:x.h||x.n)}</h2><div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}${x.B?`<span>S${x.S} B${x.B}</span>`:''}${x.y?`<span>${x.y}</span>`:''}${x.gn?`<span>${E(x.gn)}</span>`:''}<span id="co"></span></div><div class="pm"><button data-m="alt">${I('alt')}Altyazı</button><button data-m="ses">${I('ses')}Ses</button><button data-m="bul">${I('ara')}Altyazı bul</button><button data-m="dah">${I('ayr')}Görüntü</button></div><div class="dl"><button data-dl="-" aria-label="Yazıyı 0,1 saniye öne al">${I('eks')}</button><div><b id="gc">0,0 sn</b><small>Altyazı gecikmesi</small></div><button data-dl="+" aria-label="Yazıyı 0,1 saniye geciktir">${I('art')}</button></div>${x.o?`<p class="tx k">${E(x.o)}</p>`:''}`;const p=$('#alt .tx');if(p)p.onclick=()=>p.classList.toggle('k')}
function tam(b){if(b&&!M)return;tamE=b;A?.tam(b);PL.classList.toggle('yan',b);PL.classList.toggle('dik',!b);$('#bu').innerHTML=I(b?'kuc':'buy');if(!b)A?.isik(-1);kapa();setTimeout(yer,60);ui(1)}
function kucult(){if(tamE)tam(false);if(!M)return;M.mini=1;PL.classList.remove('on');document.body.classList.remove('film-acik');$('#mini').classList.add('on');devam();requestAnimationFrame(yer);ciz()}
function kapat(){if(!M)return;kayit(1);M=null;clearInterval(pol);if(tamE)tam(false);PL.classList.remove('on','lock','lu');document.body.classList.remove('film-acik');$('#mini').classList.remove('on');A?.isik(-1);devam()}
const durdur=()=>{K('Player.Stop',{playerid:1}).catch(()=>{});yap('PlayerControl(Stop)');kapat()};
async function izle(){try{const p=await K('Player.GetProperties',{playerid:1,properties:['time','totaltime','speed','currentsubtitle','subtitleenabled','currentaudiostream','subtitles','audiostreams']},8000);if(!M)return;const s=t=>t.hours*3600+t.minutes*60+t.seconds+t.milliseconds/1000;const c=s(p.time);if(M.on&&c>M.c)M.w+=Math.min(3,c-M.c);M.c=c;M.d=s(p.totaltime);M.on=p.speed!==0;M.pr=p;if(M.ac&&c>.05){M.ac=false;$('#kap').classList.add('yok')}const l=await K('XBMC.GetInfoLabels',{labels:['VideoPlayer.VideoAspect','Player.SubtitleDelay','VideoPlayer.VideoResolution']},8000);if(!M)return;const a=parseFloat(l['VideoPlayer.VideoAspect']);if(a>.4&&Math.abs(a-(M.ar||0))>.01){M.ar=a;yer()}M.gc=parseFloat((l['Player.SubtitleDelay']||'0').replace(',','.'))||0;M.co=l['VideoPlayer.VideoResolution'];ciz();if(Date.now()-(M.ks||0)>5000){M.ks=Date.now();kayit()}}catch{}}
function kayit(son){if(!M||M.x.temporary||!M.d||M.d<120||M.c<5)return;const k=M.x.k,h=Z.hist[k]||{w:0};if(M.x.dz&&M.x.B)for(const q in Z.hist)if(q!==k&&Z.hist[q].x.dz===M.x.dz)delete Z.hist[q];Z.hist[k]={x:M.x,c:M.c,d:M.d,a:Date.now(),w:(h.w||0)+M.w};M.w=0;const l=Object.entries(Z.hist).sort((a,b)=>b[1].a-a[1].a);if(l.length>80)Z.hist=Object.fromEntries(l.slice(0,80));save()}
function ciz(){if(!M)return;PL.classList.toggle('acl',!!M.ac);const t=M.sur??M.c;$('.tl').style.setProperty('--t',M.d?clamp(t/M.d,0,1):0);$('.pb>span').textContent=`${hm(t)} / ${hm(M.d)}`;const o=I(M.on?'dur':'oyn');if(M.sm!==o){M.sm=o;$('#pb').innerHTML=o;$('#mini button').innerHTML=o}$('#mini small').textContent=M.ac?'Açılıyor':`${hm(M.c)} / ${hm(M.d)}`;$('#mini>s').style.width=(M.d?M.c/M.d*100:0)+'%';const g=$('#gc');if(g)g.textContent=gcY();$$('.gcs').forEach(e=>e.textContent=gcY());const c=$('#co');if(c)c.textContent=M.co?(/^\d+$/.test(M.co)?M.co+'p':M.co):''}
const gcY=()=>(M.gc>.04?'+':M.gc<-.04?'−':'')+tr1(Math.abs(M.gc||0))+' sn';
const sar=t=>{t=clamp(t,0,Math.max(0,M.d-1));M.c=t;ciz();K('Player.Seek',{playerid:1,value:{time:{hours:t/3600|0,minutes:t%3600/60|0,seconds:t%60|0,milliseconds:0}}}).catch(()=>{})};
const dur=()=>{M.on=!M.on;ciz();K('Player.PlayPause',{playerid:1}).catch(()=>{})},gecik=y=>{M.gc=Math.round((M.gc+(y==='+'?.1:-.1))*10)/10;ciz();yap(`Action(SubtitleDelay${y==='+'?'Plus':'Minus'})`,'Dialog.Close(sliderdialog,true)')};
const olay={'Player.OnPlay':async()=>{if(!M)try{const i=(await K('Player.GetItem',{playerid:1,properties:ALAN.filter(a=>a!=='customproperties')})).item;if(M||!i?.file&&!i?.label)return;baslat(cev({...i,file:i.file||'?',filetype:'file'}),0)}catch{}clearInterval(pol);pol=setInterval(izle,600)},'Player.OnAVStart':()=>{if(!M)return;M.on=true;if(M.git>5){const g=M.git;M.git=0;setTimeout(()=>M&&sar(g),350)}izle();sesOku()},'Player.OnStop':()=>{if(M){if(M.d&&M.c/M.d>.94){M.c=M.d}const ac=M.ac;kapat();if(ac)toast('Video açılamadı')}},'Player.OnPause':()=>{if(M){M.on=false;ciz()}},'Player.OnResume':()=>{if(M){M.on=true;ciz()}},'Other.hazir':()=>{servis=true;if(!ekl.length)ana()},'Other.pencere':x=>pencere(x),'Other.dizin':x=>{const b=dzb.get(x.id);if(!b)return;dzb.delete(x.id);clearTimeout(b.t);try{const j=JSON.parse(A.oku(x.yol));j.result?b.ok(j.result):b.ret(new Error(j.error?.message||'yok'))}catch(e){b.ret(e)}},'Application.OnVolumeChanged':v=>{ses=v.volume/100}};
let ses=1,isik=.6,kodiOto=false;const sesOku=()=>K('Application.GetProperties',{properties:['volume']}).then(r=>ses=r.volume/100).catch(()=>{});
$('#pm').innerHTML=I('asa');$('#pk').innerHTML=I('kil');$('#px').innerHTML=I('car');$('#p1').innerHTML=I('g10');$('#p2').innerHTML=I('i10');$('#bu').innerHTML=I('buy');$('#lk').innerHTML=I('kil')+'Kilidi aç';$$('.yt')[0].innerHTML=I('alt')+'Altyazı';$$('.yt')[1].innerHTML=I('ses')+'Ses';$$('#mini button')[1].innerHTML=I('car');
function ui(a){PL.classList.toggle('ui',!!a);clearTimeout(uit);if(a)uit=setTimeout(()=>{if(M?.on&&!M.ac&&M.sur==null&&!sac)ui(0)},3600)}
$('#pb').onclick=()=>{dur();ui(1)};$('#p1').onclick=()=>{sar(M.c-10);ui(1)};$('#p2').onclick=()=>{sar(M.c+10);ui(1)};$('#pm').onclick=()=>tamE?tam(false):kucult();$('#px').onclick=durdur;$('#bu').onclick=()=>tam(!tamE);$('#pk').onclick=()=>{ui(0);PL.classList.add('lock')};$('#lk').onclick=()=>{PL.classList.remove('lock','lu');ui(1)};
$('#mini .h').onclick=$('#mini>div:nth-child(2)').onclick=goster;$$('#mini button')[0].onclick=dur;$$('#mini button')[1].onclick=durdur;
let bt;const bal=t=>{const b=$('#bal');b.textContent=t;b.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>b.classList.remove('on'),800)};
/* dokunma: tek = tuşlar, çift = 10 sn sar, dikey = parlaklık/ses, yatay = zaman */
const GE=$('#ge');let g=null,st=0,sx=0,skt,sg=0;GE.onpointerdown=e=>{GE.setPointerCapture(e.pointerId);const r=GE.getBoundingClientRect();g={x:e.clientX,y:e.clientY,w:r.width,h:r.height,r,m:0,t0:M?.c,p:isik,s:ses}};
GE.onpointermove=e=>{if(!g||!M||PL.classList.contains('lock'))return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.m){if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){if(!tamE){g.m='k';return}g.m=g.x-g.r.left<g.w/2?'b':'s'}else if(Math.abs(dx)>20&&M.d){g.m='z';M.sur=M.c}else return}if(g.m==='k')return;
 if(g.m==='z'){M.sur=clamp(g.t0+dx/g.w*180,0,M.d);bal(hm(M.sur));return ciz()}const f=clamp((g.m==='b'?g.p:g.s)-dy/(g.h*.75),g.m==='b'?.02:0,1),l=$('#lv');if(g.m==='b'){isik=f;A?.isik(f)}else{ses=f;if(Date.now()-sg>90){sg=Date.now();K('Application.SetVolume',{volume:Math.round(f*100)}).catch(()=>{})}}l.style.cssText=(g.m==='b'?'left':'right')+':calc(30px + var(--sl))';l.classList.add('on');$('i',l).style.transform=`scaleY(${f})`;bal((g.m==='b'?'Parlaklık ':'Ses ')+'%'+Math.round(f*100));clearTimeout(g.t);g.t=setTimeout(()=>l.classList.remove('on'),900)};
GE.onpointerup=GE.onpointercancel=e=>{const q=g;g=null;if(!q||!M)return;if(q.m==='z'){const t=M.sur;M.sur=null;return sar(t)}if(q.m==='k'){if(e.clientY-q.y>60)kucult();else if(e.clientY-q.y<-50)tam(true);return}if(q.m==='s')K('Application.SetVolume',{volume:Math.round(ses*100)}).catch(()=>{});if(q.m||e.type==='pointercancel')return;if(PL.classList.contains('lock')){PL.classList.add('lu');clearTimeout(skt);skt=setTimeout(()=>PL.classList.remove('lu'),2600);return}
 const n=performance.now(),x=(q.x-q.r.left)/q.w,b=x<.38?-1:x>.62?1:0;if(b&&n-st<320&&sx===b){clearTimeout(skt);st=n;ui(0);sar(M.c+b*10);const s=$(b<0?'.sk.l':'.sk.r2');s.classList.remove('on');s.offsetWidth;s.classList.add('on');return}st=n;sx=b;clearTimeout(skt);const a=!PL.classList.contains('ui');skt=setTimeout(()=>ui(a),b?230:0)};
const TL=$('.tl'),ts=e=>{const r=TL.getBoundingClientRect();return clamp((e.clientX-r.left)/(r.width-8),0,1)*M.d};TL.onpointerdown=e=>{if(!M?.d)return;TL.setPointerCapture(e.pointerId);TL.classList.add('g');clearTimeout(uit);M.sur=ts(e);bal(hm(M.sur));ciz()};TL.onpointermove=e=>{if(M?.sur!=null&&TL.classList.contains('g')){M.sur=ts(e);bal(hm(M.sur));ciz()}};TL.onpointerup=TL.onpointercancel=()=>{if(M?.sur==null)return;TL.classList.remove('g');const t=M.sur;M.sur=null;sar(t);ui(1)};
const DIL={tur:'Türkçe',eng:'İngilizce',ger:'Almanca',deu:'Almanca',fre:'Fransızca',fra:'Fransızca',spa:'İspanyolca',ita:'İtalyanca',rus:'Rusça',jpn:'Japonca',kor:'Korece',ara:'Arapça',por:'Portekizce',tr:'Türkçe',en:'İngilizce'},dilA=s=>[DIL[s.language]||s.language||'Bilinmeyen dil',s.name&&!s.name.includes(DIL[s.language]||'~')?s.name:''];
function menu(k){if(!M)return;const p=M.pr||{};if(k==='alt'){const c=p.subtitleenabled?p.currentsubtitle?.index:-1;sheet(`<h2>Altyazı</h2><div class="dl"><button data-dl="-">${I('eks')}</button><div><b class="gcs">${gcY()}</b><small>Gecikme</small></div><button data-dl="+">${I('art')}</button></div><button class="ro ${c===-1?'on':''}" data-su="-1"><div>Kapalı</div>${c===-1?I('tik'):''}</button>${(p.subtitles||[]).map(s=>{const[a,b]=dilA(s);return`<button class="ro ${c===s.index?'on':''}" data-su="${s.index}"><div>${E(a)}${b?`<small>${E(b)}</small>`:''}</div>${c===s.index?I('tik'):''}</button>`}).join('')}<button class="ro" data-m="bul">${I('ara')}<div>Altyazı bul ve indir</div></button>`)}
 else if(k==='ses')sheet(`<h2>Ses</h2>${(p.audiostreams||[]).map(s=>{const[a,b]=dilA(s),c=p.currentaudiostream?.index===s.index;return`<button class="ro ${c?'on':''}" data-au="${s.index}"><div>${E(a)}<small>${E([b,s.codec?.toUpperCase(),s.channels?(s.channels>5?'5.1':s.channels+' kanal'):''].filter(Boolean).join('  '))}</small></div>${c?I('tik'):''}</button>`}).join('')||'<p class="no">Başka ses yok</p>'}`);
 else if(k==='bul'){kapa();kodiAc(['ActivateWindow(subtitlesearch)'])}else if(k==='dah')sheet(`<h2>Görüntü</h2><button class="ro" data-b="Action(AspectRatio)">${I('buy')}<div>Görüntü boyutunu değiştir<small>Her dokunuşta sıradaki boyut</small></div></button><button class="ro" data-ko="ActivateWindow(osdvideosettings)">${I('ayr')}<div>Bütün görüntü ayarları</div></button><button class="ro" data-ko="ActivateWindow(osdaudiosettings)">${I('ses')}<div>Bütün ses ayarları</div></button><button class="ro" data-ko="ActivateWindow(osdsubtitlesettings)">${I('alt')}<div>Bütün altyazı ayarları</div></button>`)}

/* ---------- Kodi'nin pencereleri ---------- */
function kodiAc(b=[],oto){kodiOto=!!oto;kodiE=true;A?.kodi(true);yap('SetProperty(sine.kodi,1,home)',...b)}let kodiE=false,kodiT;
S.kodiBitti=()=>{if(!kodiE)return;kodiE=false;kodiOto=false;A?.kodi(false);yap('ClearProperty(sine.kodi,home)');if(tamE)A?.tam(true);setTimeout(yer,80);if(!M)yap('Dialog.Close(all,true)','ActivateWindow(home)');eklenti().then(()=>{if(cur==='ana'&&!M)ana();else if(cur==='kes')kes()})};
S.dondu=()=>{if(hat)sine({is:'durum'})};
let mt;const mesgul=(t,ms)=>{const m=$('#mes');$('span:last-child',m).textContent=t;m.classList.add('on');clearTimeout(mt);if(ms)mt=setTimeout(()=>m.classList.remove('on'),ms)},mesK=()=>{clearTimeout(mt);$('#mes').classList.remove('on')};
/* Bunlar bilgi kutusu ya da Kodi'nin kendi oynatıcı tuşları: karışılmaz */
const SUS=new Set([9999,0,10104,10107,10115,10116,10120,10145,10151,12901,10142,12904,10126,10800]);let DG=null;
function dgKapat(){if(!DG)return;const x=DG;dgG(null);if(x.d===10101)sine({tikla:10});else yap('Action(Back)');bekA=null}
function dgG(x){DG=x;$('#dg').classList.toggle('on',!!x)}
let soruA=0;S.yazildi=t=>{soruA=0;if(t==null)yap('Action(Back)');else K('Input.SendText',{text:t,done:true}).catch(()=>{})};
function pencere(x){if(kodiE){const yk=x.d===10103||x.d===10109;if(yk&&!soruA){soruA=1;const b=duz(x.baslik)||'Yaz';A?.yaziSor(b,duz(x.yazi),x.d===10109,/şifre|parola|password|pin/i.test(b))}else if(!yk&&soruA){soruA=0;A?.yaziKapat()}clearTimeout(kodiT);if(kodiOto&&SUS.has(x.d))kodiT=setTimeout(S.kodiBitti,700);return}
 if(x.d===10138||x.d===10160){if(!M?.ac)mesgul('Yükleniyor');return}mesK();if(SUS.has(x.d)){dgG(null);return}
 const e=$('#dg>div'),b=duz(x.baslik),yz=duz(x.yazi);
 if(x.d===12000||x.d===10106){const l=x.oge||[];if(!l.length)return;dgG(x);e.innerHTML=`<h2>${E(b||'Seç')}</h2><div class="og">${l.map((o,i)=>{const r=res(o[2]);return`<button class="ls" data-se="${o[4]??i}">${r?`<i>${pic(r)}</i>`:''}<div><b>${E(duz(o[0]))}</b>${duz(o[1])?`<small>${E(duz(o[1]))}</small>`:''}</div>${o[3]?I('tik'):''}</button>`}).join('')}</div>${x.coklu?'<div class="tu"><button class="B" data-ti="5">Tamam</button></div>':''}`;look(e);return}
 if([10100,12002,10101].includes(x.d)){const ayni=DG?.d===x.d&&x.d===10101;dgG(x);if(ayni){$('p',e).textContent=yz;return}const t=(x.tus||[]).filter(q=>duz(q[1]));e.innerHTML=`<h2>${E(b)}</h2>${x.d===10101?'<span class="dn" style="margin:8px auto 16px"></span>':''}<p>${E(yz)}</p><div class="tu">${t.map((q,i)=>`<button class="B ${i||x.d===10101?'d':''}" data-ti="${q[0]}">${E(duz(q[1]))}</button>`).join('')||`<button class="B" data-ti="${x.d===12002?10:10}">Tamam</button>`}</div>`;return}
 if(x.d===10103||x.d===10109){if(DG?.d===x.d)return;const q=bekA&&Date.now()-bekA.t<120000&&x.d===10103?bekA.q:null;if(q&&!/şifre|parola|password|user|kullanıcı|mail|pin/i.test(b)){bekA=null;K('Input.SendText',{text:q,done:true}).catch(()=>{});return}dgG(x);e.innerHTML=`<h2>${E(b||'Yaz')}</h2><form><div class="se"><input ${x.d===10109?'inputmode="numeric"':''} autocomplete="off" autocapitalize="off" value="${E(yz)}"></div><div class="tu"><button class="B">Tamam</button></div></form>`;$('form',e).onsubmit=v=>{v.preventDefault();const t=$('input',e).value;dgG(null);K('Input.SendText',{text:t,done:true}).catch(()=>{})};yaz($('input',e));return}
 if(x.d===10147){dgG(x);e.innerHTML=`<h2>${E(b)}</h2><p>${E(yz)}</p><div class="tu"><button class="B" data-dk>Kapat</button></div>`;return}
 dgG(null);kodiAc([],true)}
$('#dg').onclick=e=>{const b=e.target.closest('button');if(!b){if(e.target.id==='dg')dgKapat();return}if(b.type==='submit'&&b.closest('form'))return;const x=DG;if('dk'in b.dataset)return dgKapat();if(!x)return;dgG(null);if('se'in b.dataset){if(x.d===10106)sine({tikla:+b.dataset.se});else{sine({sec:[x.c,+b.dataset.se]});if(x.coklu)sine({is:'durum'})}}else if('ti'in b.dataset)sine({tikla:+b.dataset.ti})};

/* ---------- tıklamalar ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('#dg'))return;const d=b.dataset,x=k=>reg.get(k);if('ge'in d)return geri();if(b.id==='tara')return aramaAc();if(d.v)return gitS(d.v);if(d.d)return kapa(),dokun(x(d.d));if(d.l)return liste(x(d.l));if(d.oy)return oynat(x(d.oy));if(d.bas)return oynat(x(d.bas),1);if('kl'in d)return klasorAc(d.kl,d.n);if(d.fo)return oynat({k:d.fo,n:b.innerText,h:b.innerText,oy:1});if('yok'in d)return toast('Bu favori yalnızca Kodi’de açılır');if(d.ks){ks=d.ks;return kes()}if(d.tu)return turAc(d.tu,d.n);if('rd'in d)return rdAccount();if(d.torrent)return torrentAc(x(d.torrent));if(d.ka)return kaynakta(d.ka);if(d.ke)return eklentide(d.ke,d.q);if('y'in d)return d.y?A?.ac('https://www.youtube.com/watch?v='+d.y):toast('Fragman bulunamadı');
 if(d.dl)return M&&gecik(d.dl);if(d.m)return menu(d.m);if(d.su){const i=+d.su;K('Player.SetSubtitle',i<0?{playerid:1,subtitle:'off'}:{playerid:1,subtitle:i,enable:true}).then(izle).catch(()=>{});return kapa()}if(d.au){K('Player.SetAudioStream',{playerid:1,stream:+d.au}).then(izle).catch(()=>{});return kapa()}if(d.b)return yap(d.b);if(d.ko)return kapa(),kodiAc([d.ko]);
 if(d.pk){const i=+d.pk;const[p]=Z.pin.splice(i,1);if(d.i==='y')Z.pin.splice(Math.max(0,i-1),0,p);save();ana();return Z.pin.length?ayar('satir'):(kapa(),pro())}if(d.z)return ayar(d.z)});
function ayar(z){if(z==='kur')return kapa(),kodiAc(['ActivateWindow(AddonBrowser)']);if(z==='kodi')return kodiAc(['ActivateWindow(home)']);if(z==='oynat')return kodiAc(['ActivateWindow(PlayerSettings)']);if(z==='cik')return sheet(`<h2>Sine kapansın mı?</h2><div style="padding:8px 20px;display:grid;gap:10px"><button class="B" data-b="Quit">Kapat</button></div>`);
 if(z==='satir')return Z.pin.length?sheet(`<h2>Ana sayfa satırları</h2>${Z.pin.map((p,i)=>`<div class="ro"><div>${E(p.n)}</div>${i?`<button data-pk="${i}" data-i="y" aria-label="Yukarı" style="padding:10px;transform:rotate(90deg)">${I('geri')}</button>`:''}<button data-pk="${i}" data-i="s" aria-label="Kaldır" style="padding:10px">${I('car')}</button></div>`).join('')}`):toast('Bir listeyi açıp raptiyeye dokun');
 if(z==='sil')return sheet(`<h2>Geçmiş silinsin mi?</h2><p class="no">Kaldığın yerler silinir, listen kalır.</p><div style="padding:8px 20px;display:grid;gap:10px"><button class="B" data-z="sil2">Sil</button></div>`);if(z==='sil2'){Z.hist={};save();kapa();hs=[];ana();if(cur==='pro')pro();return toast('Temizlendi')}
 if(z==='tmdb'){sheet(`<h2>TMDB’yi bağla</h2><p class="no">1. Hesap açıp Ayarlar, API bölümünden ücretsiz anahtar al.<br>2. Anahtarı kopyala, buraya dönüp yapıştır.</p><form><div class="se"><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="TMDB API anahtarı" aria-label="TMDB API anahtarı"></div><div style="padding:16px 20px 0;display:grid;gap:10px"><button type="button" class="B d" id="yp">Panodan yapıştır</button><button class="B">Bağla</button><button type="button" class="B d" id="ts">themoviedb.org’u aç</button></div></form>`);const f=$('#sh form'),i=$('input',f);$('#yp').onclick=()=>{i.value=(A?.pano()||'').trim()};$('#ts').onclick=()=>A?.ac('https://www.themoviedb.org/settings/api');f.onsubmit=async v=>{v.preventDefault();const k=i.value.trim();if(k.length<30)return toast('Anahtar eksik görünüyor');try{await T('/configuration',{language:'',x:Date.now()},k);key=k;put('key',k);mem.clear();kapa();hs=[];ana();if(cur==='pro')pro();if(cur==='kes')kes();toast('TMDB bağlandı')}catch(x){toast(x.s===401?'TMDB bu anahtarı kabul etmedi':'TMDB’ye ulaşılamadı')}}}}

/* ---------- açılış ---------- */
let bas0=false;const ilT=Date.now(),ilZ=setInterval(()=>{const y=$('#ily'),s=(Date.now()-ilT)/1000;if(bas0||!y)return clearInterval(ilZ);if(s>10)y.textContent=s<45?'Kodi hazırlanıyor, ilk açılış biraz sürebilir':hat?'Kodi açıldı ama yanıt vermiyor':'Kodi henüz başlamadı';if(s>45)$('#ilb').hidden=false},1000);$('#ilb').onclick=()=>kodiAc();async function basla(){for(let i=0;i<80&&hat;i++){try{await K('JSONRPC.Ping',{},3000);break}catch{await new Promise(r=>setTimeout(r,300))}}if(!bas0){bas0=true;await ana();const e=$('#ilk');e.style.transition='opacity .35s';e.style.opacity=0;setTimeout(()=>e.remove(),400)}
 try{const p=await K('Player.GetActivePlayers');if(p.some(q=>q.playerid===1)&&!M)olay['Player.OnPlay']()}catch{}}
A?.hazir();
}
