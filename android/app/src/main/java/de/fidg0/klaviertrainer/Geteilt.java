package de.fidg0.klaviertrainer;

import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ProviderInfo;
import android.content.res.AssetFileDescriptor;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.OpenableColumns;
import android.webkit.WebResourceResponse;

import java.io.ByteArrayInputStream;
import java.io.FilterInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

/**
 * Eine Datei, die eine andere App an Klavier Trainer teilt (30.12., Paket Teilen).
 * Gemerkt wird nur die Adresse samt Name, Typ und Größe, der Inhalt kommt nie als Ganzes in den Speicher der Hülle.
 * Die Leseerlaubnis gibt Android der Aktivität, die den Aufruf bekam. Sie gilt, bis die Aktivität endet.
 */
final class Geteilt {
    static final String PFADTEIL = "kt-geteilt/";

    final String id = UUID.randomUUID().toString();   /* nicht zu erraten: nur wer die Brücke fragen darf, kennt die Adresse */
    final Uri uri;
    final String name, typ;
    final long groesse;      /* -1: die andere App nennt keine */
    final boolean fehler;

    private Geteilt(Uri uri, String name, String typ, long groesse, boolean fehler) {
        this.uri = uri; this.name = name; this.typ = typ; this.groesse = groesse; this.fehler = fehler;
    }

    static boolean istTeilen(Intent i) {
        return i != null && Intent.ACTION_SEND.equals(i.getAction()) && (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0;
    }

    /* Nur content:. Mit file: oder der eigenen Freigabe könnte eine fremde App uns eigene private Dateien unterschieben.
       Vor dem @ kann eine Nutzernummer stehen (0@anbieter), sie zählt beim Vergleich nicht. */
    static boolean erlaubt(Context c, Uri u) {
        if (u == null || !ContentResolver.SCHEME_CONTENT.equals(u.getScheme())) return false;
        String a = u.getAuthority();
        if (a == null) return false;
        a = a.substring(a.lastIndexOf('@') + 1);
        if (a.isEmpty() || a.toLowerCase(Locale.ROOT).startsWith(c.getPackageName())) return false;
        ProviderInfo p = c.getPackageManager().resolveContentProvider(a, 0);
        return p == null || !c.getPackageName().equals(p.packageName);   /* null: Android zeigt uns den fremden Anbieter nicht, der eigene ist immer sichtbar */
    }

    /* Fragt die andere App nach Name und Größe, das kann dauern: nie im Hauptstrang aufrufen */
    static Geteilt lies(Context c, Intent i) {
        Uri u = null;
        try { u = strom(i); } catch (RuntimeException e) { /* unlesbare Zusatzdaten einer fremden App */ }
        if (!erlaubt(c, u)) return new Geteilt(null, "", "", -1, true);
        ContentResolver r = c.getContentResolver();
        String name = "", typ = i.getType();
        long n = -1;
        try (Cursor q = r.query(u, new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE}, null, null, null)) {
            if (q != null && q.moveToFirst()) {
                int a = q.getColumnIndex(OpenableColumns.DISPLAY_NAME), b = q.getColumnIndex(OpenableColumns.SIZE);
                if (a >= 0 && !q.isNull(a)) name = q.getString(a);
                if (b >= 0 && !q.isNull(b)) n = q.getLong(b);
            }
        } catch (RuntimeException e) { /* manche Apps nennen nichts davon */ }
        if (n < 0) {   /* keine Größe genannt: an der offenen Datei nachsehen. Geht sie gar nicht auf, ist hier Schluss */
            try (AssetFileDescriptor f = r.openAssetFileDescriptor(u, "r")) { if (f != null) n = f.getLength(); }
            catch (Exception e) { return new Geteilt(null, "", "", -1, true); }
        }
        try { String t = r.getType(u); if (t != null && !t.contains("*")) typ = t; } catch (RuntimeException e) { /* dann gilt der Typ aus dem Aufruf */ }
        return new Geteilt(u, name, sauber(typ), n < 0 ? -1 : n, false);
    }

    @SuppressWarnings("deprecation")
    private static Uri strom(Intent i) {
        if (Build.VERSION.SDK_INT >= 33) return i.getParcelableExtra(Intent.EXTRA_STREAM, Uri.class);
        return i.getParcelableExtra(Intent.EXTRA_STREAM);
    }

    /* Nur Ton, Video und Noten. Alles andere wird neutral, damit unter der eigenen Adresse nie eine fremde Webseite steht */
    private static String sauber(String t) {
        t = t == null ? "" : t.toLowerCase(Locale.ROOT).trim();
        return t.matches("(video|audio)/[a-z0-9.+*-]{1,60}|application/(ogg|x-midi|midi)") ? t : "application/octet-stream";
    }

    /* Antwort auf die eine Adresse: der Inhalt als Strom, die Webansicht liest stückweise */
    WebResourceResponse antwort(Context c) {
        try {
            InputStream in = c.getContentResolver().openInputStream(uri);
            if (in == null) return nichts();
            Map<String, String> k = new HashMap<>();
            k.put("Cache-Control", "no-store");
            k.put("X-Content-Type-Options", "nosniff");
            if (groesse >= 0) k.put("Content-Length", String.valueOf(groesse));
            return new WebResourceResponse(typ.contains("*") ? "application/octet-stream" : typ, null, 200, "OK", k, new Begrenzt(in, groesse >= 0 ? groesse : HOECHSTENS));
        } catch (Exception e) {   /* Datei weg oder Erlaubnis abgelaufen */
            return nichts();
        }
    }

    /* Liefert eine App mehr, als sie genannt hat, ist nach der genannten Größe Schluss */
    private static final long HOECHSTENS = 300_000_000L;
    private static final class Begrenzt extends FilterInputStream {
        private long rest;
        Begrenzt(InputStream in, long rest) { super(in); this.rest = rest; }
        @Override public int read() throws IOException {
            if (rest <= 0) return -1;
            int b = super.read();
            if (b >= 0) rest--;
            return b;
        }
        @Override public int read(byte[] p, int ab, int n) throws IOException {
            if (n == 0) return 0;
            if (rest <= 0) return -1;
            int g = super.read(p, ab, (int) Math.min(n, rest));
            if (g > 0) rest -= g;
            return g;
        }
        @Override public long skip(long n) throws IOException { long g = super.skip(Math.min(n, Math.max(0, rest))); rest -= g; return g; }
        @Override public int available() throws IOException { return (int) Math.min(super.available(), Math.max(0, rest)); }
        @Override public boolean markSupported() { return false; }
    }

    static WebResourceResponse nichts() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.singletonMap("Cache-Control", "no-store"), new ByteArrayInputStream(new byte[0]));
    }
}
