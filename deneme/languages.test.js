const test=require('node:test'),assert=require('node:assert/strict');
const L=require('../web/languages');
test('bölüm ve dil süzme',async()=>{
 const x={t:'tv',imdb:'tt0141842',S:1,B:1};
 assert.equal(L.mediaPath(x),'series/tt0141842:1:1');
 const sub={lang:'tur',season:1,episode:1,url:'https://subs5.strem.io/example'};
 global.fetch=async()=>new Response(JSON.stringify({subtitles:[sub,{...sub,episode:10},{...sub,lang:'eng'},{...sub,url:'https://example.org/file'}]}));
 assert.deepEqual(await L.list(x,new AbortController().signal),[sub]);
});
test('sürüm, dosya adı ve kare hızı',()=>{
 const top={subtitleFileName:'Film.S01E01.720p.BluRay.x264-TEST.srt',fpsMilli:23976};
 const other={subtitleFileName:'Film.S01E01.WEB.srt',fpsMilli:25000};
 const rows=L.ranked([other,top],'Film.S01E01.720p.BluRay.x264-TEST.mkv',23.976);
 assert.equal(rows[0].subtitleFileName,top.subtitleFileName);
});
test('orijinal dili seç, yorum sesini atla, belirsizse değiştirme',()=>{
 const tracks=[{language:'tur'},{language:'eng',name:'commentary'},{language:'eng'}];
 assert.equal(L.audio(tracks,'en'),tracks[2]);
 assert.equal(L.audio(tracks,'ja'),undefined);
 assert.equal(L.audio(tracks,''),undefined);
 assert.equal(L.language({name:'Türkçe'}),'tr');
});
test('altyazı yerine gelen HTML reddedilir',async()=>{
 global.fetch=async()=>new Response('<html>error</html>');
 await assert.rejects(L.download({url:'https://subs5.strem.io/example'},new AbortController().signal));
});
test('Repliğin gerçek başlangıç zamanı ve metni',()=>{
 assert.deepEqual(L.cues('1\r\n00:01:20,500 --> 00:01:24,400\r\n<i>İşte</i>\r\nburadayım.\r\n\r\n2\n01:00:01.000 --> 01:00:02.000\nBitti.'),[{time:80.5,text:'İşte buradayım.'},{time:3601,text:'Bitti.'}]);
});
test('Dosya eşleşmesi yoksa standart aramaya dön',async()=>{
 const urls=[];
 global.fetch=async u=>{urls.push(u);return new Response('{"subtitles":[]}')};
 await L.list({imdb:'tt1234',video:{hash:'abcd0123abcd0123',size:400000}},new AbortController().signal);
 assert.match(urls[0],/videoHash=abcd0123abcd0123&videoSize=400000/);
 assert.match(urls[1],/tt1234.json$/);
});
test('Üç bölümde tutarlı zaman farkı otomatik düzeltilir',()=>{
 const tr=Array.from({length:300},(_,i)=>({time:i*4+Math.sin(i*i)*1.8}));
 const ref=tr.map(c=>({time:c.time+8.4}));
 assert.equal(L.offset(tr,ref),8.4);
 assert.equal(L.offset(ref,tr),-8.4);
 assert.equal(L.offset(tr,tr),0);
 ref.slice(210).forEach(c=>c.time+=12);
 assert.equal(L.offset(tr,ref),0);
 assert.equal(L.offset(tr,[]),0);
});
