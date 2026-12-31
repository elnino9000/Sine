const test=require('node:test'),assert=require('node:assert/strict');
const rd=require('../web/debrid');
const scanner=require('../web/tarama');
const files=['show.S01E10.mkv','show.S01E01.mkv','sub.S01E01.srt'].map((path,id)=>({id:id+1,path,selected:1}));
const opts={check(){},show(){},delay:async()=>{},choose(){throw Error('unexpected selection')}};
test('episode match and link order',async()=>{
 const calls=[],item={hash:'a'.repeat(40),episode:[1,1]};
 const states=[{status:'waiting_files_selection',files},{status:'downloading'},{status:'downloaded',files,links:['a','b','c']}];
 const url=await rd.resolve(item,{...opts,request:async(op,arg,file)=>{
   calls.push([op,arg,file]);
   if(op==='add')return {id:'x'};
   if(op==='info')return states.shift();
   if(op==='open')return {download:'https://example.org/video'};
 }});
 assert.equal(url,'https://example.org/video');
 assert.equal(item.link,'b');
 assert.deepEqual(calls[2],['select','x',2]);
});
test('ambiguous episode prompts user, cancelled operation never selects',async()=>{
 let stopped=false;
 await assert.rejects(rd.resolve({id:'x',episode:[3,1]},{...opts,
   check(){if(stopped)throw Error('cancel')},
   choose(v){stopped=true;return v[0]},
   request:async op=>{assert.equal(op,'info');return {status:'waiting_files_selection',files}}
 }),/cancel/);
});
test('reject unsafe playback URLs and failed torrents',async()=>{
 await assert.rejects(rd.resolve({link:'b'},{...opts,request:async()=>({download:'file:///tmp/x'})}));
 await assert.rejects(rd.resolve({id:'x'},{...opts,request:async()=>({status:'dead'})}));
});
test('YTS ignores unrelated IDs and merges indexed sources',async()=>{
 const hash='b'.repeat(40);
 global.fetch=async url=>({ok:true,json:async()=>url.includes('accel.li')?{status:'ok',data:{movies:[
  {imdb_code:'tt123',torrents:[{hash}]},{imdb_code:'tt987',torrents:[{hash:'a'.repeat(40)}]}
 ]}}:{streams:[{fileIdx:0,infoHash:hash}]}});
 let result;
 await scanner.tara(['YTS','https://one.test/manifest.json'],'stream/movie/tt123.json',new AbortController().signal,r=>result=r);
 assert.equal(result.length,1);
 assert.equal(result[0].hosts.size,2);
});
test('EZTV filters seasons and paginates',async()=>{
 global.fetch=async url=>({ok:true,json:async()=>({imdb_id:'123',torrents_count:101,torrents:[
  {hash:'a'.repeat(40),season:1,episode:url.includes('page=2')?1:10,imdb_id:123,filename:'correct.mkv'}
 ]})});
 let result;
 await scanner.tara(['EZTV'],'stream/series/tt0123:1:1.json',new AbortController().signal,r=>result=r);
 assert.equal(result[0].filename,'correct.mkv');
});
test('Real-Debrid CDN bağlantısını yalnızca HTTPS ile aç',async()=>{
 const open=download=>rd.resolve({link:'a'},{...opts,request:async()=>({download})});
 assert.equal(await open('http://cdn.real-debrid.com/d/a'),'https://cdn.real-debrid.com/d/a');
 await assert.rejects(open('http://cdn.real-debrid.com.example.org/d/a'));
});
test('451 durumunda aynı dosya otomatik denenmez ve hata kaybolmaz',async()=>{
 for(const blocked of ['add','info','select','open']){
  const calls=[];
  const request=async op=>{
   calls.push(op);
   if(op===blocked)throw Error('Real-Debrid HTTP 451');
   if(op==='add')return {id:'x'};
   if(op==='info')return blocked==='select'?{status:'waiting_files_selection',files}:
    {status:'downloaded',files,links:['a','b','c']};
   throw Error('beklenmeyen istek');
  };
  await assert.rejects(rd.resolve({hash:'a'.repeat(40),episode:[1,1]},{...opts,request}),/HTTP 451/);
  assert.equal(calls.filter(v=>v===blocked).length,1);
  assert.equal(calls[calls.length-1],blocked);
 }
});
test('Hazır paketi yeniden eklemeden doğru dosyayı aç',async()=>{
 const ops=[];
 const result=await rd.resolve({id:'existing',filename:'B.mp4'}, {...opts,request:async(op,arg)=>{
   ops.push(op);
   if(op==='info')return {status:'downloaded',files:[{id:1,path:'/A.mp4',selected:1},{id:2,path:'/B.mp4',selected:true}],links:['a','b']};
   assert.equal(arg,'b');return {download:'https://example.org/b'};
 }});
 assert.deepEqual(ops,['info','open']);
 assert.equal(result,'https://example.org/b');
});
test('451 hesap kontrolünü ekleme gibi göstermez, tanımsız engeli telif saymaz',()=>{
 const preflight=rd.describe({status:451,stage:'check',message:'HTTP 451'},'add');
 assert.equal(preflight.stage,'check');
 assert.match(preflight.message,/Hesap kontrolü/);
 assert.doesNotMatch(preflight.message,/telif|Kaynak ekleme/);
 const file=rd.describe({status:451,reason:'infringing_file',serviceCode:35},'add');
 assert.match(file.message,/Kaynak ekleme.*telif.*451.*RD 35/);
 assert.equal(rd.describe(Error('Real-Debrid HTTP 401'),'open').blocked,false);
});
test('Başka uygulamanın hazırladığı aynı paket yeniden eklenmez',async()=>{
 const hash='f'.repeat(40),item={hash,episode:[1,1]};
 const row={id:'ready',hash,status:'downloaded'};
 rd.useReady(item,{...row,status:'downloading'});
 rd.useReady(item,{...row,hash:'1'.repeat(40)});
 assert.equal(item.id,undefined);
 rd.useReady(item,row);
 const ops=[];
 const url=await rd.resolve(item,{...opts,request:async(op,arg)=>{
   ops.push(op);
   if(op==='info'){
     assert.equal(arg,'ready');
     return {status:'downloaded',files,links:['a','b','c']};
   }
   assert.equal(arg,'b');
   return {download:'https://example.org/episode'};
 }});
 assert.deepEqual(ops,['info','open']);
 assert.equal(url,'https://example.org/episode');
});
test('Dışarıdan eklenmiş hazır dosya yıl veya bölümle eşleşir, aynı paket tekrar listelenmez',()=>{
 const names=['Example.2024.1080p.mkv','Example.2023.mkv','Example.S01E10.mkv','Example.S01E01.mkv'];
 const ready=new Map(names.map((filename,i)=>[i,{filename,hash:i,status:'downloaded'}]));
 const x={n:'Örnek',originalTitle:'Example',y:'2024'};
 assert.deepEqual(rd.accountRows(ready,[],x,null).map(r=>r.hash),[0]);
 assert.deepEqual(rd.accountRows(ready,[],x,[1,1]).map(r=>r.hash),[3]);
 assert.deepEqual(rd.accountRows(ready,[{hash:3}],x,[1,1]),[]);
});
test('Hazır pakette farklı bölüm varsa açma ve ekleme yapma',async()=>{
 const calls=[];
 await assert.rejects(rd.resolve({id:'x',reused:true,episode:[1,1]},{...opts,request:async op=>{
   calls.push(op);return {status:'downloaded',files:[files[0]],links:['a']};
 }}),/seçili bölüm hazır değil/);
 assert.deepEqual(calls,['info']);
});
test('RD 35 paket genelinde uygulanır, aynı paketin farklı dosyaları yeniden önerilmez',()=>{
 const hash='a'.repeat(40),other='b'.repeat(40),cache=rd.restrictions();
 const rows=[{hash,file:1,hosts:['one']},{hash,file:2,hosts:['two']},{hash:other,file:1},{direct:'https://example.org/movie'}];
 assert.equal(cache.record(hash,rd.describe({status:451,serviceCode:35},'add')),true);
 const {allowed,rejected}=cache.partition(rows);
 assert.deepEqual(allowed,rows.slice(2));
 assert.equal(rejected.length,1);
 assert.deepEqual([...rejected[0].hosts],['one','two']);
 assert.equal(rd.restrictions(cache.save()).denied(hash.toUpperCase()),true);
});
test('Hesap kontrolü, bağlantı, ağ ve belirsiz 451 paket reddi oluşturmaz',()=>{
 const hash='a'.repeat(40),cache=rd.restrictions();
 for(const stage of ['check','open','info','select'])
   assert.equal(cache.record(hash,rd.describe({status:451,reason:'infringing_file',stage},'add')),false);
 for(const status of [401,403,429,451,500])
   assert.equal(cache.record(hash,rd.describe({status,message:'HTTP '+status},'add')),false);
 assert.equal(cache.denied(hash),false);
});
test('Paket reddi 24 saat sonra veya oturum silindiğinde temizlenir',()=>{
 let now=0;
 const hash='a'.repeat(40),cache=rd.restrictions([],()=>now);
 cache.record(hash,{fileRestriction:true});
 now=86400000;
 assert.equal(cache.denied(hash),false);
 cache.record(hash,{fileRestriction:true});
 cache.clear();
 assert.deepEqual(cache.save(),[]);
});
test('Aynı pakete eşzamanlı iki dokunuş tek işlem başlatır',async()=>{
 const add=rd.pendingAdds();
 let n=0;
 const submit=async()=>{n++;throw Error('HTTP 451')};
 const replies=await Promise.allSettled([add('same',submit),add('same',submit)]);
 assert.equal(n,1);
 assert.ok(replies.every(r=>r.status==='rejected'));
 assert.equal(await add('different',async()=>'ok'),'ok');
});
