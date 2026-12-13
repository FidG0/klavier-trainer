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
    private ProductDetails details;
    private boolean bereit = false, aktiv = false, verbinde = false;
    private String fehler = null;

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
                else { fehler = r.getResponseCode() == BillingClient.BillingResponseCode.BILLING_UNAVAILABLE ? "Google Play ist auf diesem Gerät nicht verfügbar" : null; melden(); }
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
            if (r.getResponseCode() != BillingClient.BillingResponseCode.OK) { melden(); return; }
            boolean a = false;
            if (list != null) for (Purchase p : list) a |= verarbeiten(p);
            aktiv = a; bereit = true; melden();
        });
    }

    void kaufen(Activity act, String plan) {
        if (!client.isReady() || details == null) {
            fehler = "Google Play antwortet gerade nicht. Versuch es gleich nochmal.";
            melden(); fehler = null; start(); return;
        }
        String token = angebot(plan);
        if (token == null) { fehler = "Dieses Abo gibt es gerade nicht."; melden(); fehler = null; return; }
        BillingFlowParams f = BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(BillingFlowParams.ProductDetailsParams.newBuilder()
                        .setProductDetails(details).setOfferToken(token).build()))
                .build();
        client.launchBillingFlow(act, f);
    }

    /* Angebot zum Basis-Abo: wenn der Nutzer den Gratis-Test noch bekommen darf, liefert Google das Angebot mit, sonst nur das Basis-Abo */
    private String angebot(String plan) {
        List<ProductDetails.SubscriptionOfferDetails> o = details.getSubscriptionOfferDetails();
        if (o == null) return null;
        String basis = null, mitTest = null;
        for (ProductDetails.SubscriptionOfferDetails d : o) {
            if (!plan.equals(d.getBasePlanId())) continue;
            if (d.getOfferId() == null) basis = d.getOfferToken(); else if (mitTest == null) mitTest = d.getOfferToken();
        }
        return mitTest != null ? mitTest : basis;
    }

    private void kaufErgebnis(BillingResult r, List<Purchase> list) {
        int c = r.getResponseCode();
        if (c == BillingClient.BillingResponseCode.OK && list != null) {
            boolean a = aktiv;
            for (Purchase p : list) a |= verarbeiten(p);
            aktiv = a; bereit = true; melden();
        } else if (c == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            pruefen();
        } else if (c != BillingClient.BillingResponseCode.USER_CANCELED) {
            fehler = "Der Kauf hat nicht geklappt. Es wurde nichts abgebucht.";
            melden(); fehler = null;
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
    String status() {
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
                    } else if ("jahr".equals(d.getBasePlanId()) && ph.get(0).getPriceAmountMicros() == 0) {
                        probe = 7;
                    }
                }
                j.put("probeTage", probe);
            }
            if (fehler != null) j.put("fehler", fehler);
        } catch (JSONException e) { /* bleibt leer */ }
        return j.toString();
    }

    private void melden() { if (melder != null) melder.neu(status()); }
}
