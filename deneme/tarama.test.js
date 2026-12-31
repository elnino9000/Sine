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
 assert.equal(rows[0].hosts.size,2);
 assert.equal(rows[1].file,1);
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
