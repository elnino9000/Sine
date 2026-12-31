package tv.sine;

import java.net.SocketException;
import javax.net.ssl.SSLException;

public class DebridRouteTest {
    public static void main(String[] args) throws Exception {
        DebridRoute r = new DebridRoute();
        if (!r.host().equals("app.real-debrid.com")) throw new AssertionError();
        int[] calls = {0};
        String result = r.execute(true, host -> {
            if (++calls[0] == 1) throw new SocketException();
            return host;
        });
        if (!result.equals("api.real-debrid.com") || calls[0]!=2) throw new AssertionError();
        if (!r.execute(false, host -> host).equals(result)) throw new AssertionError();
        try {
            r.execute(false, host -> {calls[0]++; throw new SocketException();});
            throw new AssertionError();
        } catch (SocketException expected) {}
        try {
            r.execute(true, host -> {calls[0]++; throw new SSLException("test");});
            throw new AssertionError();
        } catch (SSLException expected) {}
        if (calls[0]!=4) throw new AssertionError();
        System.out.println("OK");
    }
}
