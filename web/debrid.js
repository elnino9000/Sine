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
      if(value.error)p.reject(Error(value.error));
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
  return {call,resolve,candidates};
})();
if(typeof module!=='undefined')module.exports=Debrid;
