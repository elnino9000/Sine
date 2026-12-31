'use strict';
const SpeechSync=(()=>{
 // A 100 ms activity mask. Work only with timings and energy, never store audio.
 function intervals(text){
   const ranges=[];
   const stamp=(h,m,s,ms)=>Math.round(h*36000+m*600+s*10+ms/100);
   const re=/^(\d{1,2}):(\d\d):(\d\d)[,.](\d{3})[ \t]*-->[ \t]*(\d{1,2}):(\d\d):(\d\d)[,.](\d{3})/gm;
   for(const v of text.matchAll(re)){
     const a=stamp(...v.slice(1,5)),b=stamp(...v.slice(5,9));
     if(b>a&&b-a<160)ranges.push([a,b]);
   }
   return ranges;
 }
 function estimate(samples,ranges){
   if(samples.length<480||ranges.length<12)return null;
   const base=samples[0][0]-310,end=samples[samples.length-1][0]+310;
   if(end-base>1800||end-base<1000)return null;
   const mask=new Uint8Array(end-base+1);
   for(const [a,b] of ranges)if(b>base&&a<end)mask.fill(1,Math.max(0,a-base),Math.min(mask.length,b-base));
   // Normalized correlation must have one clear peak and agree in both halves.
   function peak(part){
     const n=part.length,avg=part.reduce((v,x)=>v+x[1],0)/n;
     const power=part.reduce((v,x)=>v+(x[1]-avg)**2,0);
     if(power<16*n)return null;
     const scores=[];
     for(let d=-300;d<=300;d++){
       let active=0,sum=0,changes=0,prev=0;
       for(const [t,level] of part){
         const hit=mask[t-base-d];
         if(hit!==prev)changes++;
         prev=hit;
         if(hit){active++;sum+=level-avg}
       }
       if(changes>=8&&active>n*.12&&active<n*.87)
         scores.push({d,score:sum/Math.sqrt(power*active*(1-active/n))});
     }
     scores.sort((a,b)=>b.score-a.score);
     const best=scores[0];
     if(!best||best.score<.39||scores.some(s=>Math.abs(s.d-best.d)>8&&s.score>best.score-.075))return null;
     return best.d;
   }
   const mid=Math.floor(samples.length/2);
   const a=peak(samples.slice(0,mid)),b=peak(samples.slice(mid));
   return a!=null&&b!=null&&Math.abs(a-b)<=4?Math.round((a+b)/2)/10:null;
 }
 return {estimate,intervals};
})();
if(typeof module!=='undefined')module.exports=SpeechSync;
