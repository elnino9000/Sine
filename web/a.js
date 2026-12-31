'use strict';{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const P={ana:'<path d="M3 11.2 12 4l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',kes:'<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2 5.2-5.2 2 2-5.2z"/>',ara:'<circle cx="11" cy="11" r="6.7"/><path d="m16 16 4.6 4.6"/>',lis:'<path d="M6 4h12a1 1 0 0 1 1 1v15.5l-7-4.6-7 4.6V5a1 1 0 0 1 1-1z"/>',pro:'<circle cx="12" cy="8.3" r="4"/><path d="M4.2 20.4c1-4 4.2-5.7 7.8-5.7s6.800 1.700 7.800 5.700"/>',
oyn:'<path d="M7 4.600v14.800a.8.8 0 0 0 1.220.680l11.800-7.400a.8.8 0 0 0 0-1.360L8.220 3.920A.8.8 0 0 0 7 4.600z"/>',dur:'<path d="M7 4.500h3.200v15H7zM13.800 4.500H17v15h-3.200z"/>',geri:'<path d="m15 5-7 7 7 7"/>',asa:'<path d="m5 9 7 7 7-7"/>',sag:'<path d="m9 5 7 7-7 7"/>',art:'<path d="M12 5v14M5 12h14"/>',eks:'<path d="M5 12h14"/>',tik:'<path d="m5 12.500 4.600 4.600L19.500 7"/>',car:'<path d="M6 6l12 12M18 6 6 18"/>',fra:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10.300 9.300 4.700 2.700-4.700 2.700z"/>',kay:'<path d="M4 7h16M4 12h16M4 17h9"/><circle cx="18" cy="17" r="2.300"/>',
g10:'<path d="M4.500 8.500A8.500 8.500 0 1 1 3.500 13"/><path d="M4 3.800v5h5"/><text x="12.300" y="16" font-size="7.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',i10:'<path d="M19.500 8.500A8.500 8.500 0 1 0 20.500 13"/><path d="M20 3.800v5h-5"/><text x="11.700" y="16" font-size="7.500" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',kil:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7.700a4 4 0 0 1 8 0v2.800"/>',alt:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 11h4M14 11h3M7 15h9"/>',ses:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.300 4.300 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>',kal:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',hiz:'<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/>',isi:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M18.400 5.600 17 7M7 17l-1.400 1.400"/>',dos:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',bag:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>',zar:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 15.500h.01M12 12h.01M15.500 8.500h.01M8.500 15.500h.01" stroke-width="2.700"/>'};
const I=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
P.buy='<path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"/>';P.kuc='<path d="M9 4v4a1 1 0 0 1-1 1H4M15 4v4a1 1 0 0 0 1 1h4M9 20v-4a1 1 0 0 0-1-1H4M15 20v-4a1 1 0 0 1 1-1h4"/>';P.eke='<rect x="4" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.800"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.800"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.800"/>';P.ign='<path d="M9 4h6l-1 6 3.500 3.500h-11L10 10zM12 13.500V21"/>';P.ayr='<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>';P.guc='<path d="M7 6.500a8 8 0 1 0 10 0M12 3v9"/>';P.bil='<circle cx="12" cy="12" r="9"/><path d="M12 11.500V16M12 8h.01"/>';

const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('sine.'+k))??d}catch{return d}},put=(k,v)=>{const s=JSON.stringify(v);try{localStorage.setItem('sine.'+k,s)}catch{try{Object.keys(localStorage).filter(x=>x.startsWith('sine.c:')).forEach(x=>localStorage.removeItem(x));localStorage.setItem('sine.'+k,s)}catch{}}};
const TV=!!window.Android?.television?.(),A=window.Android,D0=Object.assign({list:[],hist:{},son:[],pin:[]},get('s',{}));const Z=D0;Z.set=Object.assign({oto:1},Z.set);const save=()=>put('s',Z);let key=get('key','');
let toastTimer;
const toast=message=>{
 const el=$('#to');el.textContent=message;el.classList.add('on');
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('on'),3800);
};
const tr1=v=>v.toFixed(1).replace('.',','),hm=s=>{s=Math.max(0,s|0);const h=s/3600|0,m=(s%3600)/60|0;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')},dk=n=>{n=Math.max(1,Math.round(n));return n>=60?`${n/60|0} sa${n%60?` ${n%60} dk`:''}`:n+' dk'};
const S=window.S={toast};

/* ---------- TMDB ---------- */
const TT=6*36e5,mem=new Map;async function T(p,q={},k=key){const v4=k.length>60,u=new URL('https://api.themoviedb.org/3'+p);u.search=new URLSearchParams({language:'tr-TR',...q,...(v4?{}:{api_key:k})});const c='c:'+p+JSON.stringify(q);if(mem.has(c))return mem.get(c);const d=get(c);if(d&&Date.now()-d.t<TT)return d.d;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8500);const z=fetch(u,{signal:controller.signal,headers:v4?{Authorization:'Bearer '+k}:{}}).then(async r=>{if(!r.ok)throw Object.assign(new Error('tmdb'),{s:r.status});const j=await r.json();if(!q.append_to_response&&!q.query)put(c,{t:Date.now(),d:j});return j}).finally(()=>clearTimeout(timer));mem.set(c,z);z.catch(()=>mem.delete(c));return z}
const im=(p,s)=>p?`https://image.tmdb.org/t/p/${s}${p}`:'';
const tm=(x,t)=>{t=x.media_type||t||(x.title?'movie':'tv');return{k:`tmdb:${t}/${x.id}`,t,id:x.id,original:x.original_language,originalTitle:x.original_title||x.original_name,n:x.title||x.name||'',h:x.title||x.name||'',p:im(x.poster_path,'w342'),b:im(x.backdrop_path,'w1280'),l:im(x.backdrop_path,'w780'),y:(x.release_date||x.first_air_date||'').slice(0,4),v:x.vote_average||0,o:x.overview||''}},tms=(l,t)=>(l||[]).map(x=>tm(x,t)).filter(x=>x.t!=='person'&&(x.p||x.b));

/* ---------- ortak parçalar ---------- */
const reg=new Map,R=l=>(l.forEach(x=>reg.set(x.k,x)),l),pic=(u,a='')=>u?`<img data-s="${E(u)}" alt="${E(a)}" decoding="async">`:`<em class="x">${E(a)}</em>`;
const io=new IntersectionObserver(l=>l.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const i=e.target;i.onload=()=>i.classList.add('on');i.onerror=()=>{const x=document.createElement('em');x.className='x';x.textContent=i.alt;i.replaceWith(x)};i.src=i.dataset.s}),{rootMargin:'400px 600px'}),look=r=>$$('img[data-s]:not([src])',r).forEach(i=>io.observe(i));
const pu=x=>x.v?tr1(x.v):'',ad=x=>x.B&&x.dz?`${x.dz}  S${x.S} B${x.B}`:x.n;
const po=x=>`<button class="p" data-d="${E(x.k)}"><i>${pic(x.p||x.l||x.ic,x.n)}${pu(x)?`<span class="n">${pu(x)}</span>`:''}</i><b>${E(x.n)}</b><small>${x.y||'&nbsp;'}</small></button>`;
const row=(h,l,y)=>l.length?`<section class="s">${y?`<button class="bas" data-kl="${E(y)}" data-n="${E(h)}"><h2>${E(h)}</h2>${I('sag')}</button>`:`<h2>${E(h)}</h2>`}<div class="r">${R(l).map(po).join('')}</div></section>`:'';
const bos=(i,b,p,t='')=>`<div class="em">${I(i)}<b>${b}</b>${p}${t}</div>`,DN='<span class="dn"></span>';
const baslik=x=>x.lg?`<img class="lg" data-s="${E(x.lg)}" alt="${E(x.n)}">`:`<h1 class="bs">${E(x.dz&&x.B?x.dz:x.h||x.n)}</h1>`;

/* ---------- ana sayfa ---------- */
const nav=[['ana','Ana Sayfa'],['kes','Keşfet'],['lis','Listem'],['pro','Profil']];let cur='ana';
$('#nav').innerHTML=nav.map(([k,n])=>`<button data-v="${k}" class="${k==='ana'?'on':''}">${I(k)}${n}</button>`).join('');$('#tara').innerHTML=I('ara');
const gec=()=>Playback.continueRows(Object.values(Z.hist));
const HZ=[['Bu hafta gündemde','/trending/all/week'],['Popüler filmler','/movie/popular','movie'],['Popüler diziler','/tv/popular','tv'],['Klasikler','/movie/top_rated','movie']];
let hs=[],hi=0,ht;
const offline=(fn,reason='İnternet bağlantısı yok')=>{
 const div=document.createElement('div');
 div.className='retryBox';
 div.innerHTML=`<b>${E(reason)}</b><button class="c on">Tekrar dene</button>`;
 $('button',div).onclick=fn;
 return div;
};
async function requestJSON(url){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),8500);
 try{
   const r=await fetch(url,{credentials:'omit',signal:ctrl.signal});
   if(!r.ok)throw Error();
   return await r.json();
 }finally{clearTimeout(timeout)}
}
const failures=()=>navigator.onLine===false?'İnternet bağlantısı yok':'İçerik yüklenemedi';
async function ana(){
 const v=$('#v-ana');
 clearTimeout(ht);hs=[];hi=0;
 v.innerHTML='<div id="hero"><div id="hr"></div><div id="ht"></div></div><div id="dev"></div><div id="sat"></div>';
 $('#top').style.cssText='';
 devam();kahraman(gec().map(h=>h.x));
 const s=$('#sat'),groups=key?HZ:[['Filmler',null,'movie'],['Diziler',null,'series']];
 s.innerHTML=groups.map(()=>'<div></div>').join('')+DN;
 let error401=false,count=0;
 await Promise.all(groups.map(async([name,url,type],i)=>{
   try{
     const list=url?tms((await T(url)).results,type):await catalog(type);
     if(!s.isConnected||!list.length)return;
     s.children[i].innerHTML=row(name,list);
     count++;look(s.children[i]);
     if(hs.length<6)kahraman([...hs,...list.slice(0,6)]);
   }catch(e){if(e.s===401)error401=true}
 }));
 if(!s.isConnected)return;
 $('.dn',s)?.remove();
 if(!count)s.append(offline(ana,error401?'TMDB anahtarı geçersiz':failures()));
}
async function catalog(type,genre){
 const path=genre?'/genre='+encodeURIComponent(genre):'';
 const data=await requestJSON('https://v3-cinemeta.strem.io/catalog/'+type+'/top'+path+'.json');
 return data.metas.filter(m=>/^tt\d+$/.test(m.id)).slice(0,24).map(m=>({
   k:'imdb:'+m.id,imdb:m.id,t:type==='series'?'tv':'movie',n:m.name,h:m.name,
   y:String(m.releaseInfo||'').match(/\d{4}/)?.[0]||'',p:'https://images.metahub.space/poster/small/'+m.id+'/img',
   b:'https://images.metahub.space/background/medium/'+m.id+'/img'
 }));
}
function kahraman(l){const u=[],g=new Set;for(const x of l)if((x.b||x.p)&&!g.has(x.k)){g.add(x.k);u.push(x)}const once=hs.map(x=>x.k).join();hs=R(u.slice(0,6));const h=$('#hero');if(!h)return;h.hidden=!hs.length;$('#v-ana').style.paddingTop=hs.length?'0':'calc(70px + var(--ss))';if(once===hs.map(x=>x.k).join())return;
 $('#hr').innerHTML=hs.map(x=>{const y=Z.hist[x.k],q=y&&Playback.resumable(y);return`<div>${pic(innerWidth<innerHeight&&x.k.startsWith('tmdb')?(x.p||x.b).replace('w342','w780'):x.b||x.p,x.n)}<div class="hi sol">${baslik(x)}<div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}${x.B?`<span>S${x.S} B${x.B}</span>`:''}${x.y?`<span>${x.y}</span>`:''}${q?`<span>${dk(y.d/60)}</span>`:''}${x.gn?`<span>${E(x.gn)}</span>`:''}</div>${q?`<div class="pg"><s><i style="width:${y.c/y.d*100}%"></i></s>${dk((y.d-y.c)/60)} kaldı</div>`:''}<div class="hb"><button class="B" ${q?`data-oy="${E(x.k)}"`:`data-d="${E(x.k)}"`}>${I('oyn')}${q?'Devam et':'İncele'}</button><button class="B d" data-l="${E(x.k)}" aria-label="Listeme ekle">${I(ln(x)?'tik':'art')}</button></div></div></div>`}).join('');$('#ht').innerHTML=hs.length>1?hs.map(()=>'<i></i>').join(''):'';look(h);
 let z;$('#hr').onscroll=()=>{clearTimeout(z);z=setTimeout(()=>{const i=Math.round($('#hr').scrollLeft/$('#hr').clientWidth);if(i!==hi){hi=i;isaret()}},110)};hi=0;isaret()}
function isaret(){$$('#ht i').forEach((e,j)=>e.className=j<hi?'gc':j===hi?'a':'');$$('#hr>div').forEach((e,j)=>e.classList.toggle('a',j===hi));clearTimeout(ht);if(hs.length>1)ht=setTimeout(()=>{const h=$('#hr');if(!h)return;if(cur==='ana'&&!ust.length&&!document.hidden&&$('#v-ana').scrollTop<200&&!M){hi=(hi+1)%hs.length;h.scrollTo({left:h.clientWidth*hi,behavior:'smooth'})}isaret()},7000)}
$('#v-ana').addEventListener('scroll',()=>{const y=$('#v-ana').scrollTop;$('#top').style.cssText=hs.length?`opacity:${clamp(1-y/160,0,1)};visibility:${y>160?'hidden':'visible'}`:''},{passive:true});
function devam(){const e=$('#dev');if(!e)return;const l=gec().slice(0,20);R(l.map(h=>h.x));e.innerHTML=l.length?`<section class="s"><h2>İzlemeye devam et</h2><div class="r">${l.map(h=>`<button class="w" data-oy="${E(h.x.k)}" data-uz="${E(h.x.k)}"><i>${pic(h.x.b||h.x.l||h.x.p,h.x.n)}<q>${I('oyn')}</q><em><s style="width:${h.c/h.d*100}%"></s></em></i><b>${E(ad(h.x))}</b><small>${dk((h.d-h.c)/60)} kaldı</small></button>`).join('')}</div></section>`:'';look(e)}

/* ---------- keşfet, listem, profil ---------- */
const genres={Action:'Aksiyon',Adventure:'Macera',Animation:'Animasyon',Comedy:'Komedi',Crime:'Suç',Documentary:'Belgesel',Drama:'Dram',Family:'Aile',Fantasy:'Fantastik',History:'Tarih',Horror:'Korku',Mystery:'Gizem',Romance:'Romantik','Sci-Fi':'Bilim kurgu',Thriller:'Gerilim',War:'Savaş',Western:'Western'};
let discoverType='movie';
async function kes(){
 const v=$('#v-kes');
 v.innerHTML=`<div class="hd"><h1>Keşfet</h1></div><button class="se" id="searchAll">${I('ara')}Film veya dizi ara</button>
 <div class="r">${[['movie','Filmler'],['tv','Diziler']].map(([k,label])=>`<button data-type="${k}" class="c ${discoverType===k?'on':''}">${label}</button>`).join('')}</div><div id="ki">${DN}</div>`;
 $('#searchAll').onclick=aramaAc;
 $$('[data-type]',v).forEach(btn=>btn.onclick=()=>{discoverType=btn.dataset.type;kes()});
 const area=$('#ki'),type=discoverType;
 try{
   const genreList=key?(await T('/genre/'+type+'/list')).genres:Object.entries(genres).map(([id,name])=>({id,name}));
   if(!area.isConnected)return;
   area.innerHTML='<div class="r genres"></div><div class="gr">'+DN+'</div>';
   for(const g of genreList){
     const btn=document.createElement('button');
     btn.className='c';btn.textContent=g.name;
     btn.onclick=()=>key?turAc(type+':'+g.id,g.name):genreCine(type,g);
     $('.genres',area).append(btn);
   }
   const list=key?tms((await T('/'+type+'/popular')).results,type):await catalog(type==='tv'?'series':'movie');
   if(!list.length)throw Error();
   $('.gr',area).innerHTML=R(list).map(po).join('');look(area);
 }catch{area.replaceChildren(offline(kes,failures()))}
}
function genreCine(type,g){
 const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>${E(g.name)}</h2></div><div class="gr"></div>`);
 const grid=$('.gr',o);
 async function load(){
   grid.innerHTML=DN;
   try{
     const list=await catalog(type==='tv'?'series':'movie',g.id);
     if(!list.length)throw Error();
     grid.innerHTML=R(list).map(po).join('');look(grid);
   }catch{grid.replaceChildren(offline(load,failures()))}
 }
 load();
}
let cloudCache=null,cloudGeneration=0,addOnce=Debrid.pendingAdds();
const deniedPackages=Debrid.restrictions(get('rdRestricted',[]));
function clearCloud(){
 addOnce=Debrid.pendingAdds();deniedPackages.clear();put('rdRestricted',[]);
 cloudCache=null;cloudGeneration++;Z.transfers={};save();
 $$('.cloud').forEach(e=>e.replaceChildren());
}
function rememberTransfer(id,x){
 if(!id||!x.imdb||!x.t)return;
 const {imdb,k,n,t,p,y,original,S,B,dz,next,baseKey,release}=x;
 Z.transfers=Object.fromEntries([[id,{imdb,k,n,t,p,y,original,S,B,dz,next,baseKey,release}],
   ...Object.entries(Z.transfers||{}).filter(([key])=>key!==id).slice(0,99)]);
 save();
}
async function cloud(refresh=false){
 if(!window.RD?.connected())return [];
 if(!refresh&&cloudCache&&Date.now()-cloudCache.time<30000)return cloudCache.rows;
 const gen=cloudGeneration;
 const rows=(await Debrid.call('library')).items||[];
 if(gen!==cloudGeneration)return [];
 cloudCache={time:Date.now(),rows};
 return rows;
}
function library(){
 const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>Real-Debrid</h2><button class="refresh" aria-label="Yenile">↻</button></div><div class="se"><input placeholder="Dosya ara" type="search"></div><div class="cloud">${DN}</div>`);
 const box=$('.cloud',o),field=$('input',o);
 let rows=[],timer,loading=false;
 function draw(){
   const query=field.value.toLocaleLowerCase('tr').trim();
   box.replaceChildren();
   for(const row of rows.filter(r=>r.filename.toLocaleLowerCase('tr').includes(query))){
     const b=document.createElement('button');
     const ready=row.status==='downloaded',choose=row.status==='waiting_files_selection';
     const state=ready?'Hazır':choose?'Dosya seç':/error|dead|virus/.test(row.status)?'Kullanılamıyor':'Hazırlanıyor · %'+row.progress;
     b.className='ro';b.disabled=!ready&&!choose;
     b.innerHTML=`<div>${E(row.filename)}<small>${state}</small></div>${ready?I('oyn'):''}`;
     b.onclick=()=>{
       const x=Z.transfers?.[row.id]||{n:row.filename,k:'cloud:'+row.id,t:'movie'};
       rdPlay(x,{...row,episode:x.B?[x.S,x.B]:null,filename:x.release||row.filename},false);
     };
     box.append(b);
   }
   if(!box.childElementCount)box.innerHTML='<p class="no">Sonuç yok</p>';
 }
 async function load(){
   if(loading||!o.classList.contains('on'))return;
   clearTimeout(timer);loading=true;
   try{
     rows=await cloud(true);draw();
     if(rows.some(r=>['downloading','magnet_conversion','queued','compressing','uploading'].includes(r.status)))
       timer=setTimeout(load,15000);
   }catch(e){box.replaceChildren(offline(load,e.message))}
   finally{loading=false}
 }
 field.oninput=draw;$('.refresh',o).onclick=load;load();
}
function savedList(){const l=R(Z.list);$('#v-lis').innerHTML=`<div class="hd"><h1>Listem</h1></div>${l.length?`<div class="gr" style="padding-top:2px">${l.map(po).join('')}</div>`:bos('lis','Listen boş','Bir filmin sayfasında Listem’e dokunarak ekle.')}`;look($('#v-lis'))}
function lis(){
 savedList();
 const open=document.createElement('button');
 open.className='ro';open.innerHTML=I('dos')+'<div>Real-Debrid<small>Hazır dosyalar ve aktarımlar</small></div>';
 open.onclick=()=>window.RD?.connected()?library():rdAccount();
 $('#v-lis .hd').after(open);
 const history=Object.values(Z.hist).sort((a,b)=>b.a-a.a);
 if(!history.length)return;
 const area=document.createElement('section');
 area.className='s';
 area.innerHTML='<h2>İzleme geçmişi</h2><div class="r"></div>';
 for(const h of history){
   const b=document.createElement('button');
   b.className='p';
   b.innerHTML=`<i>${pic(h.x.p||h.x.b,ad(h.x))}</i><b>${E(ad(h.x))}</b><small>${h.finished?'İzlendi':hm(h.c)+' / '+hm(h.d)}</small>`;
   b.onclick=()=>oynat(h.x,h.finished);
   $('.r',area).append(b);
 }
 $('#v-lis .em')?.remove();$('#v-lis').append(area);look(area);
}
function pro(){const sn=Object.values(Z.hist).reduce((a,h)=>a+(h.w||0),0);$('#v-pro').innerHTML=`<div class="hd"><h1>Profil</h1></div><div style="padding:0 20px"><button class="B" data-rd>Real-Debrid hesabı</button></div><div class="st"><div><b>${Object.keys(Z.hist).length}</b><small>açılan</small></div><div><b>${Z.list.length}</b><small>listede</small></div><div><b>${sn>=3600?tr1(sn/3600):Math.round(sn/60)}</b><small>${sn>=3600?'saat':'dakika'}</small></div></div>
 <button class="ro" data-z="tmdb">${I('bag')}<div>TMDB</div>${I('sag')}</button><button class="ro" data-z="sil">${I('car')}<div>Geçmişi temizle</div></button><button class="ro" data-z="licenses"><div>Lisanslar</div></button>`}
const sayfa={ana:devam,kes,lis,pro};function gitS(k){if(k===cur){while(ust.length)geri();$('#v-'+k).scrollTo({top:0,behavior:'smooth'});return}while(ust.length)geri();cur=k;$$('.v').forEach(v=>v.classList.toggle('on',v.id==='v-'+k));$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===k));$('#top').hidden=k!=='ana';sayfa[k]()}

/* ---------- üst üste açılan sayfalar ---------- */
const ust=[],ek=f=>ust.push(f),geri=()=>{const f=ust.pop();f&&f();return!!f};
S.geri=()=>{if(sac)return geri();if(PL.classList.contains('on')){if(PL.classList.contains('lock'))return true;if(tamE)tam(false);else if(M?.ac)durdur();else kucult();return true}if(ust.length)return geri();if(cur!=='ana'){gitS('ana');return true}return false};
let sac=0;function sheet(h){const d=$('#sh>div');d.innerHTML=h;d.scrollTop=0;look(d);if(!sac){sac=1;$('#sh').classList.add('on');ust.push(shK)}}const shK=()=>{sac=0;$('#sh').classList.remove('on')},kapa=()=>{if(sac){const i=ust.lastIndexOf(shK);i>=0&&ust.splice(i,1);shK()}};$('#sh>button').onclick=kapa;
function acS(h){const o=document.createElement('section');o.className='o';o.innerHTML=h;$('#ds').append(o);look(o);o.offsetWidth;o.classList.add('on');ek(()=>{o.classList.remove('on');setTimeout(()=>o.remove(),380)});return o}
const ln=x=>Z.list.some(y=>y.k===x.k);function liste(x){if(ln(x)){Z.list=Z.list.filter(y=>y.k!==x.k);void 0}else{Z.list.unshift(x);void 0}save();$$('[data-l]').filter(b=>b.dataset.l===x.k).forEach(b=>{b.classList.toggle('on',ln(x));if(b.classList.contains('d')||b.closest('.watch'))$('svg',b).outerHTML=I(ln(x)?'tik':'art')});if(cur==='lis')lis()}

function dokun(x){
 if(!x)return;
 if(x.rd||x.directResume)return oynat(x);
 if(x.imdb)return cineDetail(x);
 if(x.k.startsWith('tmdb:'))return detay(x);
}
async function cineDetail(x){
 const o=acS(`<button class="bk" data-ge aria-label="Geri">${I('geri')}</button><div class="dt" style="margin-top:-44px">${pic(x.b||x.p,x.n)}<div class="hi"><h1 class="bs" style="text-align:center">${E(x.n)}</h1><div class="mt">${E(x.y)}</div></div></div>
 <div class="ic"><div style="padding:16px 20px"><button class="B" data-torrent="${E(x.k)}">${I('oyn')}${x.t==='tv'?'Bölümler':'İzle'}</button></div><div class="ac"><button data-l="${E(x.k)}">${I('lis')}Listem</button></div><div class="extra">${DN}</div></div>`);
 const extra=$('.extra',o);
 async function load(){
   extra.innerHTML=DN;
   try{
     const {meta}=await requestJSON('https://v3-cinemeta.strem.io/meta/'+(x.t==='tv'?'series':'movie')+'/'+x.imdb+'.json');
     if(!o.isConnected)return;
     const tags=(meta.genres||[]).map(g=>genres[g]||g);
     $('.mt',o).textContent=[meta.imdbRating?'★ '+meta.imdbRating:'',x.y,meta.runtime].filter(Boolean).join(' · ');
     extra.innerHTML=`<div class="subgenre">${E(tags.join(' · '))}</div><p class="tx">${E(meta.description)}</p><div class="subgenre">${E((meta.cast||[]).slice(0,4).join(' · '))}</div>`;
     if(Array.isArray(meta.videos))episodeCache.set(x.imdb,Tarama.episodes(meta.videos));
   }catch{extra.replaceChildren(offline(load,failures()))}
 }
 load();
}
/* TMDB film sayfası */
async function detay(x){const o=acS(`<button class="bk" data-ge aria-label="Geri">${I('geri')}</button><div class="dt" style="margin-top:-44px">${pic(x.b||x.p,x.n)}<div class="hi"><h1 class="bs" style="text-align:center">${E(x.n)}</h1></div></div><div class="ic">${DN}</div>`);
 try{const d=await T(`/${x.t}/${x.id}`,{append_to_response:'credits,videos,images,recommendations',include_image_language:'tr,en,null',include_video_language:'tr,en'});if(!o.isConnected)return;const L=d.images?.logos||[],lg=(L.find(l=>l.iso_639_1==='tr')||L.find(l=>l.iso_639_1==='en')||L[0])?.file_path;x={...tm(d,x.t),lg:im(lg,'w500')};R([x]);const sr=x.t==='tv'?d.number_of_seasons+' sezon':d.runtime?dk(d.runtime):'',vd=(d.videos?.results||[]).filter(v=>v.site==='YouTube'),fr=vd.find(v=>v.type==='Trailer'&&v.iso_639_1==='tr')||vd.find(v=>v.type==='Trailer')||vd[0];
 $('.dt',o).innerHTML=`${pic(x.b||x.p,x.n)}<div class="hi">${x.lg?`<img class="lg" data-s="${E(x.lg)}" alt="${E(x.n)}">`:`<h1 class="bs" style="text-align:center">${E(x.n)}</h1>`}<div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}<span>${x.y}</span><span>${sr}</span></div><div class="mt" style="color:var(--g)">${(d.genres||[]).slice(0,3).map(g=>E(g.name)).join(', ')}</div></div>`;
 $('.ic',o).innerHTML=`<div style="padding:16px 20px 0"><button class="B" data-torrent="${E(x.k)}">${I('oyn')}İzle</button></div><div class="ac"><button data-y="${fr?E(fr.key):''}">${I('fra')}Fragman</button><button data-l="${E(x.k)}" class="${ln(x)?'on':''}">${I('lis')}Listem</button></div><p class="tx k">${E(d.overview||'Türkçe özet henüz eklenmemiş.')}</p>${(d.credits?.cast||[]).length?`<section class="s"><h2>Oyuncular</h2><div class="r">${d.credits.cast.slice(0,14).map(c=>`<div class="ca"><i>${c.profile_path?pic(im(c.profile_path,'w185'),c.name):E(c.name[0])}</i>${E(c.name)}<small>${E(c.character)}</small></div>`).join('')}</div></section>`:''}${row('Benzerleri',tms(d.recommendations?.results,x.t).slice(0,15))}`;look(o);$('.tx.k',o).onclick=e=>e.target.classList.toggle('k')}catch(e){if(o.isConnected)$('.ic',o).innerHTML=bos('bag','Bilgiler gelmedi','İnternetini kontrol et.')}}
async function turAc(k,n){const[t,g]=k.split(':');const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>${E(n)}</h2></div><div class="gr" style="padding-top:4px"></div><div class="so" style="height:1px"></div>`);let s=1,m=0,var2=new Set;const yk=async()=>{if(m)return;m=1;try{const j=await T('/discover/'+t,{with_genres:g,page:s++,sort_by:'popularity.desc','vote_count.gte':50}),l=R(tms(j.results,t).filter(x=>!var2.has(x.k)&&var2.add(x.k)));$('.gr',o).insertAdjacentHTML('beforeend',l.map(po).join(''));look(o);m=j.total_pages<s?1:0}catch{m=1;s--;$('.gr',o).append(offline(()=>{m=0;$('.retryBox',o)?.remove();yk()},failures()))}};new IntersectionObserver(l=>l[0].isIntersecting&&yk(),{root:o,rootMargin:'900px'}).observe($('.so',o))}

/* ---------- arama ---------- */
/* yazı kutusuna geçer ve telefonun kendi klavyesini açar */
const yaz=i=>setTimeout(()=>{if(!i?.isConnected)return;i.focus();A?.klavye?.()},140);
let bekA=null;function aramaAc(){const o=acS(`<div class="st2" style="padding-right:20px"><button data-ge aria-label="Geri">${I('geri')}</button><form class="se" style="margin:0;flex:1;height:50px">${I('ara')}<input type="search" enterkeyhint="search" autocomplete="off" placeholder="Film ya da dizi"></form></div><div class="as"></div>`),q=$('input',o),e=$('.as',o);let z,n=0;
 const bul=async()=>{const s=q.value.trim(),b=++n;if(s.length<2){e.innerHTML=Z.son.length?`<section class="s"><h2>Son aradıkların</h2><div class="r" style="flex-wrap:wrap">${Z.son.map(t=>`<button class="c" data-as="${E(t)}">${E(t)}</button>`).join('')}</div></section>`:'';return}
 e.innerHTML='<div class="s1"></div>';
 if(!key){
   const area=$('.s1',e);
   area.innerHTML=DN;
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
     '<p class="no">Sonuç yok</p>';
   look(area);
   return;
 }
 if(key)try{const l=R(tms((await T('/search/multi',{query:s,include_adult:false})).results));if(b===n&&$('.s1',e)){$('.s1',e).innerHTML=l.length?row('Filmler ve diziler',l):'';look(e)}}catch{}};
 $('form',o).onsubmit=v=>{v.preventDefault();q.blur();const s=q.value.trim();if(s){Z.son=[s,...Z.son.filter(t=>t!==s)].slice(0,10);save()}};q.oninput=()=>{clearTimeout(z);z=setTimeout(bul,260)};o.addEventListener('click',v=>{const b=v.target.closest('[data-as]');if(b){q.value=b.dataset.as;bul()}});bul();yaz(q)}
function rdAccount(){
 const o=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>Real-Debrid</h2></div>
 <div class="trm"><p role="status"></p>
 <button class="B">API anahtarımı aç ↗</button><button class="B">Hesabı bağla</button><button class="B">Bağlantıyı kontrol et</button><button class="B">Bu cihazdan kaldır</button></div>`);
 const [open,login,check,logout]=$$('.B',o), status=$('[role=status]',o);
 const refresh=()=>{check.hidden=logout.hidden=!window.RD?.connected();login.textContent=logout.hidden?'Hesabı bağla':'Anahtarı değiştir'};
 refresh();
 status.textContent=logout.hidden?'':window.RD?.temporary?.()?'Geçici oturum':'Bağlı';
 open.onclick=()=>A?.ac('https://real-debrid.com/apitoken');
 async function action(op){
   login.disabled=check.disabled=logout.disabled=true;
   status.innerHTML=DN;
   try{
     const user=await Debrid.call(op);if(op!=='check')clearCloud();
     status.textContent=op==='logout'?'':(user.type==='premium'?'Premium':'Bağlı')+(user.temporary?' · Geçici oturum':'');
   }catch(e){status.textContent=e.message}
   finally{refresh();login.disabled=check.disabled=logout.disabled=false}
 }
 check.onclick=()=>action('check');
 login.onclick=()=>action('login');
 logout.onclick=()=>action('logout');
}
async function rdPlay(x,item,bas,inline){
 if(!window.RD?.connected()){inline?.finish();return rdAccount()}
 const generation=cloudGeneration;
 let page,timer,stage;
 function panel(){
   if(!page)page=acS(`<div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><h2>Real-Debrid</h2></div>
    <div class="trm"><h2>${E(x.n)}</h2><p role="status">${DN}</p><div class="bul"></div></div>`);
   return page;
 }
 const current=()=>generation===cloudGeneration&&(!page||page.classList.contains('on')&&page===$('#ds').lastElementChild);
 const check=()=>{
   if(!current()||inline&&!inline.current())throw Error('İptal edildi.');
 };
 const update=message=>{
   if(page)$('[role=status]',page).textContent=message;
   else inline.update(message);
 };
 if(!inline)panel();
 const show=message=>{
   clearTimeout(timer);
   timer=setTimeout(()=>{if(current()&&(!inline||inline.current()))update(message)},1200);
 };
 const choose=files=>new Promise((resolve,reject)=>{
   clearTimeout(timer);
   const o=panel(),list=$('.bul',o);
   const closed=new MutationObserver(()=>{if(!o.classList.contains('on')){closed.disconnect();reject(Error('İptal edildi.'))}});closed.observe(o,{attributes:true,attributeFilter:['class']});
   $('[role=status]',o).replaceChildren();
   for(const f of files){
     const b=document.createElement('button');
     b.textContent=f.path+' · '+(f.bytes/1073741824).toFixed(2)+' GB';
     b.onclick=()=>{closed.disconnect();list.replaceChildren();$('[role=status]',o).innerHTML=DN;resolve(f)};
     list.append(b);
   }
 });
 try{
   const request=async(op,...args)=>{
     stage=op;
     const send=()=>Debrid.call(op,...args);
     const data=await (op==='add'?addOnce(item.hash,send):send());
     check();
     if(op==='add'||op==='select')cloudCache=null;
     if(op==='add')rememberTransfer(data.id,x);
     return data;
   };
   const url=await Debrid.resolve(item,{request,check,show,choose});
   check();
   if(page)geri();
   rememberTransfer(item.id,x);
   oynat({...x,k:x.rd?x.k:'rd:'+item.hash+':'+(item.fileId??item.link.split('/').pop()),rd:item.link,release:item.filename||x.release,oy:1},bas,url);
 }catch(e){
   const failure=Debrid.describe(e,stage);
   if(generation===cloudGeneration&&deniedPackages.record(item.hash,failure))put('rdRestricted',deniedPackages.save());
   if(!current()||inline&&!inline.current())return;
   const message=failure.message;
   if(inline){
     if(page)geri();
     inline.error(message,failure);
   }else update(message);
 }finally{
   clearTimeout(timer);
   inline?.finish();
 }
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
   const report=stats=>{
     for(const l of active){
       const status=stats[names.indexOf(l.name)];
       l.note.textContent=status==null?'…':typeof status==='number'?status+' sonuç':String(status);
     }
   };
   return {urls,names,report};
 };
}

const episodeCache=new Map();
function torrentAc(x,target){
 const tv=x.t==='tv',o=acS(`<div class="watch">
 <div class="st2"><button data-ge aria-label="Geri">${I('geri')}</button><span></span>
 ${x.k.startsWith('tmdb:')?`<button aria-label="Ayrıntılar" class="info">${I('bil')}</button>`:''}
 <button data-l="${E(x.k)}" aria-label="Listem">${I(ln(x)?'tik':'art')}</button>
 <button class="options" aria-label="Sağlayıcılar">${I('ayr')}</button></div>
 <div class="cover"><i>${pic(x.p||x.b,x.n)}</i><div><small>${tv?'DİZİ':'FİLM'}</small>
 <h1>${E(x.n)}</h1><div class="facts">${pu(x)?`<b>★ ${pu(x)}</b>`:''}${E(x.y)}</div></div></div>
 <div class="trm config" hidden><div class="sources"></div><textarea rows="2" spellcheck="false" aria-label="Sağlayıcı adresleri" placeholder="https://…/manifest.json"></textarea>
 <button class="B">Uygula</button></div>
 ${tv?'<div class="episodes"><select aria-label="Sezon"></select><select aria-label="Bölüm"></select></div>':''}
 <button class="B autoPlay" disabled>Önerileni oynat</button><div class="filters"></div>
 <details class="restricted" hidden><summary></summary><div></div></details><div class="matches"></div></div>`);
 const list=$('.matches',o),filters=$('.filters',o),config=$('.config',o),sources=providerMenu(o,tv);
 const season=$('.episodes select',o),episode=$('.episodes select:last-child',o);
 const info=$('.info',o);
 if(info)info.onclick=()=>detay(x);
 $('.options',o).onclick=()=>{config.hidden=!config.hidden};
 $('.config .B',o).onclick=()=>{config.hidden=true;scan()};
 let run,rows=[],limit=30,filter=0,busy=true,imdb=x.imdb;
 let active=null,ready=new Map(),accountCheck,inventory=Promise.resolve();
 const diagnosis=document.createElement('div');
 diagnosis.className='rdDiagnosis';
 diagnosis.hidden=true;
 filters.after(diagnosis);
 async function diagnose(failure){
   if(!failure.blocked||failure.fileRestriction||accountCheck)return;
   const gen=cloudGeneration;
   accountCheck=failure.stage==='check'?Promise.resolve('Hesap kontrolü 451 ile reddedildi.'):
     Debrid.call('check').then(user=>user.type==='premium'?'Premium hesap doğrulandı.':'Hesap doğrulandı, Premium etkin değil.')
       .catch(e=>Debrid.describe(e,'check').message);
   const pending=accountCheck,status=await pending;
   if(pending!==accountCheck||life.signal.aborted||gen!==cloudGeneration)return;
   diagnosis.hidden=false;
   diagnosis.textContent=status;
   const button=document.createElement('button');
   button.className='c';button.textContent='Hesabım';button.onclick=rdAccount;
   diagnosis.append(button);
 }
 const items=new Map(),life=new AbortController();
 const observer=new MutationObserver(()=>{if(!o.classList.contains('on')){run?.abort();life.abort();observer.disconnect()}});
 observer.observe(o,{attributes:true,attributeFilter:['class']});
 function options(select,values,unit,selected){
   select.replaceChildren(...values.map(n=>{
     const watched=unit==='Bölüm'&&Object.values(Z.hist).some(h=>h.finished&&h.x.imdb===imdb&&h.x.S===Number(season.value)&&h.x.B===n);
     return new Option(n+'. '+unit+(watched?' ✓':''),n);
   }));
   if(values.includes(selected))select.value=selected;
 }
 let seasons=[];
 function chapters(selected){
   const values=seasons.find(([s])=>s===Number(season.value))?.[1]||[];
   options(episode,values,'Bölüm',selected);
 }
 if(tv){
   season.disabled=episode.disabled=true;
   season.onchange=()=>{chapters();scan()};
   episode.onchange=scan;
 }
 async function loadEpisodes(){
   seasons=episodeCache.get(imdb)||[];
   if(!seasons.length){
     const {meta}=await requestJSON('https://v3-cinemeta.strem.io/meta/series/'+imdb+'.json');
     seasons=Tarama.episodes(meta.videos||[]);
     if(!seasons.length)throw Error();
     episodeCache.set(imdb,seasons);
   }
   if(life.signal.aborted)return;
   options(season,seasons.map(([s])=>s),'Sezon',target?.[0]);
   chapters(target?.[1]);season.disabled=episode.disabled=false;
 }
 const labels={2160:'4K',1080:'1080p',720:'720p',0:'Tümü'};
 for(const q of [0,2160,1080,720]){
   const b=document.createElement('button');
   b.textContent=labels[q];b.dataset.q=q;
   b.onclick=()=>{filter=q;limit=30;render()};
   filters.append(b);
 }
 const retry=document.createElement('button');
 retry.className='reload';retry.setAttribute('aria-label','Yenile');retry.textContent='↻';retry.onclick=scan;filters.append(retry);
 function render(){
   $$('[data-q]',filters).forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.q)===filter)));
   retry.classList.toggle('spin',busy);
   const ep=tv?[Number(season.value),Number(episode.value)]:null;
   const account=Debrid.accountRows(ready,rows,x,ep);
   const {allowed:matches,rejected}=deniedPackages.partition(Tarama.visible([...account,...rows],filter));
   const panel=$('.restricted',o);
   panel.hidden=!rejected.length;
   $('summary',panel).textContent='Real-Debrid telif nedeniyle reddetti · '+rejected.length+' paket (451 / RD 35)';
   $('div',panel).replaceChildren(...rejected.map(row=>{
     const line=document.createElement('p');
     line.textContent=[labels[row.quality]||'',row.bytes?(row.bytes/1073741824).toFixed(2)+' GB':'',...row.hosts].filter(Boolean).join(' · ');
     return line;
   }));
   const keyOf=r=>ep+':'+(r.direct||r.hash+':'+r.file);
   const eligible=matches.filter(r=>!items.get(keyOf(r))?.message);
   const cached=eligible.filter(r=>ready.has(r.hash));
   if(!filter&&cached.length)matches.sort((a,b)=>Number(ready.has(b.hash))-Number(ready.has(a.hash)));
   const best=Tarama.recommend(cached.length?cached:eligible,TV);
   const auto=$('.autoPlay',o);
   auto.disabled=!best||!!active||busy;
   auto.hidden=!busy&&!best;
   auto.textContent=best&&ready.has(best.hash)?'Hesabımdan oynat':'Önerileni oynat';
   auto.onclick=()=>{if(best&&!active&&!busy)list.children[matches.indexOf(best)]?.click()};
   if(best&&matches.indexOf(best)>=limit)matches.splice(limit-1,0,matches.splice(matches.indexOf(best),1)[0]);
   const media=tv?{...x,imdb,S:ep[0],B:ep[1],dz:x.n,n:x.n+' S'+ep[0]+'E'+ep[1]}:{...x,imdb};
   list.replaceChildren(...matches.slice(0,limit).map(r=>{
     const b=document.createElement('button'),size=r.bytes>=1073741824?(r.bytes/1073741824).toFixed(2)+' GB':r.bytes?Math.round(r.bytes/1048576)+' MB':'—';
     const names=[...r.hosts].map(h=>({'movies-api.accel.li':'YTS','eztvx.to':'EZTV','torrentio.strem.fun':'Torrentio','torrentsdb.com':'TorrentsDB'}[h]||h.split('.')[0])).join(' · ');
     b.className='release q'+r.quality;
     b.innerHTML=`<b>${r.quality?labels[r.quality]||r.quality+'p':'—'}</b><div><strong>${size}<em>${E(r.tags.join(' · '))}</em></strong><small>${E(names)}</small></div>
       <span aria-label="${r.seeds} paylaşan">${r.seeds?I('pro')+r.seeds:''}</span>${I('oyn')}`;
     const id=keyOf(r);
     if(r.fromAccount){
       $('strong',b).textContent=r.bytes?size:'Real-Debrid';
       $('small',b).textContent=r.filename;
     }
     if(best===r||ready.has(r.hash)){
       const badge=document.createElement('small');badge.className='pick';badge.textContent=[best===r?'Önerilen':'',ready.has(r.hash)?'Hesabımda':''].filter(Boolean).join(' · ');
       $('div',b).prepend(badge);
     }
     if(!items.has(id))items.set(id,{hash:r.hash,episode:ep,filename:r.filename});
     const selected={...media,video:r.video,release:r.filename||r.title,next:ep?Playback.next(seasons,...ep):null,baseKey:x.k};
     const item=items.get(id);
     if(!r.direct){
       if(active===item)b.setAttribute('aria-busy','true');
       if(item.message){
         const note=document.createElement('span');
         note.className='rdNote';note.setAttribute('role','status');note.textContent=item.message;
         $('div',b).append(note);
       }
     }
     b.onclick=async()=>{
       if(active===item||(!r.direct&&active?.hash===r.hash))return;
       if(!r.direct&&deniedPackages.denied(r.hash)){render();return}
       if(active)active.message='';
       active=null;
       if(r.direct)return oynat({...selected,k:'direct:'+imdb+':'+ep,directResume:true},false,r.direct);
       const attempt={};item.attempt=attempt;active=item;item.message='';render();
       const current=()=>active===item&&item.attempt===attempt&&!life.signal.aborted&&o.classList.contains('on');
       await inventory;
       if(!current())return;
       if(deniedPackages.denied(r.hash)){active=null;render();return}
       Debrid.useReady(item,ready.get(r.hash));
       if(r.fromAccount&&!item.id){active=null;item.message='Hesap kaydı artık yok. Yenile.';render();return}
       rdPlay(selected,item,false,{
         current,update:msg=>{item.message=msg;render()},
         error:(msg,failure)=>{item.failure=msg;diagnose(failure);if(item.reused&&msg.includes('404')){ready.delete(r.hash);delete item.id;delete item.reused;cloudCache=null}},
         finish:()=>{if(current()){active=null;item.message=item.failure||'';item.failure='';render()}}
       });
     };
     return b;
   }));
   if(!matches.length&&rejected.length&&!busy){
     list.innerHTML='<p class="no">Bu listedeki tüm paketler kısıtlı.</p>';
     return;
   }
   if(!matches.length)list.innerHTML=busy?DN:'<button class="again">Sonuç yok · Yenile</button>';
   if($('.again',o))$('.again',o).onclick=scan;
   if(matches.length>limit){
     const b=document.createElement('button');b.className='again';b.textContent='Daha fazla';
     b.onclick=()=>{limit+=30;render()};list.append(b);
   }
 }
 async function scan(){
   active=null;accountCheck=null;diagnosis.hidden=true;run?.abort();
   ready=new Map();
   for(const [id,item] of items)if(item.reused)items.delete(id);
   const current=run=new AbortController();
   rows=[];limit=30;busy=true;render();
   try{
     const {urls,report}=sources();
     inventory=cloud(true).then(data=>{
       if(current.signal.aborted)return;
       for(const row of data){
         if(row.status==='downloaded'&&!ready.has(row.hash))ready.set(row.hash,row);
       }
       for(const [id,item] of items)if(!item.id&&ready.has(item.hash)&&item!==active)items.delete(id);
       if(!list.querySelector('.retryBox'))render();
     }).catch(e=>{
       if(current.signal.aborted)return;
       diagnosis.hidden=false;
       diagnosis.textContent='Real-Debrid kitaplığı kontrol edilemedi. '+e.message;
     });
     if(!urls.length)config.hidden=false;
     if(!imdb){
       const data=await T(`/${x.t}/${x.id}/external_ids`);
       if(current.signal.aborted)return;
       imdb=data.imdb_id;
     }
     if(!/^tt\d+$/.test(imdb))throw Error('İçerik kimliği bulunamadı');
     if(tv&&!seasons.length){
       try{await loadEpisodes()}catch{
         if(!current.signal.aborted){busy=false;retry.classList.remove('spin');list.replaceChildren(offline(scan,'Bölüm bilgisi alınamadı'))}
         return;
       }
       if(current.signal.aborted)return;
     }
     const suffix=tv?':'+season.value+':'+episode.value:'';
     if(!urls.length){await inventory;return}
     await Promise.all([inventory,Tarama.tara(urls,`stream/${tv?'series':'movie'}/${imdb}${suffix}.json`,current.signal,(result,n,failed,stats)=>{
       if(current.signal.aborted)return;
       report(stats);rows=result;render();
     })]);
   }catch(e){if(!current.signal.aborted){busy=false;retry.classList.remove('spin');list.replaceChildren(offline(scan,'Kaynaklar yüklenemedi'));config.hidden=true}}
   finally{if(!current.signal.aborted&&!list.querySelector(".retryBox")){busy=false;render()}}
 }

 // A different app can have changed the library while Sine was in the background.
 const onReturn=()=>{
   if(document.visibilityState==='visible'&&!M&&!active&&!busy&&o===$('#ds').lastElementChild)scan();
 };
 document.addEventListener('visibilitychange',onReturn);
 life.signal.addEventListener('abort',()=>document.removeEventListener('visibilitychange',onReturn),{once:true});
 scan();
}

/* ---------- oynatıcı ---------- */
const PL=$('#pl'),SAH=$('#sah');let M=null,tamE=false,uit,pol;const ORN=()=>M?.ar||16/9;
let serial=0;
const control=(op,value=0)=>A?.control(op,value);
S.durum=()=>({playing:!!M?.on,time:M?.c,ready:!!M&&!M.ac,tamE});
function yer(){if(!A)return;document.body.classList.toggle('yan2',innerWidth>innerHeight);const e=M?.mini?$('#mini .h'):PL.classList.contains('on')?SAH:null;if(PL.classList.contains('on')&&!tamE)SAH.style.height=clamp(innerWidth/ORN(),innerWidth/2.4,innerHeight*.56)+'px';if(!e)return;const r=e.getBoundingClientRect();let w=r.width,h=r.height;A.kutu(r.left,r.top,w,h,w/h)}
addEventListener('resize',()=>{yer();setTimeout(yer,250)});
S.movieMatch=(id,value)=>{
 if(M&&serial===id)M.match?.(value);
};
function prepareLanguages(m){
 const signal=(m.controller=new AbortController()).signal;
 m.rows=[];m.manualAudio=false;m.manualSub=false;m.subRequest=0;
 const x=m.x;
 m.original=x.original||get('original.'+x.imdb,'');
 if(!m.original&&x.imdb)Languages.original(x.imdb,signal).then(lang=>{
   if(lang&&M===m){m.original=lang;put('original.'+x.imdb,lang);pickAudio(m)}
 }).catch(()=>{});
 const match=!x.video&&x.imdb&&/^https:\/\/[^/]+\.real-debrid\.com\//i.test(m.url)?
   new Promise(resolve=>{m.match=resolve;setTimeout(()=>resolve(''),2300)}):Promise.resolve('');
 m.pending=match.then(value=>{
   if(signal.aborted)return [];
   const [hash,size]=value.split(':');
   return Languages.list(hash?{...x,video:{hash,size:Number(size)}}:x,signal,track=>{
     m.reference=Languages.download(track,signal).then(Languages.cues).catch(()=>[]);
   });
 }).catch(()=>[]).then(rows=>{m.rows=rows;return rows});
}
function pickAudio(m){
 if(m.manualAudio||m.audioSet||!m.pr)return;
 const track=Languages.audio(m.pr.audiostreams||[],m.original);
 if(!track)return;
 m.audioSet=true;
 if(m.pr.currentaudiostream?.index!==track.index)control('audio',track.index);
}
function rankedSubs(m){
 return Languages.ranked(m.rows,m.x.release||'',m.pr?.fps);
}
function attachRow(m,sub,text,delay=0){
 if(m.pendingSub){m.queuedSub={sub,text,delay};return}
 m.pendingSub={sub,text,delay};
 A?.subtitle(text,serial);
}
async function applySubs(m,choice){
 m.queuedSub=null;
 const version=++m.subRequest;
 await m.pending;
 if(M!==m||m.subRequest!==version)return;
 const embedded=m.pr?.subtitles?.find(t=>Languages.language(t)==='tr'&&!/forced|zorunlu|signs|songs/i.test(t.name||''));
 if(!choice&&embedded){control('sub',embedded.index);return}
 const options=choice?[choice]:rankedSubs(m).slice(0,4);
 for(const sub of options){
   try{
     const raw=await Languages.download(sub,m.controller.signal);
     if(M!==m||m.subRequest!==version)return;
     const text=Languages.sync(raw,sub,m.pr?.fps,m.d);
     const cues=Languages.cues(text);
     if(!cues.length)continue;
     if(!choice&&!Languages.synced(sub)&&m.d>300&&cues[cues.length-1].time>m.d+60)continue;
     const reference=m.reference&&!Languages.synced(sub)?
       await Promise.race([m.reference,new Promise(r=>setTimeout(()=>r([]),900))]):[];
     if(M!==m||m.subRequest!==version)return;
     attachRow(m,sub,text,Languages.offset(cues,reference));
     return;
   }catch{if(M!==m||m.subRequest!==version)return}
 }
 if(M===m&&choice)toast('Altyazı indirilemedi. Seçim değişmedi.');
}
S.attached=(id,ok,index)=>{
 if(!M||id!==serial)return;
 const m=M,item=m.pendingSub;
 m.pendingSub=null;
 if(m.queuedSub){const q=m.queuedSub;m.queuedSub=null;attachRow(m,q.sub,q.text,q.delay);return}
 if(!ok){toast('Altyazı etkinleştirilemedi');return}
 if(item){
   if(m.activeSub!==item){m.gc=-item.delay;control('delay',item.delay)}
   if(!m.subTracks)m.subTracks=new Map();
   m.subTracks.set(index,item);
 }
 m.activeSub=item;m.activeIndex=index;m.manualTiming=false;resetSync(m);
};
function resetSync(m,ask=false){
 m.levels=[];m.ranges=null;
 const item=m.activeSub;
 if(ask&&Z.set.matchAudio&&!item){toast('İndirilen bir altyazı seç');Z.set.matchAudio=false;save();return}
 if(!Z.set.matchAudio||!item||m.manualTiming||Languages.synced(item.sub)){
   control('meter',0);return;
 }
 m.ranges=SpeechSync.intervals(item.text);
 if(m.ranges.length>=12)control('meter',ask?2:1);
 else control('meter',0);
}
S.meterFailed=()=>{
 Z.set.matchAudio=false;save();
 if(M)M.ranges=null;
 toast('Ses eşleştirme kullanılamıyor. İzni ve cihaz desteğini kontrol et.');
};
S.level=(id,level)=>{
 const m=M;
 if(!m||serial!==id||!m.on||m.seeking||!m.ranges||m.manualTiming||!m.clockAt)return;
 const elapsed=performance.now()-m.clockAt;
 if(elapsed>900)return;
 const t=Math.round((m.clockPos+elapsed*m.rate/1000)*10);
 const last=m.levels[m.levels.length-1];
 if(last&&(t-last[0]>10||t<last[0]-4))m.levels=[];
 else if(last&&t<=last[0])return;
 m.levels.push([t,level]);
 if(m.levels.length<500)return;
 const delay=SpeechSync.estimate(m.levels,m.ranges);
 m.levels.splice(0,250);
 if(delay==null)return;
 if(Math.abs(delay+m.gc)>=.4){
   m.gc=-delay;m.activeSub.delay=delay;
   control('delay',delay);ciz();
 }
 m.ranges=null;control('meter',0);
};
function subMenu(m){
 const imdb=m.x.imdb;
 const slug=(m.x.dz||m.x.n||'film').toLowerCase().replace(/[^a-z0-9]+/g,'-');
 const sites=[['TürkçeAltyazı',/^tt\d+$/.test(imdb)?'https://turkcealtyazi.org/mov/'+imdb.slice(2)+'/'+slug+'.html':'https://turkcealtyazi.org/'],
   ['SubDL','https://subdl.com/']];
 sheet(`<h2>Türkçe altyazı</h2><button class="ro" id="importSub">${I('art')}<div>Dosya seç<small>SRT · ASS · VTT · ZIP</small></div></button>
   ${sites.map(([name],i)=>`<button class="ro" data-site="${i}"><div>${name}</div>↗</button>`).join('')}
   <h2>OpenSubtitles</h2><div id="subRows">${DN}</div>`);
 const box=$('#subRows');
 $('#importSub').onclick=()=>{m.manualSub=true;m.subRequest++;m.queuedSub=m.pendingSub=null;kapa();control('file')};
 $$('[data-site]').forEach(b=>b.onclick=()=>A?.ac(sites[+b.dataset.site][1]));
 m.pending.then(()=>{
   if(M!==m||!box.isConnected)return;
   const rows=rankedSubs(m);
   box.innerHTML=rows.map((s,i)=>`<button class="ro" data-os="${i}"><div>${s.url===m.activeSub?.sub.url?"✓ ":""}${E(s.subtitleFileName||s.movieReleaseName||'Türkçe')}<small>${E([s.releaseFormat,s.fpsMilli?s.fpsMilli/1000+' fps':''].filter(Boolean).join(' · '))}</small></div></button>`).join('')||'<p class="no">Sonuç yok</p>';
   $$('[data-os]',box).forEach(b=>b.onclick=()=>{m.manualSub=true;kapa();applySubs(m,rows[+b.dataset.os])});
 });
}
function oynat(x,bas,url){
 if(x.directResume&&!url)return reopen(x,x.B?[x.S,x.B]:null);
 if(x.rd&&!url)return rdPlay(x,{link:x.rd},bas);
 if(!url)return;
 if(M)durdur();
 const h=Z.hist[x.k]||Object.values(Z.hist).find(r=>Playback.sameEpisode(r.x,x));kapa();baslat(x,!bas&&h&&Playback.resumable(h)?h.c:0);
 M.url=url;M.gc=0;M.rate=1;M.mode='normal';A?.start(url,Math.round(M.git*1000),++serial);control("volume",Math.round(ses*100));watchStart(M);
}
function watchStart(m){
 clearTimeout(m.startTimer);
 m.startTimer=setTimeout(()=>{
   if(m!==M||m.seeking||!m.ac)return;
   control('stop');S.end(serial,true);
 },18000);
}
S.tick=(id,p)=>{
 if(!M||serial!==id)return;
 if(M.ac){
   if(!Playback.started(p))return;
   clearTimeout(M.startTimer);
   prepareLanguages(M);
   if(M.match)control('match',serial);
 }
 if(M.seeking){
   if(p.c<M.c-1.5||p.c>M.c+2.5)return;
   clearTimeout(M.seekTimer);
   if(M.restarted){
     control('rate',M.rate);control('delay',-M.gc);
     if(M.activeSub){M.pendingSub=M.activeSub;M.subTracks?.clear();A?.subtitle(M.activeSub.text,serial)}
     else if(!M.manualSub)M.subStarted=false;
     if(!M.on&&p.on)control('toggle');
     M.restarted=false;
   }
 }
 if(M.git&&p.c<M.git-2&&!M.seeking)p={...p,c:M.git};else M.git=0;
 if(!M.seeking&&p.c>M.c)M.w+=Math.min(3,p.c-M.c);
 Object.assign(M,{...Playback.progress(M,p),seeking:false,on:p.on,co:p.height||'',ac:false,pr:p});
 M.clockAt=performance.now();M.clockPos=p.c;
 pickAudio(M);
 if(!M.pendingSub&&p.subtitleenabled&&M.subTracks)M.activeSub=M.subTracks.get(p.currentsubtitle?.index);
 if(!M.subStarted&&!M.manualSub){M.subStarted=true;applySubs(M)}
 $('#kap').classList.add('yok');ciz();
 if(M.w>=10)kayit();
};
S.save=()=>kayit();
S.resize=()=>{if(M){requestAnimationFrame(yer);setTimeout(()=>M&&yer(),250)}};
function reopen(x,target){
 const {rd,directResume,B,S,next,release,video,baseKey,...base}=x;
 base.k=baseKey||'imdb:'+x.imdb;
 base.n=x.dz||x.n;
 R([base]);torrentAc(base,target);
}
S.end=(id,error,reason)=>{
 if(!M||serial!==id)return;
 if(M.seeking)return retrySeek(M);
 if(!reason&&M.ac&&!M.software&&A?.retryVideo){
   M.software=true;
   A.retryVideo(M.url,Math.round(M.git*1000),++serial);
   watchStart(M);
   return;
 }
 const x=M.x,done=M.finished=!error&&Playback.nearEnd(M.c,M.d);
 const problem=M.ac?'Video başlatılamadı':'Oynatma kesildi';
 kapa();kapat();
 if(done&&!x.next)return;
 sheet((done?'':'<h2>'+E(reason||problem)+'</h2>')+
   '<button class="B" id="resumeAction">'+(done?'Sonraki bölüm · S'+x.next.join(' B'):'Tekrar dene')+'</button><button class="ro" data-close>Kapat</button>');
 $('#resumeAction').onclick=()=>{kapa();if(done)reopen(x,x.next);else oynat(x,false)};
};
function baslat(x,c){M={x,c:0,d:0,on:true,ac:true,git:c,mini:0,w:0};goster();$('#kap').classList.remove('yok');$('#kap b').textContent='';const g=x.b||x.l||x.p;$('#kap img')?.remove();if(g){const i=new Image;i.onload=()=>i.classList.add('on');i.src=g;$('#kap').prepend(i)}bilgiC()}
function goster(){M.mini=0;if(TV&&!tamE)tam(true);$('#mini').classList.remove('on');document.body.classList.add('film-acik');PL.className='on '+(tamE?'yan':'dik');yer();ui(1);ciz()}
function bilgiC(){const x=M.x;$('.pt b').textContent=x.B&&x.dz?x.dz:x.h||x.n;$('.pt small').textContent=x.B?`S${x.S} B${x.B}  ${x.h||''}`:x.y||'';$('#mini b').textContent=ad(x);
 $('#alt').innerHTML=`<h2>${E(x.B&&x.dz?x.dz:x.h||x.n)}</h2><div class="mt">${pu(x)?`<b>${pu(x)}</b>`:''}${x.B?`<span>S${x.S} B${x.B}</span>`:''}${x.y?`<span>${x.y}</span>`:''}${x.gn?`<span>${E(x.gn)}</span>`:''}<span id="co"></span></div><div class="pm"><button data-m="alt">${I('alt')}Altyazı</button><button data-m="ses">${I('ses')}Ses</button><button data-m="bul">${I('ara')}Altyazı bul</button><button data-m="dah">${I('ayr')}Görüntü</button></div><div class="quick"><button data-m="speed" id="speed">1×</button><button data-m="pip">Küçük pencere</button>${x.next?'<button data-m="next">Sonraki bölüm</button>':''}</div><div class="dl"><button data-dl="-" aria-label="Daha geç">${I('eks')}</button><div><b id="gc">0,0 sn</b><small>Geç − / + Erken</small></div><button data-dl="+" aria-label="Daha erken">${I('art')}</button></div>${x.o?`<p class="tx k">${E(x.o)}</p>`:''}`;const p=$('#alt .tx');if(p)p.onclick=()=>p.classList.toggle('k')}
function tam(b){if(b&&!M)return;tamE=b;A?.tam(b);PL.classList.toggle('yan',b);PL.classList.toggle('dik',!b);$('#bu').innerHTML=I(b?'kuc':'buy');if(!b)A?.isik(-1);kapa();setTimeout(yer,60);ui(1)}
function kucult(){if(tamE)tam(false);if(!M)return;M.mini=1;PL.classList.remove('on');document.body.classList.remove('film-acik');$('#mini').classList.add('on');devam();requestAnimationFrame(yer);ciz()}
function kapat(){if(!M)return;clearTimeout(M.startTimer);clearTimeout(M.seekTimer);kayit(1);M.controller?.abort();M=null;clearInterval(pol);if(tamE)tam(false);PL.classList.remove('on','lock','lu');document.body.classList.remove('film-acik');$('#mini').classList.remove('on');A?.isik(-1);devam()}
const durdur=()=>{control('stop');kapat()};
function kayit(son){if(!M||M.x.temporary||!M.d||M.c<5)return;const k=M.x.k,h=Z.hist[k]||{w:0};for(const [id,prior] of Object.entries(Z.hist))if(id!==k&&Playback.sameEpisode(prior.x,M.x))delete Z.hist[id];Z.hist[k]={finished:!!M.finished,x:M.x,c:M.c,d:M.d,a:Date.now(),w:(h.w||0)+M.w};M.w=0;const l=Object.entries(Z.hist).sort((a,b)=>b[1].a-a[1].a);if(l.length>80)Z.hist=Object.fromEntries(l.slice(0,80));save()}
function ciz(){if(!M)return;PL.classList.toggle('acl',!!M.ac);const t=M.sur??M.c;$('.tl').style.setProperty('--t',M.d?clamp(t/M.d,0,1):0);$('.pb>span').textContent=`${hm(t)} / ${hm(M.d)}`;const o=I(M.on?'dur':'oyn');if(M.sm!==o){M.sm=o;$('#pb').innerHTML=o;$('#mini button').innerHTML=o}$('#mini small').textContent=M.ac?'Açılıyor':`${hm(M.c)} / ${hm(M.d)}`;$('#mini>s').style.width=(M.d?M.c/M.d*100:0)+'%';const g=$('#gc');if(g)g.textContent=gcY();$$('.gcs').forEach(e=>e.textContent=gcY());const c=$('#co');if(c)c.textContent=M.co?(/^\d+$/.test(M.co)?M.co+'p':M.co):''}
const gcY=()=>(M.gc>.04?'+':M.gc<-.04?'−':'')+tr1(Math.abs(M.gc||0))+' sn';
let jump=get('jump',10);
function renderJump(){
 for(const [i,dir] of [['p1','geri'],['p2','ileri']]){
   const b=$('#'+i);
   b.setAttribute('aria-label',jump+' saniye '+dir);
   const label=$('text',b);
   label.textContent=jump;label.setAttribute('font-size',jump>=100?5:7);
   $('.sk.'+(i==='p1'?'l':'r2')).textContent=jump+' sn '+dir;
 }
}
function editJump(){
 sheet(`<h2>Sarma süresi</h2><form id="jumpForm"><label>Saniye<input required type="number" inputmode="numeric" min="1" max="999" step="1" value="${jump}"></label><button class="B">Kaydet</button></form>`);
 const input=$('#jumpForm input');
 input.focus();input.select();yaz(input);
 $('#jumpForm').onsubmit=e=>{
   e.preventDefault();if(!input.checkValidity())return;
   jump=input.valueAsNumber;put('jump',jump);renderJump();kapa();ui(1);
 };
}
function jumpClick(e,dir){
 const r=e.currentTarget.getBoundingClientRect();
 if(e.detail&&Math.abs(e.clientX-r.left-r.width/2)<13&&Math.abs(e.clientY-r.top-r.height/2)<12)return editJump();
 sar(M.c+dir*jump);ui(1);
}
function retrySeek(m){
 if(M!==m||!m.seeking)return;
 clearTimeout(m.seekTimer);
 if(m.restarted){m.seeking=false;control('stop');S.end(serial,true);return}
 m.restarted=true;m.audioSet=false;m.pr=null;m.pendingSub=null;m.queuedSub=null;
 A?.start(m.url,Math.round(m.c*1000),++serial);
 m.seekTimer=setTimeout(()=>retrySeek(m),18000);
}
S.noSeek=id=>{
 if(M&&id===serial){
  clearTimeout(M.seekTimer);M.seeking=false;M.c=M.beforeSeek;
  ciz();toast('Bu kaynak sarmayı desteklemiyor');
 }
};
function sar(t){
 if(!M||!M.d)return;
 const m=M;
 if(!m.seeking)m.beforeSeek=m.c;
 m.git=0;m.seeking=true;m.restarted=false;m.c=clamp(t,0,m.d-1);
 clearTimeout(m.seekTimer);
 m.seekTimer=setTimeout(()=>retrySeek(m),12000);
 ciz();control('seek',m.c);
}
const dur=()=>{M.on=!M.on;ciz();control('toggle')},gecik=y=>{M.manualTiming=true;resetSync(M);M.gc=Math.round(((M.gc||0)+(y==='+'?.1:-.1))*10)/10;$$('#gc,.gcs').forEach(e=>e.textContent=gcY());control('delay',-M.gc)};
let ses=(A?.volume?.()??100)/100,isik=.6;
$('#pm').innerHTML=I('asa');$('#pk').innerHTML=I('kil');$('#px').innerHTML=I('car');$('#p1').innerHTML=I('g10');$('#p2').innerHTML=I('i10');$('#bu').innerHTML=I('buy');$('#lk').innerHTML=I('kil')+'Kilidi aç';$$('.yt')[0].innerHTML=I('alt')+'Altyazı';$$('.yt')[1].innerHTML=I('ses')+'Ses';$$('#mini button')[1].innerHTML=I('car');
function ui(a){PL.classList.toggle('ui',!!a);clearTimeout(uit);if(a)uit=setTimeout(()=>{if(M?.on&&!M.ac&&M.sur==null&&!sac)ui(0)},3600)}
$('#pb').onclick=()=>{dur();ui(1)};renderJump();$('#p1').onclick=e=>jumpClick(e,-1);$('#p2').onclick=e=>jumpClick(e,1);$('#pm').onclick=()=>tamE?tam(false):kucult();$('#px').onclick=durdur;$('#bu').onclick=()=>tam(!tamE);$('#pk').onclick=()=>{ui(0);PL.classList.add('lock')};$('#lk').onclick=()=>{PL.classList.remove('lock','lu');ui(1)};
$('#mini .h').onclick=$('#mini>div:nth-child(2)').onclick=goster;$$('#mini button')[0].onclick=dur;$$('#mini button')[1].onclick=durdur;
let bt;const bal=t=>{const b=$('#bal');b.textContent=t;b.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>b.classList.remove('on'),800)};
/* dokunma: tek = tuşlar, çift = 10 sn sar, dikey = parlaklık/ses, yatay = zaman */
const GE=$('#ge');let g=null,st=0,sx=0,skt,sg=0;GE.onpointerdown=e=>{GE.setPointerCapture(e.pointerId);const r=GE.getBoundingClientRect();g={x:e.clientX,y:e.clientY,w:r.width,h:r.height,r,m:0,t0:M?.c,p:isik,s:ses}};
GE.onpointermove=e=>{if(!g||!M||PL.classList.contains('lock'))return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.m){if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){if(!tamE){g.m='k';return}g.m=g.x-g.r.left<g.w/2?'b':'s'}else if(Math.abs(dx)>20&&M.d){g.m='z';M.sur=M.c}else return}if(g.m==='k')return;
 if(g.m==='z'){M.sur=clamp(g.t0+dx/g.w*180,0,M.d);bal(hm(M.sur));return ciz()}const f=clamp((g.m==='b'?g.p:g.s)-dy/(g.h*.75),g.m==='b'?.02:0,1),l=$('#lv');if(g.m==='b'){isik=f;A?.isik(f)}else{ses=f;if(Date.now()-sg>90){sg=Date.now();control('volume',Math.round(f*100))}}l.style.cssText=(g.m==='b'?'left':'right')+':calc(30px + var(--sl))';l.classList.add('on');$('i',l).style.transform=`scaleY(${f})`;bal((g.m==='b'?'Parlaklık ':'Ses ')+'%'+Math.round(f*100));clearTimeout(g.t);g.t=setTimeout(()=>l.classList.remove('on'),900)};
GE.onpointerup=GE.onpointercancel=e=>{const q=g;g=null;if(!q||!M)return;if(q.m==='z'){const t=M.sur;M.sur=null;return sar(t)}if(q.m==='k'){if(e.clientY-q.y>60)kucult();else if(e.clientY-q.y<-50)tam(true);return}if(q.m==='s')control('volume',Math.round(ses*100));if(q.m||e.type==='pointercancel')return;if(PL.classList.contains('lock')){PL.classList.add('lu');clearTimeout(skt);skt=setTimeout(()=>PL.classList.remove('lu'),2600);return}
 const n=performance.now(),x=(q.x-q.r.left)/q.w,b=x<.38?-1:x>.62?1:0;if(b&&n-st<320&&sx===b){clearTimeout(skt);st=n;ui(0);sar(M.c+b*jump);const s=$(b<0?'.sk.l':'.sk.r2');s.classList.remove('on');s.offsetWidth;s.classList.add('on');return}st=n;sx=b;clearTimeout(skt);const a=!PL.classList.contains('ui');skt=setTimeout(()=>ui(a),b?230:0)};
const TL=$('.tl'),ts=e=>{const r=TL.getBoundingClientRect();return clamp((e.clientX-r.left)/(r.width-8),0,1)*M.d};TL.onpointerdown=e=>{if(!M?.d)return;TL.setPointerCapture(e.pointerId);TL.classList.add('g');clearTimeout(uit);M.sur=ts(e);bal(hm(M.sur));ciz()};TL.onpointermove=e=>{if(M?.sur!=null&&TL.classList.contains('g')){M.sur=ts(e);bal(hm(M.sur));ciz()}};TL.onpointerup=TL.onpointercancel=()=>{if(M?.sur==null)return;TL.classList.remove('g');const t=M.sur;M.sur=null;sar(t);ui(1)};
const dilA=s=>{
 const l=Languages.language(s);
 let name=s.name||'Parça '+s.index;
 if(l)try{name=new Intl.DisplayNames(['tr'],{type:'language'}).of(l)}catch{}
 return [name,s.name&&name!==s.name?s.name:''];
};
function menu(k){if(!M||M.ac)return;
 if(k==='more'){sheet('<h2>Oynatıcı</h2><button class="ro" data-m="speed">Oynatma hızı</button><button class="ro" data-m="dah">Görüntü</button>'+(M.x.next?'<button class="ro" data-m="next">Sonraki bölüm</button>':''));return}

 if(k==='sync'){
   Z.set.matchAudio=!Z.set.matchAudio;save();kapa();M.manualTiming=false;resetSync(M,true);return;
 }
 if(k==='pip')return control('pip');
 if(k==='next'){const x=M.x;durdur();return reopen(x,x.next)}
 if(k==='speed'){
   sheet('<h2>Oynatma hızı</h2>'+[.5,.75,1,1.25,1.5,1.75,2].map(v=>`<button class="ro ${v===M.rate?'on':''}" data-rate="${v}">${String(v).replace('.',',')}×</button>`).join(''));
   for(const b of $$('#sh [data-rate]'))b.onclick=()=>{kapa();if(M){M.rate=Number(b.dataset.rate);control('rate',M.rate);$('#speed').textContent=b.textContent}};
   return;
 }
 const p=M.pr||{};if(k==='alt'){const c=p.subtitleenabled?p.currentsubtitle?.index:-1;sheet(`<h2>Altyazı</h2><button class="ro" data-m="sync"><div>Sesle otomatik eşleştir <small>${Z.set.matchAudio?'Açık':'Kapalı'} · İndirilen altyazılar</small></div></button><div class="dl"><button data-dl="-">${I('eks')}</button><div><b class="gcs">${gcY()}</b><small>Geç − / + Erken</small></div><button data-dl="+">${I('art')}</button></div><button class="ro ${c===-1?'on':''}" data-su="-1"><div>Kapalı</div>${c===-1?I('tik'):''}</button>${(p.subtitles||[]).map(s=>{const[a,b]=dilA(s);return`<button class="ro ${c===s.index?'on':''}" data-su="${s.index}"><div>${E(M.subTracks?.get(s.index)?.sub.subtitleFileName||a)}${b?`<small>${E(b)}</small>`:''}</div>${c===s.index?I('tik'):''}</button>`}).join('')}<button class="ro" data-m="bul">${I('ara')}<div>Türkçe altyazı bul</div></button>`)}
 else if(k==='ses')sheet(`<h2>Ses</h2>${(p.audiostreams||[]).map(s=>{const[a,b]=dilA(s),c=p.currentaudiostream?.index===s.index;return`<button class="ro ${c?'on':''}" data-au="${s.index}"><div>${E(a)}<small>${E([b,s.codec?.toUpperCase(),s.channels?(s.channels>5?'5.1':s.channels+' kanal'):''].filter(Boolean).join('  '))}</small></div>${c?I('tik'):''}</button>`}).join('')||'<p class="no">Başka ses yok</p>'}`);
 else if(k==='bul'){subMenu(M)}else if(k==='dah'){
   const modes=[['normal','Normal'],['zoom','Yakınlaştır'],['stretch16x9','16:9'],['original','Orijinal']];
   sheet('<h2>Görüntü</h2>'+modes.map(([id,label])=>`<button class="ro" data-mode="${id}"><div>${label}</div></button>`).join(''));
   const buttons=$$('#sh [data-mode]');
   for(const b of buttons)b.onclick=()=>{kapa();if(M){M.mode=b.dataset.mode;control(M.mode)}};
   buttons.find(b=>b.dataset.mode===M.mode)?.classList.add('on');
 }}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('#dg'))return;const d=b.dataset,x=k=>reg.get(k);if('ge'in d)return geri();if(b.id==='tara')return aramaAc();if(d.v)return gitS(d.v);if(d.d)return kapa(),dokun(x(d.d));if(d.l)return liste(x(d.l));if(d.oy)return oynat(x(d.oy));if('close'in d)return kapa();if('rd'in d)return rdAccount();if(d.torrent)return torrentAc(x(d.torrent));if(d.y)return A?.ac('https://www.youtube.com/watch?v='+d.y);
 if(d.dl)return M&&gecik(d.dl);if(d.m)return menu(d.m);if((d.su||d.au)&&M){if(d.su){M.manualSub=true;M.subRequest++;M.queuedSub=M.pendingSub=null;M.activeSub=M.subTracks?.get(+d.su);M.activeIndex=+d.su;M.manualTiming=false;resetSync(M);M.gc=-(M.activeSub?.delay||0);control('delay',-M.gc)}else M.manualAudio=true;control(d.su?'sub':'audio',Number(d.su||d.au));return kapa()}
 if(d.z)return ayar(d.z)});
function ayar(z){if(z==='licenses')return sheet('<h2>Lisanslar</h2><p class="tx">Sine · GPL 2.0+<br>libVLC 3.6.5 · VideoLAN · LGPL 2.1<br>TMDB · Cinemeta</p><button class="ro" id="licenseLink">VideoLAN kaynak kodu</button>'),$('#licenseLink').onclick=()=>A?.ac('https://code.videolan.org/videolan/libvlcjni');
 if(z==='sil')return sheet(`<h2>Geçmiş silinsin mi?</h2><p class="no">Kaldığın yerler silinir, listen kalır.</p><div style="padding:8px 20px;display:grid;gap:10px"><button class="B" data-z="sil2">Sil</button></div>`);if(z==='sil2'){Z.hist={};Z.transfers={};save();kapa();hs=[];ana();if(cur==='pro')pro();return void 0}
 if(z==='tmdb'){sheet(`<h2>TMDB’yi bağla</h2><form><div class="se"><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="TMDB API anahtarı" aria-label="TMDB API anahtarı"></div><div style="padding:16px 20px 0;display:grid;gap:10px"><button type="button" class="B d" id="yp">Panodan yapıştır</button><button class="B">Bağla</button><button type="button" class="B d" id="ts">themoviedb.org’u aç</button></div></form>`);const f=$('#sh form'),i=$('input',f);$('#yp').onclick=()=>{i.value=(A?.pano()||'').trim()};$('#ts').onclick=()=>A?.ac('https://www.themoviedb.org/settings/api');f.onsubmit=async v=>{v.preventDefault();const k=i.value.trim();const warn=text=>{let el=$('p',f);if(!el){el=document.createElement('p');el.className='no';el.setAttribute('role','alert');f.prepend(el)}el.textContent=text};
if(k.length<30)return warn('TMDB anahtarı eksik.');try{await T('/configuration',{language:'',x:Date.now()},k);key=k;put('key',k);mem.clear();kapa();hs=[];ana();if(cur==='pro')pro();if(cur==='kes')kes();void 0}catch(x){warn([401,403].includes(x.s)?'TMDB anahtarı geçersiz.':'TMDB’ye ulaşılamadı. Bağlantını kontrol et.')}}}}

Z.list=Z.list.filter(x=>x.imdb||x.k.startsWith('tmdb:')||x.rd);
for(const [key,h] of Object.entries(Z.hist))if(!h.x.rd&&!h.x.directResume)delete Z.hist[key];
$('#ilk').remove();
if(TV){
 document.body.classList.add('tv');
 $('#bu').insertAdjacentHTML('beforebegin','<button data-m="more" aria-label="Oynatıcı ayarları">'+I('ayr')+'</button>');
 const focus=b=>{if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',inline:'center'})}};
 $('#tara').focus();
 document.addEventListener('keydown',e=>{
   const key=e.key;
   const cur=document.activeElement;
   if(cur.matches('input,textarea,select')&&!['Escape','BrowserBack'].includes(key))return;
   if(['Escape','BrowserBack'].includes(key)){if(S.geri())e.preventDefault();return}
   if(M&&!sac&&!M.mini){
     const hidden=!PL.classList.contains('ui');
     ui(1);
     if(key==='MediaPlayPause'||key===' '||key==='Enter'&&(hidden||!PL.contains(cur))){
       e.preventDefault();if(!M.ac)dur();focus($('#pb'));return;
     }
     if(['MediaRewind','MediaFastForward'].includes(key)||hidden&&['ArrowLeft','ArrowRight'].includes(key)){
       e.preventDefault();sar(M.c+(['MediaRewind','ArrowLeft'].includes(key)?-1:1)*jump);return;
     }
   }
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key))return;
   e.preventDefault();
   const root=sac?$('#sh>div'):M&&!M.mini?PL:$$('#ds>.on').pop()||$('#kok');
   const choices=$$('summary,button:not(:disabled),input,select,textarea,[tabindex="0"]',root).filter(b=>{
     const r=b.getBoundingClientRect();
     return r.width>0&&r.height>0&&!b.closest('[hidden]')&&getComputedStyle(b).visibility!=='hidden'&&
       (!b.closest('.v')||b.closest('.v.on'))&&(!b.closest('#mini')||b.closest('#mini.on'))&&(!b.closest('#ds')||b.closest('.o.on'));
   });
   if(!choices.includes(cur)){focus(choices[0]);return}
   const pos=b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
   const [x,y]=pos(cur),horizontal=key==='ArrowRight'||key==='ArrowLeft';
   const sign=key==='ArrowUp'||key==='ArrowLeft'?-1:1;
   let best=null,min=Infinity;
   for(const b of choices){
     const [u,v]=pos(b),dist=sign*(horizontal?u-x:v-y),cross=Math.abs(horizontal?v-y:u-x);
     if(dist<4)continue;
     const score=dist+cross*3;
     if(score<min){best=b;min=score}
   }
   focus(best);
 });
}

ana();
}
