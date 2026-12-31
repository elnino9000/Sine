'use strict';
// Stremio HTTP stream resource. Only torrent records are accepted.
const Tarama = (() => {
  function adres(s) {
    if(s==='YTS')return 'https://movies-api.accel.li/api/v2/';
    if(s==='EZTV')return 'https://eztvx.to/api/';
    const u = new URL(s.trim());
    if (u.protocol !== 'https:' || u.username || u.password || u.search || u.hash ||
        !u.pathname.endsWith('/manifest.json')) throw Error('Geçersiz adres');
    return u.href.slice(0, -'manifest.json'.length);
  }

  function metadata(s,title){
    const raw=[s.name,s.title,s.description,s.behaviorHints?.filename].filter(v=>typeof v==='string').join(' ')||title;
    const q=/(?:^|[^0-9])(2160|1080|720|576|480|360)[pi]?(?![0-9])/i.exec(raw);
    const quality=/\b(4k|uhd)\b/i.test(raw)?2160:Number(q?.[1]||0);
    const size=/💾\s*(\d+(?:[.,]\d+)?)\s*([KMGT])i?B\b/i.exec(raw)||/(\d+(?:[.,]\d+)?)\s*([KMGT])i?B\b/i.exec(raw);
    const bytes=Number(s.behaviorHints?.videoSize)>0?Number(s.behaviorHints.videoSize):
      size?Number(size[1].replace(',','.'))*1024**(' KMGT'.indexOf(size[2].toUpperCase())):0;
    const peers=/(?:👤|seeders?\s*[:=]?)\s*([\d,]+)/iu.exec(raw);
    const seeds=Number(peers?.[1].replace(/,/g,'')||s.seeders||0)||0;
    const tags=[
      /\b(?:hd)?cam(?:rip)?\b/i.test(raw)?'CAM':/\b(?:hdts|telesync)\b/i.test(raw)?'TS':
      /blu[ .-]?ray|bdrip/i.test(raw)?'BluRay':/\bweb/i.test(raw)?'WEB':'',
      /\b(?:dv|dolby[ .-]?vision)\b/i.test(raw)?'DV':'',
      /hdr10\+/i.test(raw)?'HDR10+':/hdr/i.test(raw)?'HDR':'',
      /(?:hevc|[hx][ .-]?265)/i.test(raw)?'HEVC':/(?:avc|[hx][ .-]?264)/i.test(raw)?'AVC':'',
      /atmos/i.test(raw)?'Atmos':'',
      /🇹🇷|\b(?:turkish|türkçe|tur)\b/i.test(raw)?'TR':''
    ].filter(Boolean);
    const hints=s.behaviorHints;
    const video=/^[0-9a-f]{16}$/i.test(hints?.videoHash)&&Number.isSafeInteger(hints.videoSize)&&hints.videoSize>0?
      {hash:hints.videoHash,size:hints.videoSize}:null;
    return {quality,bytes,seeds,tags,...(video?{video}:{})};
  }
  function combine(a,b){
    return {...a,bytes:a.bytes||b.bytes,quality:a.quality||b.quality,
      video:a.video||b.video,filename:a.filename||b.filename,seeds:Math.max(a.seeds,b.seeds),
      tags:a.tags.length>=b.tags.length?a.tags:b.tags,hosts:new Set([...a.hosts,...b.hosts])};
  }
  function episodes(videos){
    const groups=new Map();
    for(const v of videos){
      const s=Number(v.season),e=Number(v.episode);
      if(!Number.isInteger(s)||!Number.isInteger(e)||s<1||e<1)continue;
      if(!groups.has(s))groups.set(s,new Set());
      groups.get(s).add(e);
    }
    return [...groups].sort(([a],[b])=>a-b).map(([s,set])=>[s,[...set].sort((a,b)=>a-b)]);
  }
  function birlestir(map, streams, base) {
    const {host,origin,pathname}=new URL(base);
    const ids=new Set();
    let setup=false;
    for (const s of streams.slice(0, 500)) {
      if(!s)continue;
      const title = [s.name, s.title, s.description].filter(t=>typeof t==='string')
        .join(' ').replace(/\s+/g,' ').trim().slice(0,300) || (typeof s.infoHash==='string'?s.infoHash:'Video');
      const meta=metadata(s,title);
      if(s.streamData?.error||s.externalUrl||/kindly configure|requires you to reconfigure|please configure/i.test(title)){
        setup=true;
        continue;
      }
      if(typeof s.infoHash!=='string'||!/^[a-f0-9]{40}$/i.test(s.infoHash)){
        if(pathname==='/'||typeof s.url!=='string'||/[|\s]/.test(s.url)||s.behaviorHints?.proxyHeaders)continue;
        let u;
        try{u=new URL(s.url)}catch{continue}
        if(u.origin!==origin||u.username||u.password||u.hash)continue;
        const key='url:'+u.href;
        ids.add(key);
        map.set(key,{direct:u.href,title,...meta,hosts:new Set([host])});
        continue;
      }
      const hash=s.infoHash.toLowerCase(),file=s.fileIdx??'';
      if(file!==''&&(!Number.isSafeInteger(file)||file<0))continue;
      const id=hash+':'+file;
      ids.add(id);
      const row={hash,file,title,filename:s.behaviorHints?.filename,...meta,hosts:new Set([host])};
      const first=map.get(id);
      map.set(id,first?{...combine(first,row),seeds:first.seeds}:row);
    }
    return ids.size|| (setup?'kurulum gerekli':streams.length?'uyumsuz':'0');
  }

  async function stream(url,base,path,signal){
    async function get(endpoint){
      const r=await fetch(base+endpoint,{signal,credentials:'omit',redirect:'error'});
      if(!r.ok)throw Error('HTTP '+r.status);
      return r.json();
    }
    const [id,season,episode]=path.split('/').pop().replace(/\.json$/,'').split(':');
    if(url==='YTS'){
      const result=await get('list_movies.json?query_term='+id);
      if(result.status!=='ok')throw Error();
      return (result.data.movies||[]).filter(m=>m.imdb_code===id).flatMap(m=>
        (m.torrents||[]).map(t=>({infoHash:t.hash,title:
          [m.title_long,t.quality,t.type,t.video_codec,t.size,'👤',t.seeds].join(' ')})));
    }
    if(url==='EZTV'){
      const result=[];
      for(let page=1;page<=5;page++){
        const data=await get('get-torrents?imdb_id='+id.slice(2)+'&limit=100'+(page===1?'':'&page='+page));
        if(Number(data.imdb_id)!==Number(id.slice(2)))throw Error();
        for(const t of data.torrents||[]){
          if(Number(t.season)!==Number(season)||Number(t.episode)!==Number(episode)||
            Number(t.imdb_id)!==Number(id.slice(2)))continue;
          result.push({infoHash:t.hash,behaviorHints:{filename:t.filename},
            title:t.filename+' · '+(t.size_bytes/1073741824).toFixed(2)+' GB 👤 '+t.seeds});
        }
        if(data.torrents_count<=100*page||signal.aborted)break;
      }
      return result;
    }
    const data=await get(path);
    if(!Array.isArray(data?.streams))throw Error();
    return data.streams;
  }

  function merged(map){
    const rows=[];
    const indexed=new Map();
    for(const row of map.values()){
      if(!row.direct&&row.file!=='')indexed.set(row.hash,indexed.has(row.hash)?null:row);
    }
    for(const row of map.values()){
      if(row.direct){rows.push(row);continue}
      const match=indexed.get(row.hash);
      if(row.file===''&&match)continue;
      const other=match===row?map.get(row.hash+':'):null;
      rows.push(other?combine(row,other):row);
    }
    return rows;
  }

  async function tara(urls, path, signal, update, timeout=8000) {
    const queue = [...new Set(urls)];
    const map = new Map(), failed = [],stats=Array(queue.length).fill(null);
    let done = 0;
    async function worker() {
      while (queue.length && !signal.aborted) {
        const url = queue.shift(), controller = new AbortController();
        const stop = () => controller.abort();
        signal.addEventListener('abort',stop);
        const timer = setTimeout(stop,timeout===8000&&url.includes('elfhosted.com/')?20000:timeout);
        try {
          const base = adres(url);
          stats[urls.indexOf(url)]=birlestir(map,await stream(url,base,path,controller.signal),base);
        } catch (err) {
          stats[urls.indexOf(url)]=controller.signal.aborted?'süre doldu':/^HTTP [0-9]{3}$/.test(err.message)?err.message:'erişilemedi';
          failed.push(urls.indexOf(url)+1);
        } finally {
          clearTimeout(timer);
          signal.removeEventListener('abort',stop);
        }
        if (!signal.aborted) update(merged(map).sort((a,b)=>
          b.quality-a.quality || b.bytes-a.bytes || b.seeds-a.seeds || a.title.localeCompare(b.title)),++done,failed,stats.slice());
      }
    }
    await Promise.all(Array.from({length:4},worker));
  }
  function visible(rows,quality){
    if(quality)return rows.filter(row=>row.quality===quality);
    // Restore the 1.0.13 default. Resolution tabs retain the scanner's size order.
    return rows.slice().sort((a,b)=>b.hosts.size-a.hosts.size||b.seeds-a.seeds||
      b.quality-a.quality||a.title.localeCompare(b.title));
  }
  function recommend(rows,tv){
    // A recommendation is not a cache or availability claim.
    let best=null,high=-Infinity;
    for(const r of rows){
      if(r.failed)continue;
      const tags=r.tags||[];
      let score=Math.log2(1+Math.max(0,r.seeds||0))*3+Math.min(3,r.hosts.size)*5;
      score+=r.quality===1080?22:r.quality===2160?(tv?28:9):r.quality===720?14:0;
      if(tags.includes('CAM')||tags.includes('TS'))score-=100;
      if(tags.includes('AVC'))score+=5;
      if(r.direct)score+=12;
      if(!tv&&r.bytes>16*1073741824)score-=12;
      if(score>high){high=score;best=r}
    }
    return best;
  }
  return {adres,tara,episodes,visible,recommend};
})();
if(typeof module!=='undefined') module.exports=Tarama;
