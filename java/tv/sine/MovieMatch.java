package tv.sine;

import java.io.*;
import java.net.*;
import java.nio.*;
import java.util.Locale;

// OpenSubtitles video identifier. Never send the signed playback URL to the subtitle service.
final class MovieMatch {
    private static final int BLOCK=65536;
    static long sum(byte[] bytes){
        ByteBuffer data=ByteBuffer.wrap(bytes).order(ByteOrder.LITTLE_ENDIAN);
        long value=0;
        while(data.hasRemaining())value+=data.getLong();
        return value;
    }
    static String identify(String source) throws IOException {
        URL url=new URL(source);
        if(!"https".equals(url.getProtocol())||url.getUserInfo()!=null)return "";
        long size=0,total=0;
        byte[] buf=new byte[BLOCK];
        long until=System.nanoTime()+2200000000L;
        for(int part=0;part<2;part++){
            long start=part==0?0:size-BLOCK;
            String range=start+"-"+(start+BLOCK-1);
            HttpURLConnection c=(HttpURLConnection)url.openConnection();
            try{
                c.setInstanceFollowRedirects(false);
                c.setConnectTimeout(1000);c.setReadTimeout(1000);
                c.setUseCaches(false);
                c.setRequestProperty("Range","bytes="+range);
                c.setRequestProperty("Accept-Encoding","identity");
                if(c.getResponseCode()!=206)return "";
                String header=c.getHeaderField("Content-Range");
                if(header==null||!header.startsWith("bytes "+range+"/"))return "";
                long length=Long.parseLong(header.substring(header.indexOf('/')+1));
                if(length<2*BLOCK||(part==1&&length!=size))return "";
                size=length;
                try(InputStream in=c.getInputStream()){
                    for(int pos=0;pos<BLOCK;){
                        if(Thread.currentThread().isInterrupted()||System.nanoTime()>until)return "";
                        int n=in.read(buf,pos,BLOCK-pos);
                        if(n<0)return "";
                        pos+=n;
                    }
                }
                total+=sum(buf);
            }finally{c.disconnect();}
        }
        return String.format(Locale.ROOT,"%016x",total+size)+":"+size;
    }
}
