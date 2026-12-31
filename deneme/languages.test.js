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
