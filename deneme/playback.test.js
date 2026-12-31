const test=require('node:test'),assert=require('node:assert/strict');
const P=require('../web/playback'),L=require('../web/languages');
test('27. dakikadaki kopma bitiş sayılmaz',()=>{
 const m={c:1620,d:3600};
 for(const p of [{c:0,d:0},{c:3600,d:3600}]){
  assert.deepEqual(P.progress(m,p),m);
 }
 assert.ok(P.resumable(m)&&!P.nearEnd(m.c,m.d));
 assert.ok(P.nearEnd(3599,3600));
});
test('Gerçek bölüm ve sezon sırası',()=>{
 const list=[[1,[1,3]],[2,[1]]];
 assert.deepEqual(P.next(list,1,1),[1,3]);
 assert.deepEqual(P.next(list,1,3),[2,1]);
 assert.equal(P.next(list,2,1),null);
});
test('Eşleşen altyazıya öncelik verilir, PAL süreleri düzeltilir',()=>{
 const a={fpsMilli:25000},b={...a,synced:true};
 const text='00:00:24,000 --> 00:00:48,000';
 assert.equal(L.ranked([a,b],'',24)[0].synced,true);
 assert.equal(L.sync(text,b,24),text);
 assert.equal(L.sync(text,a,24),'00:00:25,000 --> 00:00:50,000');
 assert.equal(L.sync(text,a,0),text);
});
test('Boş başlangıç sinyalleri yazılım çözücüye geçişi engellemez',()=>{
 assert.equal(P.started({on:false,c:0}),false);
 assert.equal(P.started({on:true,c:0}),false);
 assert.equal(P.started({on:true,c:3,frames:0}),false);
 assert.equal(P.started({on:true,c:3,frames:2}),true);
 assert.equal(P.started({on:true,c:1}),true);
});
test('Dizi geçmişi bölümleri korur, devam satırı son bölümü gösterir',()=>{
 const a={x:{imdb:'tt5',S:1,B:1},a:1,c:20,d:500};
 const b={...a,x:{...a.x,B:2},a:2};
 assert.equal(P.sameEpisode(a.x,b.x),false);
 assert.deepEqual(P.continueRows([a,b]),[b]);
 assert.deepEqual(P.continueRows([a,{...b,finished:true}]),[]);
});
