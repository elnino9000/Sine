// Only included in the emulator APK. No network or user credentials.
S.test=()=>{
 Languages.list=async()=>[{subtitleFileName:'fixture.srt',fpsMilli:24000}];
 Languages.download=async()=>'1\n00:00:00,200 --> 00:00:54,000\nTürkçe altyazı · ç ğ ı ö ş ü\n\n';
 oynat({k:'sample',n:'Sine',original:'en',temporary:true},true,'file:///data/user/0/tv.sine.app/files/film.mp4');
};
S.testTracks=()=>({
 audio:M?.pr?.audiostreams?.map(t=>[t.index,Languages.language(t)]),
 selected:M?.pr?.currentaudiostream?.index,
 rate:M?.pr?.rate, delay:M?.pr?.gc,
 sub:M?.pr?.subtitleenabled
});
