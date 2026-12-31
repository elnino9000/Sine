'use strict';
const Playback=(()=>{
 const nearEnd=(seconds,duration)=>duration>0&&seconds>0&&duration-seconds<=Math.min(12,duration*.02);
 const resumable=h=>!!h&&h.c>=5&&h.d>h.c&&!h.finished;
 function progress(m,p){
   // Ignore a decoder reset or a jump straight to EOF without a seek.
   const duration=p.d>0?p.d:m.d;
   const reset=p.c===0&&m.c>1&&!m.seeking;
   const jump=duration>0&&p.c>=duration-1&&p.c-m.c>15&&!m.seeking;
   const c=reset||jump?m.c:p.c;
   return {c,d:duration};
 }
 function next(seasons,s,e){
   const i=seasons.findIndex(([n])=>n===s);
   if(i<0)return null;
   const list=seasons[i][1],j=list.indexOf(e);
   if(j<0)return null;
   if(j+1<list.length)return [s,list[j+1]];
   const following=seasons[i+1];
   return following?[following[0],following[1][0]]:null;
 }
 return {nearEnd,resumable,progress,next};
})();
if(typeof module!=='undefined')module.exports=Playback;
