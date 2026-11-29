/* MotoVanta Amazon Associates market helper.
   Does not invent tracking IDs or overwrite non-Amazon partner links. */
(function () {
  "use strict";
  var root = window.MOTOVANTA_CONFIG || {};
  var cfg = root.AMAZON_AFFILIATE || {};
  var ids = cfg.TRACKING_IDS || {};
  var hosts = cfg.MARKETPLACES || {};
  var markets = [
    ["US","United States"],["CA","Canada"],["BR","Brazil"],
    ["IT","Italy"],["SA","Saudi Arabia"],["AE","United Arab Emirates"]
  ];
  var key = "motovanta_amazon_market";
  function validMarket(v) { return !!hosts[v] && markets.some(function(x){return x[0]===v;}); }
  function selected() {
    var saved = "";
    try { saved = localStorage.getItem(key) || ""; } catch(e) {}
    var fallback = cfg.DEFAULT_MARKET || "US";
    return validMarket(saved) ? saved : (validMarket(fallback) ? fallback : "US");
  }
  function amazonHost(host) {
    host = (host || "").toLowerCase().replace(/^www\./,"");
    return /(^|\.)amazon\.(com|ca|com\.br|it|sa|ae)$/.test(host);
  }
  function localize(url, market) {
    try {
      var u = new URL(url, location.href);
      if (!amazonHost(u.hostname)) return url;
      var host = hosts[market];
      if (!host) return url;
      u.hostname = host;
      var tag = ids[market];
      if (tag) u.searchParams.set("tag", tag);
      else u.searchParams.delete("tag");
      return u.href;
    } catch(e) { return url; }
  }
  function applyLinks() {
    var market = selected();
    var terms = {
      "phone-holder":"motorcycle phone holder",
      "usb-charger":"motorcycle USB charger",
      "intercom":"motorcycle Bluetooth helmet intercom",
      "action-camera":"motorcycle action camera",
      "microphone":"wireless microphone for motorcycle vlogging",
      "camera-mount":"motorcycle action camera mount"
    };
    document.querySelectorAll("a[data-link]").forEach(function(a) {
      var tag = ids[market], term = terms[a.dataset.link];
      if (tag && term && hosts[market]) {
        var searchUrl = "https://" + hosts[market] + "/s?k=" + encodeURIComponent(term) + "&tag=" + encodeURIComponent(tag);
        a.href = searchUrl;
        a.target = "_blank";
        a.rel = "sponsored noopener nofollow";
        a.textContent = "View on Amazon ↗";
      }
    });
    document.querySelectorAll('a[href]').forEach(function(a) {
      if (a.dataset.mvAmazonBound === "1") {
        var original = a.dataset.mvAmazonOriginal;
        if (original) { var updated = localize(original, market); if (a.href !== updated) a.href = updated; }
        return;
      }
      var href = a.getAttribute("href") || "";
      if (!/^https?:/i.test(href)) return;
      try {
        if (!amazonHost(new URL(href).hostname)) return;
        a.dataset.mvAmazonOriginal = href;
        a.dataset.mvAmazonBound = "1";
        var localized = localize(href, market); if (a.href !== localized) a.href = localized;
        a.rel = (a.rel ? a.rel + " " : "") + "sponsored noopener nofollow";
        a.target = "_blank";
      } catch(e) {}
    });
  }
  function addSelector() {
    if (document.getElementById("mv-amazon-market")) return;
    var footer = document.querySelector("footer .wrap") || document.querySelector("footer");
    if (!footer) return;
    var box = document.createElement("div");
    box.id = "mv-amazon-market";
    box.style.cssText = "display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:18px 0;padding:12px 0;border-top:1px solid rgba(255,255,255,.14);font:500 13px/1.4 Inter,Arial,sans-serif;color:inherit";
    var label = document.createElement("label");
    label.htmlFor = "mv-amazon-market-select";
    label.textContent = "Amazon marketplace:";
    var select = document.createElement("select");
    select.id = "mv-amazon-market-select";
    select.setAttribute("aria-label","Choose Amazon marketplace");
    select.style.cssText = "background:#101d2d;color:inherit;border:1px solid rgba(255,255,255,.25);border-radius:7px;padding:8px 10px;font:inherit";
    markets.forEach(function(m) {
      var option = document.createElement("option");
      option.value = m[0];
      option.textContent = m[1] + (ids[m[0]] ? "" : " — tracking ID needed");
      select.appendChild(option);
    });
    select.value = selected();
    select.addEventListener("change", function() {
      try { localStorage.setItem(key, select.value); } catch(e) {}
      applyLinks();
    });
    var note = document.createElement("span");
    note.textContent = "Regional links activate when the matching Associates Tracking ID is added.";
    note.style.opacity = ".7";
    box.appendChild(label); box.appendChild(select); box.appendChild(note);
    footer.appendChild(box);
  }
  function init() {
    addSelector();
    applyLinks();
    var observer = new MutationObserver(function(){ addSelector(); applyLinks(); });
    observer.observe(document.documentElement, {childList:true,subtree:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
