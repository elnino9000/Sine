// Only included in the emulator APK. Loopback fixture, no user credentials.
S.test=()=>{
 Languages.list=async()=>[{subtitleFileName:'fixture.srt',fpsMilli:24000}];
 Languages.download=async row=>'1\n00:00:00,200 --> 00:00:54,000\nTürkçe altyazı · ç ğ ı ö ş ü '+row.subtitleFileName+'\n\n';
 oynat({k:'sample',n:'Sine',original:'en',temporary:true},true,'http://127.0.0.1:18771/video.mp4');
};
S.testTracks=()=>({
 frames:M?.pr?.frames,output:M?.pr?.videoOutput,
 audio:M?.pr?.audiostreams?.map(t=>[t.index,Languages.language(t)]),
 selected:M?.pr?.currentaudiostream?.index,
 rate:M?.pr?.rate, delay:M?.pr?.gc,
 name:M?.activeSub?.sub.subtitleFileName,track:M?.pr?.currentsubtitle?.index,
 sub:M?.pr?.subtitleenabled
});

S.testSeek=t=>sar(t);
S.testOther=()=>{M.manualSub=true;return applySubs(M,{subtitleFileName:'ikinci.srt'})};
