package tv.sine;

import java.net.SocketException;
import java.net.SocketTimeoutException;
import java.net.UnknownHostException;

/** Accessed only by Debrid's single worker. Never replay a POST. */
final class DebridRoute {
    private static final String APP = "app.real-debrid.com";
    private static final String API = "api.real-debrid.com";
    private String host = APP;

    interface Request<T> { T send(String host) throws Exception; }

    String host() { return host; }

    <T> T execute(boolean readOnly, Request<T> request) throws Exception {
        try {
            return request.send(host);
        } catch (SocketException | SocketTimeoutException | UnknownHostException failure) {
            if (!readOnly) throw failure;
            String alternative = APP.equals(host) ? API : APP;
            T result = request.send(alternative);
            host = alternative;
            return result;
        }
    }
}
