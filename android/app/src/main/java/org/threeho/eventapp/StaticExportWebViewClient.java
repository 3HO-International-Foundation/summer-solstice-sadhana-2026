package org.threeho.eventapp;

import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeWebViewClient;
import java.io.IOException;
import java.io.InputStream;
import java.util.Map;

/**
 * Serves the page the Next.js static export wrote for an extensionless URL:
 * {@code /program} → {@code /program.html}, {@code /program/<id>} → {@code /program/<id>.html}.
 *
 * <p>Capacitor's local server answers <em>every</em> extensionless path with
 * {@code index.html} (the app Home). Client-side navigation never asks for those
 * paths, but a full document load does (a WebView reload, or Next.js falling back
 * to a hard navigation). The Home then rendered under {@code /program}, and Next.js
 * cached that tree for the URL, so every later link to Program showed the Home
 * until the app was restarted.
 *
 * <p>The request is rewritten, not answered here, so the local server still
 * serves it (and injects Capacitor's bridge script into the HTML). Paths with no
 * exported page fall through to {@code index.html}, as before.
 */
public class StaticExportWebViewClient extends BridgeWebViewClient {

    private final Bridge bridge;

    public StaticExportWebViewClient(Bridge bridge) {
        super(bridge);
        this.bridge = bridge;
    }

    @Override
    public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
        WebResourceRequest rewritten = rewrite(request);
        return super.shouldInterceptRequest(view, rewritten != null ? rewritten : request);
    }

    private WebResourceRequest rewrite(WebResourceRequest request) {
        if (!request.isForMainFrame() || !"GET".equalsIgnoreCase(request.getMethod())) return null;

        Uri url = request.getUrl();
        String host = url.getHost();
        if (host == null || !host.equalsIgnoreCase(bridge.getHost())) return null;

        String path = url.getPath();
        if (path == null) return null;
        while (path.length() > 1 && path.endsWith("/")) path = path.substring(0, path.length() - 1);
        if (path.length() <= 1) return null;

        String last = path.substring(path.lastIndexOf('/') + 1);
        if (last.contains(".")) return null;

        String page = path + ".html";
        if (!assetExists(page)) return null;

        Uri target = url.buildUpon().path(page).build();
        return new RewrittenRequest(request, target);
    }

    private boolean assetExists(String page) {
        String basePath = bridge.getLocalServer().getBasePath();
        if (basePath == null) basePath = "public";
        try (InputStream ignored = bridge.getContext().getAssets().open(basePath + page)) {
            return true;
        } catch (IOException e) {
            return false;
        }
    }

    /** The original request with another URL. */
    private static final class RewrittenRequest implements WebResourceRequest {

        private final WebResourceRequest original;
        private final Uri url;

        RewrittenRequest(WebResourceRequest original, Uri url) {
            this.original = original;
            this.url = url;
        }

        @Override
        public Uri getUrl() {
            return url;
        }

        @Override
        public boolean isForMainFrame() {
            return original.isForMainFrame();
        }

        @Override
        public boolean isRedirect() {
            return original.isRedirect();
        }

        @Override
        public boolean hasGesture() {
            return original.hasGesture();
        }

        @Override
        public String getMethod() {
            return original.getMethod();
        }

        @Override
        public Map<String, String> getRequestHeaders() {
            return original.getRequestHeaders();
        }
    }
}
