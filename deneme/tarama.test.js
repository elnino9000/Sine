const test=require('node:test'), assert=require('node:assert/strict');
const {tara,adres}=require('../web/tarama');
test('paralel tarama, zaman aşımı, aynı pakette ayrı dosyalar', async()=>{
 const hash='a'.repeat(40);
 const urls=['slow','one','two','bad'].map(h=>'https://'+h+'.test/manifest.json');
 const path='stream/series/tt123:1:2.json';
 assert.throws(()=>adres('http://example.org/manifest.json'));
 const updates=[];
 global.fetch=async(url,{signal})=>{
   if(url.includes('slow'))return new Promise((_,reject)=>signal.onabort=reject);
   if(url.includes('bad'))return {ok:false};
   assert.ok(url.endsWith(path));
   return {ok:true,json:async()=>({streams:[
    {infoHash:'invalid'}, {infoHash:hash,fileIdx:0,title:'720p'},
    url.includes('two')?{infoHash:hash.toUpperCase(),fileIdx:1,title:'1080p'}:null
   ]})};
 };
 await tara(urls,path,new AbortController().signal,(rows,n,errors)=>updates.push([rows,n,errors.slice()]),30);
 const [rows,n,errors]=updates.at(-1);
 assert.equal(n,4);
 assert.equal(rows.length,2);
 assert.equal(rows[1].hosts.size,2);
 assert.equal(rows[0].file,1);
 assert.deepEqual(errors,[4,1]);
 assert.ok(updates[1][0].length);
});
test('configured streams reject external hosts and setup prompts',async()=>{
 const urls=['https://jackettio.elfhosted.com/private/manifest.json','https://comet.elfhosted.com/manifest.json'];
 global.fetch=async u=>u.includes('comet.')?{ok:false,status:403}:{ok:true,json:async()=>({streams:[
  {title:'Kindly configure this addon',url:'https://jackettio.elfhosted.com/setup'},
  {title:'other',url:'https://bad.example/video'},
  {title:'film 1080p',url:'https://jackettio.elfhosted.com/playback/abc'}
 ]})};
 let rows,stats;
 await tara(urls,'stream/movie/tt0013442.json',new AbortController().signal,(r,n,f,s)=>{rows=r;stats=s});
 assert.deepEqual(stats,[1,'HTTP 403']);
 assert.equal(rows.length,1);
 assert.equal(rows[0].quality,1080);
});
test('çözünürlük ve boyut paylaşan sayısından önce gelir',async()=>{
 const titles=['720p 25 GB 👤 900','1080p 850 MB','4K WEB HDR 4 GB','1080p 1,25 GB','2160p 19.38 GB'];
 global.fetch=async()=>({ok:true,json:async()=>({streams:titles.map((title,i)=>({title,infoHash:String(i).repeat(40)}))})});
 let rows;
 await tara(['https://test.example/manifest.json'],'stream/movie/tt123.json',new AbortController().signal,r=>rows=r);
 assert.deepEqual(rows.map(r=>r.title),[4,2,3,1,0].map(i=>titles[i]));
 assert.equal(rows.at(-1).seeds,900);
});
test('sezonlar ve bölümler artan sırada',()=>{
 const {episodes}=require('../web/tarama');
 assert.deepEqual(episodes([[2,3],[1,10],[0,1],[1,2],[1,2],[1,1]].map(([season,episode])=>({season,episode}))),[[1,[1,2,10]],[2,[3]]]);
});
test('paket boyutu yerine seçilen dosya',async()=>{
 global.fetch=async()=>({ok:true,json:async()=>({streams:[{infoHash:'d'.repeat(40),title:'Pack 190GB · 1080p 👤 1 💾 2.52 GB'}]})});
 await tara(['https://test.example/manifest.json'],'stream/movie/tt123.json',new AbortController().signal,rows=>assert.equal(rows[0].bytes,2.52*1024**3));
});
test('Tümü eski sağlayıcı ve paylaşan sırasını kullanır, çözünürlük boyut sırasını korur',()=>{
 const {visible}=require('../web/tarama');
 const rows=[[2160,30,4,1],[1080,25,0,2],[1080,13,100,2],[720,1,80,1]]
   .map(([quality,bytes,seeds,size])=>({quality,bytes,seeds,hosts:{size}}));
 assert.deepEqual(visible(rows,0).map(r=>r.seeds),[100,0,80,4]);
 assert.deepEqual(visible(rows,1080).map(r=>r.bytes),[25,13]);
 assert.equal(rows[0].quality,2160);
});
test('Telefon önerisi uyumlu dosyayı seçer, başarısız ve düşük kaliteli sonuçları geriye alır',()=>{
 const {recommend}=require('../web/tarama');
 const film={quality:1080,seeds:12,hosts:new Set(['one']),tags:['AVC']};
 const cam={...film,tags:['CAM'],seeds:750};
 assert.equal(recommend([cam,film,{...film,failed:true,seeds:1000}],false),film);
 assert.equal(recommend([],true),null);
});
