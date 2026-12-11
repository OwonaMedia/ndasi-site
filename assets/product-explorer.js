/*
 * NDASI Product Explorer
 * Muster (nach Firmins Vorlage): Produktliste – beim Darüberfahren folgt eine
 * Bildvorschau geglättet dem Cursor und wechselt je Eintrag; Klick/Tap öffnet
 * ein Detail-Panel, das von rechts hereinfährt, während der Hintergrund
 * unscharf wird (backdrop-filter: blur).
 * Vanilla JS, keine Abhängigkeiten. Daten: assets/products.js (NDASI_PRODUCTS).
 * Einbindung je Seite:
 *   <link rel="stylesheet" href="assets/product-explorer.css">
 *   <div class="px-explorer" data-px-explorer data-categories="hollow,pavers,seb"></div>
 *   <script src="assets/products.js"></script>
 *   <script src="assets/product-explorer.js"></script>
 * data-categories begrenzt die Liste auf Kategorien; data-grouped="true"
 * rendert zusätzlich Kategorie-Überschriften.
 */
(function () {
    "use strict";
    var DATA = window.NDASI_PRODUCTS;
    if (!DATA || !DATA.products) return;

    var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase().indexOf("fr") === 0 ? "fr" : "en";
    var S = DATA.strings[lang] || DATA.strings.en;
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function L(obj) { return (obj && (obj[lang] || obj.en)) || ""; }
    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }
    function byId(id) {
        for (var i = 0; i < DATA.products.length; i++) if (DATA.products[i].id === id) return DATA.products[i];
        return null;
    }

    var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>';
    var CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

    /* ---------------- Gemeinsame Overlay-Elemente (einmal pro Seite) ---------------- */
    var preview = document.createElement("div");
    preview.className = "px-preview";
    preview.setAttribute("aria-hidden", "true");
    preview.innerHTML = '<div class="px-preview-inner"><img alt="" decoding="async"></div>';
    var previewImg = preview.querySelector("img");

    var backdrop = document.createElement("div");
    backdrop.className = "px-backdrop";

    var panel = document.createElement("aside");
    panel.className = "px-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-hidden", "true");
    panel.setAttribute("aria-label", S.details);
    panel.setAttribute("tabindex", "-1");
    panel.innerHTML =
        '<div class="px-panel-media"><img alt="" decoding="async"><span class="px-panel-badge" hidden></span>' +
        '<button type="button" class="px-close" aria-label="' + esc(S.close) + '">' + CLOSE + "</button></div>" +
        '<div class="px-panel-body">' +
        '<p class="px-panel-cat"></p>' +
        '<h3 class="px-panel-title" id="pxPanelTitle"></h3>' +
        '<p class="px-panel-price"></p>' +
        '<p class="px-panel-desc"></p>' +
        '<h4 class="px-panel-specs-title">' + esc(S.specs) + "</h4>" +
        '<dl class="px-panel-specs"></dl>' +
        '<p class="px-panel-note">' + esc(S.deliveryNote) + "</p>" +
        '<div class="px-panel-ctas">' +
        '<a class="px-btn px-btn-primary" href="' + esc(S.orderUrl) + '">' + esc(S.order) + "</a>" +
        '<a class="px-btn px-btn-whatsapp" href="' + esc(S.whatsappUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(S.whatsapp) + "</a>" +
        "</div></div>";
    panel.setAttribute("aria-labelledby", "pxPanelTitle");

    document.body.appendChild(preview);
    document.body.appendChild(backdrop);
    document.body.appendChild(panel);

    var panelImg = panel.querySelector(".px-panel-media img");
    var panelBadge = panel.querySelector(".px-panel-badge");
    var closeBtn = panel.querySelector(".px-close");

    /* ---------------- Bildvorschau: geglättetes Folgen (Lerp) ---------------- */
    var targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = null, previewActive = false;
    var OFFSET_X = 28, OFFSET_Y = -80; // wie Vorlage: rechts vom Cursor, vertikal zentriert

    function loop() {
        var f = reducedMotion.matches ? 1 : 0.18;
        curX += (targetX - curX) * f;
        curY += (targetY - curY) * f;
        preview.style.transform = "translate(" + curX + "px," + curY + "px)";
        if (Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
            rafId = requestAnimationFrame(loop);
        } else {
            rafId = null;
        }
    }
    function kick() { if (!rafId) rafId = requestAnimationFrame(loop); }

    function showPreview(product, x, y) {
        if (!finePointer.matches) return;
        previewImg.src = product.image;
        previewImg.alt = "";
        targetX = x; targetY = y;
        if (!previewActive) { curX = x; curY = y; }
        previewActive = true;
        preview.classList.add("px-on");
        kick();
    }
    function movePreview(x, y) {
        if (!previewActive) return;
        targetX = x; targetY = y;
        kick();
    }
    function hidePreview() {
        previewActive = false;
        preview.classList.remove("px-on");
    }
    function clampPos(cx, cy) {
        var w = 256, h = 160, vw = window.innerWidth;
        var x = cx + OFFSET_X;
        if (x + w > vw - 8) x = cx - w - 20; // links vom Cursor, wenn rechts kein Platz ist
        var y = Math.max(8, cy + OFFSET_Y);
        return [x, y];
    }

    /* ---------------- Detail-Panel ---------------- */
    var lastFocus = null, panelOpen = false;

    function fillPanel(p) {
        panelImg.src = p.image;
        panelImg.alt = L(p.name);
        if (p.badge) { panelBadge.textContent = L(p.badge); panelBadge.hidden = false; }
        else { panelBadge.hidden = true; }
        panel.querySelector(".px-panel-cat").textContent = L(DATA.categories[p.category]);
        panel.querySelector(".px-panel-title").textContent = L(p.name);
        panel.querySelector(".px-panel-price").textContent = L(p.price);
        panel.querySelector(".px-panel-desc").textContent = L(p.desc);
        var specs = (p.specs && (p.specs[lang] || p.specs.en)) || [];
        panel.querySelector(".px-panel-specs").innerHTML = specs.map(function (kv) {
            return '<div class="px-spec"><dt>' + esc(kv[0]) + "</dt><dd>" + esc(kv[1]) + "</dd></div>";
        }).join("");
    }

    function openPanel(p, trigger) {
        fillPanel(p);
        hidePreview();
        lastFocus = trigger || document.activeElement;
        panelOpen = true;
        backdrop.classList.add("px-open");
        panel.classList.add("px-open");
        panel.setAttribute("aria-hidden", "false");
        document.body.classList.add("px-locked");
        closeBtn.focus();
    }
    function closePanel() {
        if (!panelOpen) return;
        panelOpen = false;
        backdrop.classList.remove("px-open");
        panel.classList.remove("px-open");
        panel.setAttribute("aria-hidden", "true");
        document.body.classList.remove("px-locked");
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    closeBtn.addEventListener("click", closePanel);
    backdrop.addEventListener("click", closePanel);
    document.addEventListener("keydown", function (e) {
        if (!panelOpen) return;
        if (e.key === "Escape") { closePanel(); return; }
        if (e.key === "Tab") {
            var f = panel.querySelectorAll('a[href], button:not([disabled])');
            if (!f.length) return;
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    });

    /* ---------------- Listen rendern ---------------- */
    function rowHTML(p, idx) {
        var num = ("0" + idx).slice(-2);
        var badge = p.badge ? '<span class="px-row-badge">' + esc(L(p.badge)) + "</span>" : "";
        return '<button type="button" class="px-row" data-px-id="' + esc(p.id) + '" aria-haspopup="dialog">' +
            '<span class="px-row-index" aria-hidden="true">' + num + "</span>" +
            '<span class="px-row-main"><span class="px-row-name">' + esc(L(p.name)) + badge + "</span>" +
            '<span class="px-row-desc">' + esc(L(p.desc)) + "</span></span>" +
            '<span class="px-row-price">' + esc(L(p.price)) + "</span>" +
            '<span class="px-row-arrow" aria-hidden="true">' + ARROW + "</span></button>";
    }

    function renderMount(mount) {
        var catsAttr = (mount.getAttribute("data-categories") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
        var grouped = mount.getAttribute("data-grouped") === "true";
        var cats = catsAttr.length ? catsAttr : Object.keys(DATA.categories);
        var html = "", n = 0;
        cats.forEach(function (cat) {
            var items = DATA.products.filter(function (p) { return p.category === cat; });
            if (!items.length) return;
            if (grouped) html += '<h3 class="px-group-title">' + esc(L(DATA.categories[cat])) + "</h3>";
            html += '<div class="px-list" role="list">';
            items.forEach(function (p) { n++; html += rowHTML(p, n); });
            html += "</div>";
        });
        mount.innerHTML = html;

        mount.addEventListener("mousemove", function (e) {
            var pos = clampPos(e.clientX, e.clientY);
            movePreview(pos[0], pos[1]);
        });
        mount.addEventListener("mouseover", function (e) {
            var row = e.target.closest(".px-row");
            if (!row || !mount.contains(row)) return;
            var p = byId(row.getAttribute("data-px-id"));
            if (!p) return;
            var pos = clampPos(e.clientX, e.clientY);
            showPreview(p, pos[0], pos[1]);
        });
        mount.addEventListener("mouseleave", hidePreview);
        mount.addEventListener("focusin", function (e) {
            var row = e.target.closest(".px-row");
            if (!row) return;
            var p = byId(row.getAttribute("data-px-id"));
            if (!p || !finePointer.matches) return;
            var r = row.getBoundingClientRect();
            var pos = clampPos(r.right - 40, r.top + r.height / 2);
            showPreview(p, pos[0], pos[1]);
        });
        mount.addEventListener("focusout", hidePreview);
        mount.addEventListener("click", function (e) {
            var row = e.target.closest(".px-row");
            if (!row) return;
            var p = byId(row.getAttribute("data-px-id"));
            if (p) openPanel(p, row);
        });
    }

    var mounts = document.querySelectorAll("[data-px-explorer]");
    for (var i = 0; i < mounts.length; i++) renderMount(mounts[i]);

    /* Bilder im Hintergrund vorladen (idle), damit die Vorschau ohne Flackern wechselt */
    function preload() {
        DATA.products.forEach(function (p) { var im = new Image(); im.src = p.image; });
    }
    if ("requestIdleCallback" in window) requestIdleCallback(preload, { timeout: 2500 });
    else window.addEventListener("load", function () { setTimeout(preload, 600); });
})();
