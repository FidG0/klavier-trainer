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
                else melden(r.getResponseCode() == BillingClient.BillingResponseCode.BILLING_UNAVAILABLE ? "Google Play ist auf diesem Gerät nicht verfügbar" : null);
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
    void pruefen() {
        if (!client.isReady()) { start(); return; }
        client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.SUBS).build(), (r, list) -> {
            if (r.getResponseCode() != BillingClient.BillingResponseCode.OK) { melden(null); return; }
            boolean a = false;
            if (list != null) for (Purchase p : list) a |= verarbeiten(p);
            aktiv = a; bereit = true; melden(null);
        });
    }

    void kaufen(Activity act, String plan) {
        if (!client.isReady() || details == null) {
            melden("Google Play antwortet gerade nicht. Versuch es gleich nochmal."); start(); return;
        }
        String token = angebot(plan);
        if (token == null) { melden("Dieses Abo gibt es gerade nicht."); return; }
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
            boolean a = aktiv;
            for (Purchase p : list) a |= verarbeiten(p);
            aktiv = a; bereit = true; melden(null);
        } else if (c == BillingClient.BillingResponseCode.OK || c == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            pruefen();   /* OK ohne Liste oder schon gekauft: Stand bei Google nachfragen */
        } else if (c != BillingClient.BillingResponseCode.USER_CANCELED) {
            melden("Der Kauf hat nicht geklappt. Schau in Google Play nach, ob etwas gebucht wurde.");
            pruefen();
        }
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

    /* Stand für die Web-App als JSON: bereit, aktiv, Preise aus Google Play (in der Landeswährung des Nutzers), Testtage, Fehlertext */
    String status() { return status(null); }

    private String status(String fehler) {
        JSONObject j = new JSONObject();
        try {
            j.put("bereit", bereit);
            j.put("aktiv", aktiv);
            if (details != null && details.getSubscriptionOfferDetails() != null) {
                int probe = 0;
                for (ProductDetails.SubscriptionOfferDetails d : details.getSubscriptionOfferDetails()) {
                    List<ProductDetails.PricingPhase> ph = d.getPricingPhases().getPricingPhaseList();
                    if (ph.isEmpty()) continue;
                    ProductDetails.PricingPhase letzte = ph.get(ph.size() - 1);
                    if (d.getOfferId() == null) {
                        if ("monat".equals(d.getBasePlanId())) j.put("preisMonat", letzte.getFormattedPrice());
                        if ("jahr".equals(d.getBasePlanId())) j.put("preisJahr", letzte.getFormattedPrice());
                    } else if ("jahr".equals(d.getBasePlanId()) && PROBE.equals(d.getOfferId()) && ph.get(0).getPriceAmountMicros() == 0) {
                        probe = 7;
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
