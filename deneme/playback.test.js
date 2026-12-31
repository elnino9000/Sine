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
