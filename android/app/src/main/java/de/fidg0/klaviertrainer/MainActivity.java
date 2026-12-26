package de.fidg0.klaviertrainer;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.widget.FrameLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileOutputStream;
import java.util.Arrays;

/**
 * Klavier Trainer als Android-App.
 * Die App selbst kommt von GitHub Pages (dadurch bekommt sie Updates automatisch, wie bisher).
 * Diese Hülle gibt ihr, was eine Webseite nicht kann: Mikrofon-Recht, Video-Auswahl aus der Galerie,
 * die Zurück-Taste, wachen Bildschirm beim Üben und Teilen über Android.
 */
public class MainActivity extends Activity {

    static final String HOME = "https://fidg0.github.io/klavier-trainer/";
    static final String HOST = "fidg0.github.io";
    static final int REQ_MIC = 1, REQ_FILE = 2;
    static final int BG = Color.rgb(0x15, 0x12, 0x2B);

    private WebView web;
    private FrameLayout root;
    private Abo abo;
    private OnBackInvokedCallback backCb;
    private ValueCallback<Uri[]> fileCallback;
    private PermissionRequest pendingPermission;
    private boolean offlineShown = false;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        Window w = getWindow();
        w.getDecorView().setBackgroundColor(BG);
        /* 13.12. (Google Play verlangt targetSdk 36): ab Android 15 läuft jede App bis an den Rand, die Farbe der Leisten zählt nicht mehr.
           Darum zeichnen wir selbst bis an den Rand und rücken die Seite um Statusleiste, Navigationsleiste und Kamera-Loch ein.
           Der Rand bekommt die Saalfarbe, so sieht es aus wie vorher. */
        if (Build.VERSION.SDK_INT >= 30) w.setDecorFitsSystemWindows(false);
        else { w.setStatusBarColor(BG); w.setNavigationBarColor(BG); }
        root = new FrameLayout(this);
        root.setBackgroundColor(BG);
        root.setOnApplyWindowInsetsListener((v, ins) -> {
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = ins.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
            } else {
                v.setPadding(ins.getSystemWindowInsetLeft(), ins.getSystemWindowInsetTop(), ins.getSystemWindowInsetRight(), ins.getSystemWindowInsetBottom());
            }
            return ins;
        });
        setContentView(root);

        /* Zurück: ab targetSdk 36 ruft Android onBackPressed nicht mehr auf, nur noch diesen Rückruf (Android 13 und neuer) */
        if (Build.VERSION.SDK_INT >= 33) {
            backCb = this::goBack;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, backCb);
        }

        abo = new Abo(this, json -> runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript("try{window.ktAbo&&window.ktAbo(" + org.json.JSONObject.quote(json) + ")}catch(e){}", null);
        }));

        makeWeb();
        if (saved != null && web.restoreState(saved) != null) return;
        web.loadUrl(HOME);
    }

    /* Fenster mit der App bauen (auch nach einem Absturz der Seite neu) */
    private void makeWeb() {
        web = new WebView(this);
        web.setBackgroundColor(BG);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.removeAllViews();
        root.addView(web, new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setTextZoom(100);   /* Systemschrift-Größe soll das Layout nicht sprengen */
        s.setUserAgentString(s.getUserAgentString() + " KlavierTrainerApp/1.0");

        web.addJavascriptInterface(new Bridge(), "KTNative");
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onResume() { super.onResume(); if (web != null) web.onResume(); if (abo != null) abo.pruefenWennVerbunden(); }

    @Override
    protected void onPause() { if (web != null) web.onPause(); super.onPause(); }

    /* Akku: Video, Ton und Mikrofon anhalten, wenn die App wirklich in den Hintergrund geht (12.12.).
       Bewusst in onStop, nicht onPause: der Dialog für die Mikrofon-Erlaubnis pausiert die App nur kurz und darf das Üben nicht beenden. */
    @Override
    protected void onStop() {
        if (web != null) web.evaluateJavascript("try{window.ktBg&&window.ktBg()}catch(e){}", null);
        super.onStop();
    }

    @Override
    protected void onDestroy() {
        if (Build.VERSION.SDK_INT >= 33 && backCb != null) getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(backCb);
        if (abo != null) abo.ende();
        if (web != null) { web.destroy(); web = null; }
        super.onDestroy();
    }

    /* Zurück: erst fragt die App selbst (Fenster schließen, zur Startseite), sonst wird die App verlassen */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { goBack(); }   /* nur noch Android 8 bis 12 */

    private void goBack() {
        if (web == null || offlineShown) { finish(); return; }   /* Offline-Seite: App schließen, beim nächsten Öffnen lädt sie neu */
        web.evaluateJavascript("(function(){try{return window.ktBack&&window.ktBack()?1:0}catch(e){return 0}})()", value -> {
            if (!"1".equals(value)) moveTaskToBack(true);
        });
    }

    /* ---- Seiten laden: nur die eigene App im Fenster, alles andere im Browser ---- */
    private class Client extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
            Uri u = req.getUrl();
            if (HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith("/klavier-trainer")) return false;
            try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* nichts da, was es öffnen kann */ }
            return true;
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
            /* Erster Start ohne Internet: freundliche Seite statt Fehlermeldung. Danach läuft die App aus dem Speicher auch offline. */
            if (req.isForMainFrame()) {
                offlineShown = true;
                view.loadUrl("file:///android_asset/offline.html");
            }
        }

        /* 12.12.: Geht der Seite der Speicher aus (z. B. riesiges Video), beendet Android die Seite. Ohne das hier
           stürzte die ganze App ab. Jetzt: neues Fenster, App lädt neu und sagt, was passiert ist. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            if (view != web) return true;
            try { ((android.view.ViewGroup) view.getParent()).removeView(view); } catch (Exception e) { /* schon weg */ }
            view.destroy(); web = null;
            getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);   /* die neue Seite entscheidet selbst wieder */
            makeWeb();
            web.loadUrl(HOME + "?neustart=1");
            return true;
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            if (url != null && url.startsWith("https://")) offlineShown = false;
        }
    }

    /* ---- Mikrofon und Datei-Auswahl ---- */
    private class Chrome extends WebChromeClient {
        @Override
        public void onPermissionRequest(PermissionRequest req) {
            runOnUiThread(() -> {
                boolean wantsMic = Arrays.asList(req.getResources()).contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE);
                if (!wantsMic || !HOST.equals(req.getOrigin().getHost())) { req.deny(); return; }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                    req.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                } else {
                    pendingPermission = req;
                    requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
                }
            });
        }

        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
            if (fileCallback != null) fileCallback.onReceiveValue(null);
            fileCallback = cb;
            Intent pick = new Intent(Intent.ACTION_GET_CONTENT);
            pick.addCategory(Intent.CATEGORY_OPENABLE);
            pick.setType("*/*");
            /* 26.12.: „Zurückholen“ sucht die Sicherung (.json). Mit dem Video-Filter war sie in der Auswahl grau. Welche Endung ein Handy als JSON erkennt, ist verschieden, darum hier ohne Filter */
            boolean sicherung = params != null && params.getAcceptTypes() != null && Arrays.toString(params.getAcceptTypes()).contains("json");
            if (!sicherung) pick.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"video/*", "audio/*"});
            try {
                startActivityForResult(Intent.createChooser(pick, sicherung ? "Sicherung wählen" : "Video wählen"), REQ_FILE);
            } catch (ActivityNotFoundException e) {
                fileCallback = null;
                return false;
            }
            return true;
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code == REQ_MIC && pendingPermission != null) {
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED)
                pendingPermission.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else pendingPermission.deny();
            pendingPermission = null;
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        if (code == REQ_FILE) {
            if (fileCallback != null) {
                Uri u = (result == RESULT_OK && data != null) ? data.getData() : null;
                fileCallback.onReceiveValue(u != null ? new Uri[]{u} : null);
                fileCallback = null;
            }
            return;
        }
        super.onActivityResult(code, result, data);
    }

    /* ---- Brücke für die Web-App: Teilen und Bildschirm wach halten ---- */
    private class Bridge {
        @JavascriptInterface
        public void shareFile(String base64, String name, String mime) {
            try {
                String safe = name.replaceAll("[^A-Za-z0-9._-]", "_");
                File dir = new File(getCacheDir(), "share");
                dir.mkdirs();
                File[] old = dir.listFiles();
                if (old != null) for (File f : old) f.delete();   /* nur die gerade geteilte Datei behalten */
                File f = new File(dir, safe);
                try (FileOutputStream out = new FileOutputStream(f)) { out.write(Base64.decode(base64, Base64.DEFAULT)); }
                Uri uri = Uri.parse("content://" + ShareProvider.AUTH + "/" + safe);
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType(mime);
                send.putExtra(Intent.EXTRA_STREAM, uri);
                send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() -> startActivity(Intent.createChooser(send, "Aufnahme teilen")));
            } catch (Exception e) {
                runOnUiThread(() -> web.evaluateJavascript("window.__kt&&window.__kt.ui&&window.__kt.ui.toast('Teilen hat nicht geklappt')", null));
            }
        }

        @JavascriptInterface
        public void keepAwake(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        @JavascriptInterface
        public String appVersion() { return BuildConfig.VERSION_NAME; }

        /* ---- Abo über Google Play (13.12., vorbereitet). Die Web-App ruft das nur, wenn ihr Schalter ABO.an gesetzt ist. ---- */
        @JavascriptInterface
        public void aboStart() { runOnUiThread(() -> abo.start()); }

        @JavascriptInterface
        public String aboStatus() { return abo.status(); }

        @JavascriptInterface
        public void aboKaufen(String plan) { runOnUiThread(() -> abo.kaufen(MainActivity.this, plan)); }

        @JavascriptInterface
        public void aboPruefen() { runOnUiThread(() -> abo.pruefen()); }

        /* Googles Abo-Verwaltung: dort ist der Knopf zum Kündigen */
        @JavascriptInterface
        public void aboVerwalten() {
            Uri u = Uri.parse("https://play.google.com/store/account/subscriptions?sku=" + Abo.PRODUKT + "&package=" + getPackageName());
            runOnUiThread(() -> { try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (ActivityNotFoundException e) { /* kein Play Store */ } });
        }
    }
}
