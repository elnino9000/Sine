'use strict';
const Languages=(()=>{
 const aliases={eng:'en',tur:'tr',fra:'fr',fre:'fr',ger:'de',deu:'de',spa:'es',ita:'it',por:'pt',rus:'ru',jpn:'ja',kor:'ko',chi:'zh',zho:'zh',ara:'ar',hin:'hi',dut:'nl',nld:'nl',swe:'sv',nor:'no',dan:'da',gre:'el',ell:'el',pol:'pl',per:'fa',fas:'fa',heb:'he',tha:'th',fin:'fi',cze:'cs',ces:'cs',ukr:'uk'};
 const code=s=>{const a=String(s||'').toLowerCase().split(/[-_]/)[0];return aliases[a]||a};
 const names=new Map();
 for(const locale of ['en','tr']){
   try{
     const dn=new Intl.DisplayNames([locale],{type:'language'});
     for(const l of Object.values(aliases))names.set(dn.of(l).toLowerCase(),l);
   }catch{}
 }
 names.set('turkish','tr');names.set('türkçe','tr');names.set('english','en');
 function language(t){
   const l=code(t.language);
   if(/^[a-z]{2}$/.test(l))return l;
   const name=(t.name||'').toLowerCase();
   for(const [label,key] of names)if(name.includes(label))return key;
   return '';
 }
 function audio(tracks,original){
   const normal=tracks.filter(t=>!/commentary|yorum|audio description|betimleme/i.test(t.name));
   const marked=normal.find(t=>/\b(original|orijinal)\b/i.test(t.name));
   return marked||normal.find(t=>original&&language(t)===code(original));
 }
 async function fetchSafe(url,signal,limit=6500){
   const c=new AbortController(),abort=()=>c.abort(),timer=setTimeout(abort,limit);
   if(signal.aborted)abort();
   signal.addEventListener('abort',abort);
   try{
     const r=await fetch(url,{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
     if(!r.ok||Number(r.headers.get('content-length'))>4194304)throw Error();
     const text=await r.text();
     if(text.length>4194304)throw Error();
     return text;
   }finally{clearTimeout(timer);signal.removeEventListener('abort',abort)}
 }
 async function original(id,signal){
   if(!/^tt\d+$/.test(id))return '';
   const query='SELECT DISTINCT ?lang WHERE { ?film wdt:P345 "'+id+'"; wdt:P364/wdt:P218 ?lang. } LIMIT 5';
   const data=JSON.parse(await fetchSafe('https://query.wikidata.org/sparql?query='+encodeURIComponent(query)+'&format=json',signal));
   const results=data.results.bindings;
   return results.length===1?code(results[0].lang.value):'';
 }
 function mediaPath(x){
   if(!/^tt\d+$/.test(x.imdb))return '';
   if(x.t!=='tv')return 'movie/'+x.imdb;
   return x.S>0&&x.B>0?'series/'+x.imdb+':'+x.S+':'+x.B:'';
 }
 async function list(x,signal){
   const path=mediaPath(x);
   if(!path)return [];
   const response=JSON.parse(await fetchSafe('https://opensubtitles-v3.strem.io/subtitles/'+path+'.json',signal));
   return (response.subtitles||[]).filter(s=>code(s.lang)==='tr'&&
     /^https:\/\/subs\d*\.strem\.io\//.test(s.url)&&
     (x.t!=='tv'||Number(s.season)===x.S&&Number(s.episode)===x.B));
 }
 const clean=s=>String(s||'').toLowerCase().replace(/\.(mkv|mp4|avi|srt|ass|vtt)$/,'').replace(/[^a-z0-9]+/g,' ').trim();
 function format(s){
   return /blu.?ray|b[dr]rip/i.test(s)?'bd':/web.?dl|web.?rip|\bweb\b/i.test(s)?'web':/dvd/i.test(s)?'dvd':/hdtv/i.test(s)?'tv':'';
 }
 const synced=s=>s.synced===true||s.moviehash_match===true||['h','moviehash'].includes(s.m);
 function sync(text,sub,fps){
   const source=sub.fpsMilli/1000;
   // Correct PAL speed-up only for known film frame rates.
   const film=n=>Math.abs(n-24)<.05;
   if(synced(sub)||!(source===25&&film(fps)||fps===25&&film(source)))return text;
   const stamp=(_,h,m,s,sep,ms)=>{
     const t=Math.round((((+h*60 + +m)*60 + +s)*1000 + +ms)*source/fps);
     const two=n=>String(Math.floor(n)).padStart(2,'0');
     return two(t/3600000)+':'+two(t/60000%60)+':'+two(t/1000%60)+sep+String(t%1000).padStart(3,'0');
   };
   return text.replace(/^\d{1,2}:\d\d:\d\d[,.]\d{3}[ \t]*-->[ \t]*\d{1,2}:\d\d:\d\d[,.]\d{3}/gm,line=>
     line.replace(/(\d{1,2}):(\d\d):(\d\d)([,.])(\d{3})/g,stamp));
 }
 function ranked(candidates,release,fps){
   const ref=clean(release),tokens=new Set(ref.split(' ').filter(t=>t.length>2));
   const source=format(ref);
   return candidates.map(s=>{
     const file=clean(s.subtitleFileName),other=clean(s.movieReleaseName);
     const text=file+' '+other+' '+clean(s.releaseFormat);
     let score=(ref&&(ref===file||ref===other))?100:0;
     for(const t of new Set(text.split(' ')))if(tokens.has(t))score+=3;
     if(source&&format(text))score+=source===format(text)?18:-20;
     if(fps&&s.fpsMilli)score+=Math.abs(s.fpsMilli/1000-fps)<.08?25:-40;
     if(s.releaseGroup&&ref.endsWith(clean(s.releaseGroup)))score+=20;
     if(s.hearingImpaired===true)score-=2;
     return {...s,score:score+(synced(s)?1000:0)};
   }).sort((a,b)=>b.score-a.score);
 }
 async function download(row,signal){
   const text=await fetchSafe(row.url,signal,4800);
   if(!/\d{1,2}:\d{2}:\d{2}[,.]\d{3}\s*-->/.test(text)||/<html/i.test(text))throw Error();
   return text.replace(/^\uFEFF/,'');
 }
 return {language,audio,original,mediaPath,list,ranked,sync,download};
})();
if(typeof module!=='undefined')module.exports=Languages;
