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

  function birlestir(map, streams, base) {
    const {host,origin,pathname}=new URL(base);
    const ids=new Set();
    let setup=false;
    for (const s of streams.slice(0, 500)) {
      if(!s)continue;
      const title = [s.name, s.title, s.description].filter(t=>typeof t==='string')
        .join(' ').replace(/\s+/g,' ').trim().slice(0,300) || (typeof s.infoHash==='string'?s.infoHash:'Video');
      const quality = /\b(2160|1080|720|480)p?\b/i.exec(title)?.[1] ||
        (/\b4k\b/i.test(title) ? '2160' : '0');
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
        map.set(key,{direct:u.href,title,quality:Number(quality),hosts:new Set([host]),seeds:0});
        continue;
      }
      const hash=s.infoHash.toLowerCase(),file=s.fileIdx??'';
      if(file!==''&&(!Number.isSafeInteger(file)||file<0))continue;
      const id=hash+':'+file;
      ids.add(id);
      if (!map.has(id)) map.set(id,{hash,file,title,filename:s.behaviorHints?.filename,seeds:Number(/👤\s*(\d+)/u.exec(title)?.[1]||0),quality:Number(quality),hosts:new Set()});
      map.get(id).hosts.add(host);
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
      rows.push(other?{...row,hosts:new Set([...row.hosts,...other.hosts]),
        seeds:Math.max(row.seeds,other.seeds)}:row);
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
          b.hosts.size-a.hosts.size || b.seeds-a.seeds || b.quality-a.quality || a.title.localeCompare(b.title)),++done,failed,stats.slice());
      }
    }
    await Promise.all(Array.from({length:4},worker));
  }
  return {adres,tara};
})();
if(typeof module!=='undefined') module.exports=Tarama;
