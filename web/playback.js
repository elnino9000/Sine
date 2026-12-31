'use strict';
const Playback=(()=>{
 // Playing and a nonzero clock can precede the first video frame.
 const started=p=>p.frames>0||!!(p.on&&p.c>0&&(
   p.frames==null&&p.videoOutput!==false||p.videoOutput&&p.height>0&&p.c>=2
 ));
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
 function sameEpisode(a,b){
   return !!a.imdb&&a.imdb===b.imdb&&a.S===b.S&&a.B===b.B;
 }
 function continueRows(rows){
   const seen=new Set();
   return rows.slice().sort((a,b)=>b.a-a.a).filter(h=>{
     const key=h.x.imdb||h.x.k;
     if(seen.has(key))return false;
     seen.add(key);
     return resumable(h);
   });
 }
 return {sameEpisode,continueRows,started,nearEnd,resumable,progress,next};
})();
if(typeof module!=='undefined')module.exports=Playback;
