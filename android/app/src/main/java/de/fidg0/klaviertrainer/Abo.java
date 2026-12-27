package de.fidg0.klaviertrainer;

import android.app.Activity;
import android.content.Context;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Collections;
import java.util.List;

/**
 * Abo über Google Play Billing (vorbereitet 13.12.2026, noch nicht freigeschaltet).
 *
 * Die Web-App fragt über die Brücke KTNative.abo* nach, ob Premium aktiv ist, und startet den Kauf.
 * Solange in app.js ABO.an aus ist, ruft sie nichts davon auf und die App verhält sich wie bisher.
 *
 * In der Play Console anzulegen (erst nach Marvins Ja zu Preis und Bezahlweg):
 *   Abo-Produkt  "kt_premium"
 *   Basis-Abo    "monat" (monatlich, Empfehlung 7,99 EUR)
 *   Basis-Abo    "jahr"  (jährlich,  Empfehlung 49,99 EUR) mit Angebot "probe7" (7 Tage gratis, nur Neukunden)
 *
 * Ehrliche Grenze: Der Kauf wird nur im Gerät geprüft. Sicher gegen Bastler wird es erst mit einem kleinen Server,
 * der den Kaufbeleg bei Google nachprüft. Für den Start reicht das.
 */
class Abo {

    static final String PRODUKT = "kt_premium";

    interface Melder { void neu(String json); }

    private final BillingClient client;
    private final Melder melder;
    /* volatile: die Web-App liest den Stand über die Brücke aus einem eigenen Strang, geschrieben wird auf dem Hauptstrang */
    private volatile ProductDetails details;
    private volatile boolean bereit = false, aktiv = false, verbinde = false;
    /* 26.12.: wartet = Kauf angenommen, Zahlung noch offen (z. B. Barzahlung im Laden). fragt = der Nutzer hat selbst "Kauf wiederherstellen" getippt */
    private volatile boolean wartet = false, fragt = false;

    Abo(Context ctx, Melder melder) {
        this.melder = melder;
        client = BillingClient.newBuilder(ctx.getApplicationContext())
                .setListener(this::kaufErgebnis)
                .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                .build();
    }

    /* Verbinden, Preise holen und laufende Abos prüfen */
    void start() {
        if (client.isReady()) { laden(); return; }
        if (verbinde) return;
        verbinde = true;
        client.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(BillingResult r) {
                verbinde = false;
                if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) laden();
                else if (r.getResponseCode() == BillingClient.BillingResponseCode.BILLING_UNAVAILABLE) { fragt = false; melden("Google Play ist auf diesem Gerät nicht verfügbar. Melde dich im Play Store an und versuch es nochmal."); }
                else antwortFehlt();
            }

            @Override
            public void onBillingServiceDisconnected() { verbinde = false; }   /* beim nächsten start() neu */
        });
    }

    void pruefenWennVerbunden() { if (client.isReady()) pruefen(); }

    void ende() { try { client.endConnection(); } catch (Exception e) { /* schon zu */ } }

    private void laden() {
        QueryProductDetailsParams q = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(QueryProductDetailsParams.Product.newBuilder()
                        .setProductId(PRODUKT).setProductType(BillingClient.ProductType.SUBS).build()))
                .build();
        client.queryProductDetailsAsync(q, (r, res) -> {
            List<ProductDetails> l = res != null ? res.getProductDetailsList() : null;
            if (r.getResponseCode() == BillingClient.BillingResponseCode.OK && l != null && !l.isEmpty()) details = l.get(0);
            pruefen();
        });
    }

    /* Hat der Nutzer ein laufendes Abo? (auch nach Neuinstallation oder auf einem neuen Handy mit demselben Google-Konto) */
    void pruefen() { pruefen(false); }

    /* vomNutzer: "Kauf wiederherstellen" getippt. Dann bekommt die Web-App auch die Antwort "Google war nicht erreichbar" (ok=false),
       damit sie etwas sagen kann. Die stille Prüfung beim Zurückkommen in die App meldet Fehler nicht. */
    void pruefen(boolean vomNutzer) {
        if (vomNutzer) fragt = true;
        if (!client.isReady()) { start(); return; }
        client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.SUBS).build(), (r, list) -> {
            if (r.getResponseCode() != BillingClient.BillingResponseCode.OK) { antwortFehlt(); return; }
            boolean a = false, w = false;
            if (list != null) for (Purchase p : list) { a |= verarbeiten(p); w |= offen(p); }
            aktiv = a; wartet = w && !a; bereit = true; fragt = false; melden(null);
        });
    }

    /* Google hat nicht geantwortet: nur wenn der Nutzer selbst gefragt hat, geht das als ok=false an die Web-App */
    private void antwortFehlt() {
        boolean f = fragt; fragt = false;
        if (melder != null) melder.neu(status(null, f ? Boolean.FALSE : null));
    }

    void kaufen(Activity act, String plan) {
        if (!client.isReady() || details == null) {
            melden("Google Play ist gerade nicht erreichbar. Prüf deine Internetverbindung und versuch es nochmal."); start(); return;
        }
        String token = angebot(plan);
        if (token == null) { melden("Dieses Abo gibt es gerade nicht. Versuch es später nochmal."); return; }
        BillingFlowParams f = BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(BillingFlowParams.ProductDetailsParams.newBuilder()
                        .setProductDetails(details).setOfferToken(token).build()))
                .build();
        client.launchBillingFlow(act, f);
    }

    /* Angebot zum Basis-Abo: nur das Gratis-Test-Angebot "probe7" (Google liefert es nur, solange der Nutzer es noch bekommen darf), sonst das Basis-Abo.
       Andere Angebote (später z. B. Rückgewinnung) werden hier bewusst nicht gewählt. */
    static final String PROBE = "probe7";

    private String angebot(String plan) {
        List<ProductDetails.SubscriptionOfferDetails> o = details.getSubscriptionOfferDetails();
        if (o == null) return null;
        String basis = null, mitTest = null;
        for (ProductDetails.SubscriptionOfferDetails d : o) {
            if (!java.util.Objects.equals(plan, d.getBasePlanId())) continue;
            if (d.getOfferId() == null) basis = d.getOfferToken();
            else if (PROBE.equals(d.getOfferId())) mitTest = d.getOfferToken();
        }
        return mitTest != null ? mitTest : basis;
    }

    private void kaufErgebnis(BillingResult r, List<Purchase> list) {
        int c = r.getResponseCode();
        if (c == BillingClient.BillingResponseCode.OK && list != null) {
            boolean a = aktiv, w = false;
            for (Purchase p : list) { a |= verarbeiten(p); w |= offen(p); }
            aktiv = a; wartet = w && !a; bereit = true;
            melden(wartet ? "Deine Zahlung ist noch nicht abgeschlossen. Premium startet, sobald Google Play sie bestätigt." : null);
        } else if (c == BillingClient.BillingResponseCode.OK || c == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            pruefen();   /* OK ohne Liste oder schon gekauft: Stand bei Google nachfragen */
        } else if (c == BillingClient.BillingResponseCode.USER_CANCELED) {
            if (melder != null) melder.neu(status(null, null, true));   /* abgebrochen: kein Fehlertext, die Web-App gibt nur den Knopf wieder frei */
        } else if (c == BillingClient.BillingResponseCode.SERVICE_UNAVAILABLE || c == BillingClient.BillingResponseCode.SERVICE_DISCONNECTED
                || c == BillingClient.BillingResponseCode.NETWORK_ERROR) {
            melden("Keine Verbindung zu Google Play. Prüf dein Internet und versuch es nochmal. Es wurde nichts abgebucht.");
        } else if (c == BillingClient.BillingResponseCode.ITEM_UNAVAILABLE) {
            melden("Dieses Abo gibt es gerade nicht. Es wurde nichts abgebucht.");
        } else {
            /* 26.12. (aus dem Entwurf vom 20.12.): nicht behaupten, es sei nichts gebucht, sondern nachsehen */
            melden("Der Kauf hat nicht geklappt. Schau in Google Play nach, ob etwas gebucht wurde.");
            pruefen();
        }
    }

    /* Kauf angenommen, aber noch nicht bezahlt */
    private boolean offen(Purchase p) {
        return p.getProducts().contains(PRODUKT) && p.getPurchaseState() == Purchase.PurchaseState.PENDING;
    }

    /* Testdauer aus der Angabe von Google (ISO 8601, z. B. P7D, P1W, P2W3D, P1M). Monate und Jahre grob in Tagen. */
    static int tage(String iso) {
        if (iso == null) return 0;
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("^P(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)W)?(?:(\\d+)D)?$").matcher(iso);
        if (!m.matches()) return 0;
        int[] mal = {365, 30, 7, 1}; int t = 0;
        for (int i = 0; i < 4; i++) if (m.group(i + 1) != null) t += Integer.parseInt(m.group(i + 1)) * mal[i];
        return t;
    }

    /* Gekauft: bestätigen (sonst erstattet Google nach 3 Tagen automatisch). Ausstehend (z. B. Zahlung im Laden): noch nicht freischalten. */
    private boolean verarbeiten(Purchase p) {
        if (!p.getProducts().contains(PRODUKT)) return false;
        if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return false;
        if (!p.isAcknowledged()) {
            client.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(), r -> { });
        }
        return true;
    }

    /* Stand für die Web-App als JSON: bereit, aktiv, Preise aus Google Play (in der Landeswährung des Nutzers), Testtage, Fehlertext.
       26.12.: dazu die Preise als Zahl (Millionstel) und die Währung, damit die Web-App Ersparnis und Monatswert selbst ausrechnet,
       die Testtage aus der Angabe von Google statt fest 7, wartet (Zahlung offen), ok=false (Google war nicht erreichbar) und abbruch. */
    String status() { return status(null); }

    private String status(String fehler) { return status(fehler, null, false); }

    private String status(String fehler, Boolean ok) { return status(fehler, ok, false); }

    private String status(String fehler, Boolean ok, boolean abbruch) {
        JSONObject j = new JSONObject();
        try {
            j.put("bereit", bereit);
            j.put("aktiv", aktiv);
            if (wartet) j.put("wartet", true);
            if (ok != null) j.put("ok", ok.booleanValue());
            if (abbruch) j.put("abbruch", true);
            if (details != null && details.getSubscriptionOfferDetails() != null) {
                int probe = 0;
                for (ProductDetails.SubscriptionOfferDetails d : details.getSubscriptionOfferDetails()) {
                    List<ProductDetails.PricingPhase> ph = d.getPricingPhases().getPricingPhaseList();
                    if (ph.isEmpty()) continue;
                    ProductDetails.PricingPhase letzte = ph.get(ph.size() - 1);
                    if (d.getOfferId() == null) {
                        if ("monat".equals(d.getBasePlanId())) { j.put("preisMonat", letzte.getFormattedPrice()); j.put("mikroMonat", letzte.getPriceAmountMicros()); }
                        if ("jahr".equals(d.getBasePlanId())) { j.put("preisJahr", letzte.getFormattedPrice()); j.put("mikroJahr", letzte.getPriceAmountMicros()); j.put("waehrung", letzte.getPriceCurrencyCode()); }
                    } else if ("jahr".equals(d.getBasePlanId()) && PROBE.equals(d.getOfferId()) && ph.size() > 1 && ph.get(0).getPriceAmountMicros() == 0) {
                        probe = tage(ph.get(0).getBillingPeriod());
                    }
                }
                j.put("probeTage", probe);
            }
            if (fehler != null) j.put("fehler", fehler);
        } catch (JSONException e) { /* bleibt leer */ }
        return j.toString();
    }

    /* Fehlertext geht nur mit dieser einen Meldung mit, er bleibt nicht am Stand hängen */
    private void melden(String fehler) { if (melder != null) melder.neu(status(fehler)); }
}
