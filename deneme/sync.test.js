const test=require('node:test'),assert=require('node:assert/strict');
const sync=require('../web/sync');
test('Sesten ölçülen gecikme tutarlı değilse oynatma değişmez',()=>{
 let seed=33;
 const rand=()=>{seed=(seed*16807)%2147483647;return seed%12};
 const intervals=[];
 for(let i=20;i<1100;){let end=i+6+rand();intervals.push([i,end]);i=end+4+rand()}
 const samples=d=>Array.from({length:500},(_,i)=>{
  const t=350+i;
  const active=intervals.some(([a,b])=>a<=t-d&&b>t-d);
  return [t,(active?130:10)+rand()];
 });
 assert.equal(sync.estimate(samples(26),intervals),2.6);
 assert.equal(sync.estimate(samples(-40),intervals),-4);
 assert.equal(sync.estimate(samples(0).map(([t])=>[t,0]),intervals),null);
 assert.equal(sync.estimate(samples(55).slice(0,250).concat(samples(-20).slice(250)),intervals),null);
 assert.deepEqual(sync.intervals('1\n00:00:03,500 --> 00:00:05,700\nBir'),[[35,57]]);
});
