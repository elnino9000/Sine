'use strict';
const Debrid = (()=>{
  let seq=0;
  const pending=new Map();
  if(typeof window!=='undefined') window.rdReply=(id,data)=>{
    const p=pending.get(id);
    if(!p)return;
    pending.delete(id);
    try{
      const value=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(data),c=>c.charCodeAt(0))));
      if(value.error)p.reject(Object.assign(Error(value.error),{
        status:value.status,stage:value.stage,reason:value.reason,serviceCode:value.serviceCode
      }));
      else p.resolve(value);
    }catch{p.reject(Error('Geçersiz Real-Debrid yanıtı.'))}
  };
  function call(op,arg='',file=''){
    return new Promise((resolve,reject)=>{
      if(!window.RD)return reject(Error('Android uygulaması gerekli.'));
      const id=++seq;
      pending.set(id,{resolve,reject});
      if(op==='login')window.RD.login(id);
      else window.RD.call(id,op,String(arg),String(file));
    });
  }

  function candidates(files,episode){
    const videos=files.filter(f=>/\.(mp4|mkv|avi|mov|webm|m4v|ts|m2ts|mpg|mpeg)$/i.test(f.path));
    if(!episode)return videos;
    const [s,e]=episode;
    const re=new RegExp('(?:^|[^a-z0-9])(?:s0*'+s+'[ ._-]*e0*'+e+'|0*'+s+'x0*'+e+')(?![0-9])','i');
    return videos.filter(f=>re.test(f.path.split('/').pop()));
  }

  async function resolve(item,{request=call,check,show,choose,delay=()=>new Promise(r=>setTimeout(r,3000))}){
    check();
    if(item.link){
      const result=await request('open',item.link);
      check();
      if(/^http:\/\/([a-z0-9-]+\.)+real-debrid\.com\//i.test(result.download))
        result.download='https:'+result.download.slice(5);
      if(!/^https:\/\/[^\s|]+$/i.test(result.download))throw Error('Güvenli oynatma bağlantısı alınamadı.');
      return result.download;
    }
    if(!item.id){
      show('Real-Debrid hesabına ekleniyor…');
      item.id=(await request('add',item.hash)).id;
      if(!item.id)throw Error('Torrent eklenemedi.');
    }
    let selected=false;
    for(let i=0;i<40;i++){
      check();
      const state=await request('info',item.id);
      check();
      if(['error','virus','dead','magnet_error'].includes(state.status))
        throw Error('Kaynak kullanılamıyor. Başka bir sonuç seç.');
      if(state.status==='waiting_files_selection'&&!selected){
        const files=state.files||[];
        const matches=candidates(files,item.episode);
        const exact=matches.filter(f=>item.filename && f.path.split('/').pop()===item.filename);
        const options=matches.length?matches:candidates(files);
        if(!options.length)throw Error('Video dosyası bulunamadı.');
        const f=exact.length===1?exact[0]:matches.length===1?matches[0]:await choose(options);
        check();
        item.fileId=f.id;
        await request('select',item.id,f.id);
        selected=true;
      }else if(state.status==='downloaded'){
        const files=(state.files||[]).filter(f=>Number(f.selected)===1);
        if(files.length!==state.links?.length)throw Error('Paket bağlantıları dosyalarla eşleşmedi.');
        const matches=candidates(files,item.episode);
        if(item.reused&&item.episode&&!matches.length&&candidates(files).every(f=>/\b(?:s\d+e\d+|\d+x\d+)\b/i.test(f.path)))
          throw Error('Bu pakette seçili bölüm hazır değil.');
        const options=matches.length?matches:candidates(files);
        if(!options.length)throw Error('Video dosyası bulunamadı.');
        const exact=matches.filter(f=>item.filename&&f.path.split('/').pop()===item.filename);
        const f=options.find(f=>f.id===item.fileId)||(exact.length===1&&exact[0])||
          (matches.length===1?matches[0]:await choose(options));
        check();
        item.filename=f.path.split("/").pop();
        item.link=state.links[files.indexOf(f)];
        if(!item.link)throw Error('Dosya bağlantısı yok.');
        show('Oynatma bağlantısı alınıyor…');
        return resolve(item,{request,check,show,choose,delay});
      }else show('Real-Debrid hazırlıyor · %'+Math.floor(state.progress||0));
      await delay();
    }
    throw Error('Henüz hazır değil. Aynı sonuca dokunarak tekrar kontrol et.');
  }
  function accountRows(ready,rows,x,ep){
    const existing=new Set(rows.map(r=>r.hash));
    const clean=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/ı/g,'i')
      .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
    const names=[x.n,x.originalTitle].map(clean).filter(Boolean);
    const result=[];
    for(const row of ready.values()){
      if(row.status!=='downloaded'||existing.has(row.hash)||!row.filename)continue;
      const name=clean(row.filename);
      const title=names.find(n=>name.startsWith(n+' '));
      if(!title)continue;
      const suffix=name.slice(title.length+1);
      if(ep){
        if(!ep[0]||!ep[1]||!new RegExp('^(?:[0-9]{4} )?(?:s0*'+ep[0]+' ?e0*'+ep[1]+'|0*'+ep[0]+'x0*'+ep[1]+')(?: |$)').test(suffix))continue;
      }else if(!/^\d{4}$/.test(x.y)||suffix.split(' ')[0]!==x.y||/\bs\d+e\d+\b/.test(suffix))continue;
      const quality=Number(name.match(/\b(2160|1080|720|480)p?\b/)?.[1]||(/\b4k\b/.test(name)?2160:0));
      result.push({hash:row.hash,file:'library',title:row.filename,filename:row.filename,quality,
        hosts:new Set(['Real-Debrid']),tags:[],seeds:0,bytes:row.bytes||0,fromAccount:true});
    }
    return result;
  }
  function useReady(item,row){
    if(!row||!row.id||!item.hash||row.hash!==item.hash||row.status!=='downloaded'||item.link||item.id)return;
    item.id=row.id;
    item.reused=true;
  }

  // A rejection of addMagnet is scoped to the entire torrent. Account,
  // download-link and transient errors must never poison other file choices.
  function restrictions(saved=[],now=()=>Date.now()){
    const known=new Map(),ttl=24*60*60*1000;
    const valid=h=>typeof h==='string'&&/^[a-f0-9]{40}$/i.test(h);
    if(Array.isArray(saved))for(const pair of saved.slice(-500)){
      if(Array.isArray(pair)&&valid(pair[0])&&Number.isFinite(pair[1])&&pair[1]>now()&&pair[1]<=now()+ttl)
        known.set(pair[0].toLowerCase(),pair[1]);
    }
    function denied(hash){
      if(!valid(hash))return false;
      const key=hash.toLowerCase();
      if(known.get(key)>now())return true;
      known.delete(key);
      return false;
    }
    function record(hash,failure){
      if(!valid(hash)||!failure?.fileRestriction)return false;
      known.set(hash.toLowerCase(),now()+ttl);
      if(known.size>500)known.delete(known.keys().next().value);
      return true;
    }
    function partition(rows){
      const allowed=[],rejected=new Map();
      for(const row of rows){
        if(row.direct||!denied(row.hash)){allowed.push(row);continue}
        const key=row.hash.toLowerCase(),copy=rejected.get(key);
        if(!copy)rejected.set(key,{...row,hosts:new Set(row.hosts)});
        else for(const host of row.hosts)copy.hosts.add(host);
      }
      return {allowed,rejected:[...rejected.values()]};
    }
    return {record,denied,partition,save:()=>Array.from(known),clear:()=>known.clear()};
  }
  function pendingAdds(){
    const pending=new Map();
    return (hash,submit)=>{
      if(!pending.has(hash)){
        const work=Promise.resolve().then(submit).finally(()=>pending.delete(hash));
        pending.set(hash,work);
      }
      return pending.get(hash);
    };
  }
  function describe(error,operation){
    const stage=error.stage||operation;
    const label={check:'Hesap kontrolü',add:'Kaynak ekleme',info:'Kaynak kontrolü',select:'Dosya seçimi',open:'Bağlantı alma'}[stage]||'Oynatma';
    const blocked=error.status===451||/HTTP 451\b/.test(error.message);
    const code=Number.isInteger(error.serviceCode)?' · RD '+error.serviceCode:'';
    const message=blocked?(error.reason==='infringing_file'?'Real-Debrid dosyayı telif nedeniyle reddetti (451)':'Yasal nedenlerle erişilemiyor (451)'):error.message;
    const fileRestriction=stage==='add'&&blocked&&(error.reason==='infringing_file'||error.serviceCode===35);
    return {stage,blocked,fileRestriction,message:label+' · '+message+code};
  }
  return {call,resolve,candidates,describe,useReady,accountRows,restrictions,pendingAdds};
})();
if(typeof module!=='undefined')module.exports=Debrid;
