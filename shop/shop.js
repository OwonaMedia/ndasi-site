/* NDASI shop front. No secrets.
 * Buy buttons and live checkout run only when window.NDASI_SHOP.shopLive === true
 * AND the API marks the product available (the catalog already ANDs that with
 * NDASI_SHOP_ENABLED set to exactly 1). Both payment methods are always shown:
 * Mobile Money (MTN MoMo / Orange Money via NotchPay in XAF) and card (Stripe in EUR).
 * Stripe is disabled only when the converted total is below Stripe's 0.50 EUR minimum.
 */
(function () {
  const CFG = window.NDASI_SHOP || {};
  const API = CFG.apiBase || "https://owona.de";
  const SHOP = CFG.shopId || "ndasi";
  const LIVE = CFG.shopLive === true;
  const LANG = CFG.language || "fr";
  const XAF = Number(CFG.xafRate) || 655;
  const XAF_PEG = 655.957;
  const STRIPE_MIN_CENTS = 50;
  const CHECKOUT_URL = CFG.checkoutUrl || (LANG === "en" ? "./checkout.html" : "./caisse.html");
  const CATALOG_URL = CFG.catalogUrl || "./index.html";

  const T = LANG === "en"
    ? {
        soon: "Coming soon",
        buy: "Buy",
        open: "Shop open",
        empty: "No product selected.",
        back: "Back to the shop",
        closed: "The checkout is not open yet. No payment is taken.",
        email: "Please enter a valid email address.",
        consents: "Please accept the terms, privacy notice and refund policy.",
        phone: "Please enter a phone number for delivery and Mobile Money.",
        address: "Please enter the delivery address.",
        city: "Please enter the city.",
        zone: "Please choose Yaoundé or outside Yaoundé.",
        qty: "Please enter a quantity of at least 1.",
        fail: "Checkout failed.",
        noUrl: "No payment URL received.",
        canceled: "The payment was canceled. You can try again.",
        blocked: "The shop is not open for sale yet.",
        success: "Thank you. If the payment succeeded, we will confirm the order by email. Brick and paver orders do not include a download link. Outside Yaoundé, delivery fees are calculated after the order.",
        delivery: "Delivery included in the city of Yaoundé. Outside Yaoundé: delivery fees calculated after the order.",
        bricks: "Bricks and pavers (delivery included in Yaoundé)",
        ebooks: "Guides and e-books",
        qtyLabel: "Quantity",
        stripeMin: "Card payments require a higher order total. Increase the quantity or pay with Mobile Money (MTN / Orange).",
        payCard: "Credit or debit card via Stripe",
        payMomo: "MTN / Orange Money via NotchPay (FCFA)",
        unit: "unit",
      }
    : {
        soon: "Bientôt disponible",
        buy: "Acheter",
        open: "Boutique ouverte",
        empty: "Aucun produit sélectionné.",
        back: "Retour à la boutique",
        closed: "La caisse n’est pas encore ouverte. Aucun paiement n’est pris.",
        email: "Veuillez indiquer une adresse e-mail valide.",
        consents: "Veuillez accepter les conditions, la politique de confidentialité et la politique de remboursement.",
        phone: "Veuillez indiquer un numéro de téléphone pour la livraison et Mobile Money.",
        address: "Veuillez indiquer l’adresse de livraison.",
        city: "Veuillez indiquer la ville.",
        zone: "Veuillez choisir Yaoundé ou hors Yaoundé.",
        qty: "Veuillez indiquer une quantité d’au moins 1.",
        fail: "Le paiement a échoué.",
        noUrl: "Aucune URL de paiement reçue.",
        canceled: "Le paiement a été annulé. Vous pouvez réessayer.",
        blocked: "La boutique n’est pas encore ouverte à la vente.",
        success: "Merci. Si le paiement a réussi, nous confirmerons la commande par e-mail. Les commandes de briques et de pavés n’incluent pas de lien de téléchargement. Hors Yaoundé, les frais de livraison sont calculés après commande.",
        delivery: "Livraison incluse dans la ville de Yaoundé. Hors Yaoundé : frais de livraison calculés après commande.",
        bricks: "Briques et pavés (livraison incluse à Yaoundé)",
        ebooks: "Guides et livres numériques",
        qtyLabel: "Quantité",
        stripeMin: "Le paiement par carte exige un montant plus élevé. Augmentez la quantité ou payez avec Mobile Money (MTN / Orange).",
        payCard: "Carte bancaire via Stripe",
        payMomo: "MTN / Orange Money via NotchPay (FCFA)",
        unit: "unité",
      };

  function formatXaf(amount) {
    return Number(amount).toLocaleString(LANG === "en" ? "en-US" : "fr-FR") + " FCFA";
  }
  function productXaf(p) {
    if (p && Number.isFinite(Number(p.xaf_unit_amount))) return Number(p.xaf_unit_amount);
    return Math.round(((p && p.unit_amount) || 0) / 100 * XAF);
  }
  function productEurCentsFromXaf(xaf) {
    return Math.round((Number(xaf) / XAF_PEG) * 100);
  }
  function displayName(p) {
    if (LANG === "en" && p.name_en) return p.name_en;
    return p.name;
  }
  function unitLabel(p) {
    return (p && p.quantity_unit) || T.unit;
  }
  function formatQty(p, n) {
    const u = unitLabel(p);
    if (u === "m²" || u === "m2") return n + " " + u;
    return n + " " + u + (n > 1 ? "s" : "");
  }
  function qtyFieldLabel(p) {
    return p && p.quantity_unit ? T.qtyLabel + " (" + p.quantity_unit + ")" : T.qtyLabel;
  }
  function priceHtml(p, qty) {
    const n = Math.max(1, Number(qty) || 1);
    const xaf = productXaf(p) * n;
    if (p && p.quantity_unit) {
      if (n === 1) return '<p class="price">' + formatXaf(productXaf(p)) + " / " + unitLabel(p) + "</p>";
      return '<p class="price">' + formatXaf(xaf) + " (" + formatQty(p, n) + ")</p>";
    }
    return '<p class="price">' + formatXaf(xaf) + (n > 1 ? " (" + formatQty(p, n) + ")" : "") + "</p>";
  }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function qs(name) {
    return new URLSearchParams(location.search).get(name);
  }
  function isPhysical(p) {
    return p && p.type === "physical";
  }
  function visibleProducts(products) {
    return (products || []).filter(function (p) {
      return isPhysical(p) || p.language === LANG;
    });
  }

  function cardHtml(p) {
    const buyable = LIVE && p.available === true;
    const maxQty = p.max_quantity || (isPhysical(p) ? 20000 : 99);
    const action = buyable
      ? '<p class="qty-row"><label>' + qtyFieldLabel(p) + ' <input type="number" min="1" max="' + maxQty + '" value="1" data-qty="' + escapeHtml(p.id) + '"></label> ' +
        '<a class="btn" href="' + CHECKOUT_URL + "?id=" + encodeURIComponent(p.id) + '&qty=1" data-buy="' + escapeHtml(p.id) + '">' + T.buy + "</a></p>"
      : '<p class="soon">' + T.soon + "</p>";
    return '<article class="card" data-sku="' + escapeHtml(p.id) + '"><h2>' + escapeHtml(displayName(p)) + "</h2>" + priceHtml(p, 1) +
      (isPhysical(p) ? '<p class="delivery-note">' + escapeHtml(LANG === "en" ? (p.delivery_note_en || T.delivery) : (p.delivery_note_fr || T.delivery)) + "</p>" : "") +
      action + "</article>";
  }

  function renderCatalog(products, checkoutEnabled) {
    const root = document.getElementById("catalog");
    if (!root) return;
    const mine = visibleProducts(products);
    const bricks = mine.filter(isPhysical);
    const ebooks = mine.filter(function (p) { return !isPhysical(p); });
    if (!mine.length) {
      root.innerHTML = "<p>" + T.soon + "</p>";
      return;
    }
    var html = "";
    if (bricks.length) {
      html += "<h2 class=\"section-title\">" + T.bricks + "</h2><div class=\"grid\">" + bricks.map(cardHtml).join("") + "</div>";
    }
    if (ebooks.length) {
      html += "<h2 class=\"section-title\">" + T.ebooks + "</h2><div class=\"grid\">" + ebooks.map(cardHtml).join("") + "</div>";
    }
    root.innerHTML = html;
    root.querySelectorAll("[data-qty]").forEach(function (input) {
      input.addEventListener("change", function () {
        var id = input.getAttribute("data-qty");
        var qty = Math.max(1, parseInt(input.value, 10) || 1);
        var btn = root.querySelector('[data-buy="' + id + '"]');
        if (btn) btn.href = CHECKOUT_URL + "?id=" + encodeURIComponent(id) + "&qty=" + qty;
      });
    });
    const badge = document.getElementById("shop-badge");
    if (badge && LIVE && checkoutEnabled) badge.textContent = T.open;
  }

  function loadCatalogThen(cb) {
    fetch(API + "/api/shop/catalog?shop=" + encodeURIComponent(SHOP), {
      headers: { "X-Shop": SHOP },
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        cb(data.products || CFG.products || [], data.checkoutEnabled === true);
      })
      .catch(function () {
        cb(CFG.products || [], false);
      });
  }

  function productFromCatalog(products, id) {
    return (products || []).find(function (p) { return p.id === id; });
  }

  function stripeCentsFor(product, qty) {
    const xaf = productXaf(product) * qty;
    if (Number.isFinite(Number(product.xaf_unit_amount))) return productEurCentsFromXaf(xaf);
    return (product.unit_amount || 0) * qty;
  }

  function syncStripeAvailability(product, qty) {
    const card = document.getElementById("pay-stripe");
    const momo = document.getElementById("pay-momo");
    const note = document.getElementById("stripe-min-note");
    const cents = stripeCentsFor(product, qty);
    const tooSmall = Number.isFinite(Number(product.xaf_unit_amount)) && cents < STRIPE_MIN_CENTS;
    if (card) {
      card.disabled = tooSmall;
      if (tooSmall && card.checked && momo) momo.checked = true;
    }
    if (note) {
      note.hidden = !tooSmall;
      note.textContent = tooSmall ? T.stripeMin : "";
    }
    const extra = document.getElementById("momo-extra");
    if (extra) extra.hidden = !(momo && momo.checked);
  }

  function setupCheckout(products) {
    const closed = document.getElementById("checkout-closed");
    const form = document.getElementById("checkout-form");
    const summary = document.getElementById("checkout-summary");
    if (qs("canceled") === "true") {
      const note = document.getElementById("checkout-note");
      if (note) note.textContent = T.canceled;
    }
    if (!LIVE) {
      if (closed) closed.hidden = false;
      if (form) form.hidden = true;
      return;
    }
    if (closed) closed.hidden = true;
    const id = qs("id");
    const product = productFromCatalog(products, id);
    const buyable = product && product.available === true && (isPhysical(product) || product.language === LANG);
    if (!buyable) {
      if (summary) {
        summary.innerHTML = '<p class="soon">' + T.empty + ' <a href="' + CATALOG_URL + '">' + T.back + "</a></p>";
      }
      if (form) form.hidden = true;
      return;
    }
    const qtyInput = document.getElementById("quantity");
    const startQty = Math.max(1, parseInt(qs("qty") || (qtyInput && qtyInput.value) || "1", 10) || 1);
    if (qtyInput) {
      qtyInput.max = product.max_quantity || (isPhysical(product) ? 20000 : 99);
      qtyInput.value = startQty;
      const qtyLab = qtyInput.closest("label") || document.querySelector("label[for='quantity']");
      if (qtyLab) {
        const rest = Array.from(qtyLab.childNodes).filter(function (n) { return n !== qtyInput; });
        // Keep the input; set visible label text.
        const firstText = Array.from(qtyLab.childNodes).find(function (n) { return n.nodeType === 3; });
        if (firstText) firstText.textContent = qtyFieldLabel(product) + " ";
      }
    }
    function refreshSummary() {
      const qty = Math.max(1, parseInt(qtyInput && qtyInput.value ? qtyInput.value : startQty, 10) || 1);
      if (summary) {
        summary.innerHTML =
          "<p><strong>" + escapeHtml(displayName(product)) + "</strong></p>" +
          priceHtml(product, qty) +
          (isPhysical(product) ? '<p class="delivery-note">' + escapeHtml(T.delivery) + "</p>" : "");
      }
      syncStripeAvailability(product, qty);
      return qty;
    }
    refreshSummary();
    if (qtyInput) qtyInput.addEventListener("input", refreshSummary);
    if (!form) return;
    form.hidden = false;
    const ship = document.getElementById("shipping-fields");
    if (ship) ship.hidden = !isPhysical(product);
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      onCheckout(ev, product, function () { return refreshSummary(); });
    });
    const momo = document.getElementById("pay-momo");
    form.querySelectorAll('input[name="pay"]').forEach(function (r) {
      r.addEventListener("change", function () { refreshSummary(); });
    });
    if (momo) {
      /* both methods stay visible; MoMo extra follows the radio */
    }
    refreshSummary();
  }

  async function onCheckout(ev, product, qtyFn) {
    const form = ev.target;
    const err = form.querySelector("[data-error]");
    if (err) err.textContent = "";
    if (!LIVE) {
      if (err) err.textContent = T.closed;
      return;
    }
    const fd = new FormData(form);
    const email = String(fd.get("email") || "").trim();
    if (!email || !email.includes("@")) {
      if (err) err.textContent = T.email;
      return;
    }
    if (!fd.get("agb") || !fd.get("privacy") || !fd.get("widerruf")) {
      if (err) err.textContent = T.consents;
      return;
    }
    const qty = Math.max(1, parseInt(fd.get("quantity") || qtyFn && qtyFn() || "1", 10) || 1);
    if (qty < 1) {
      if (err) err.textContent = T.qty;
      return;
    }
    const method = String(fd.get("pay") || "momo");
    const phone = String(fd.get("phone") || "").trim();
    if (isPhysical(product) || method === "momo") {
      if (phone.length < 8) {
        if (err) err.textContent = T.phone;
        return;
      }
    }
    var shipping = null;
    if (isPhysical(product)) {
      const address = String(fd.get("address") || "").trim();
      const city = String(fd.get("city") || "").trim();
      const zone = String(fd.get("delivery_zone") || "").trim();
      if (address.length < 5) { if (err) err.textContent = T.address; return; }
      if (city.length < 2) { if (err) err.textContent = T.city; return; }
      if (zone !== "yaounde" && zone !== "outside") { if (err) err.textContent = T.zone; return; }
      shipping = {
        firstName: fd.get("firstName"),
        lastName: fd.get("lastName"),
        phone: phone,
        address: address,
        city: city,
        region: fd.get("region") || "",
        delivery_zone: zone,
      };
    }
    if (method === "stripe" && stripeCentsFor(product, qty) < STRIPE_MIN_CENTS && Number.isFinite(Number(product.xaf_unit_amount))) {
      if (err) err.textContent = T.stripeMin;
      return;
    }
    const payload = {
      shop: SHOP,
      items: [{ id: product.id, quantity: qty, ebook_lang: product.language || LANG }],
      customer: {
        email: email,
        firstName: fd.get("firstName"),
        lastName: fd.get("lastName"),
        phone: phone,
        lang: LANG,
      },
      shipping: shipping,
      lang: LANG,
    };
    const url =
      method === "momo"
        ? API + "/api/create-momo-checkout"
        : API + "/api/create-checkout-session";
    const body =
      method === "momo"
        ? {
            ...payload,
            provider: "notchpay",
            channel: fd.get("channel") || "cm.mobile",
            phone: phone,
          }
        : payload;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Shop": SHOP },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(function () { return {}; });
      if (!res.ok) throw new Error(data.message || data.error || T.fail);
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error(T.noUrl);
    } catch (e) {
      if (err) err.textContent = e.message || T.fail;
    }
  }

  function setupThanks() {
    const el = document.getElementById("thanks-message");
    if (!el) return;
    if (qs("success") === "true") el.textContent = T.success;
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("catalog")) {
      loadCatalogThen(renderCatalog);
    }
    if (document.getElementById("checkout-form") || document.getElementById("checkout-closed")) {
      loadCatalogThen(function (products) { setupCheckout(products); });
    }
    setupThanks();
  });

  window.NDASIShop = { LIVE: LIVE, SHOP: SHOP, API: API, LANG: LANG };
})();
