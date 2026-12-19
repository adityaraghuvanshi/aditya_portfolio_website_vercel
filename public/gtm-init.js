/* Google Tag Manager bootstrap. Kept as an external file because the site's CSP forbids inline scripts. */
(function () {
  var GTM_ID = "GTM-5CJHJVGN";
  var w = window;
  var dl = (w.dataLayer = w.dataLayer || []);
  w.gtag = function () { dl.push(arguments); };

  // Skip local development so test traffic stays out of analytics.
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return;

  dl.push({ "gtm.start": Date.now(), event: "gtm.js" });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
  document.head.appendChild(s);

  // Tags: delegated click tracking, readable in GTM as "link_click" / "contact_click" / "download_click".
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    var label = (a.getAttribute("aria-label") || a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
    var ev = null;
    if (/^mailto:|^tel:/i.test(href)) ev = "contact_click";
    else if (/\.(pdf|docx?)$/i.test(url.pathname)) ev = "download_click";
    else if (url.origin !== location.origin) ev = "link_click";
    if (!ev) return;
    dl.push({ event: ev, link_url: a.href, link_domain: url.hostname, link_text: label });
  }, true);
})();
