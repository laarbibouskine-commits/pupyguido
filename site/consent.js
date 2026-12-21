// Cookie consent banner + Meta Pixel (loads only after the visitor accepts)
// Event helper. No personal data is ever passed in: only a slug, a path or a placement.
// Vercel Analytics is cookieless. Meta custom events are sent only if the pixel was loaded after Accept.
window.pgTrack = function (name, params) {
  try {
    params = params || {};
    if (typeof window.va === 'function') window.va('event', { name: name, data: params });
    if (window.fbq) window.fbq('trackCustom', name, params);
  } catch (e) {}
};
(function () {
  var p = location.pathname;
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  ready(function () {
    if (/^\/shop(\/|$)/.test(p)) pgTrack('shop_view', { path: p });
    var forms = document.querySelectorAll('#pupyguido-form, .cta-signup');
    if (forms.length && 'IntersectionObserver' in window) {
      var seen = false, io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting && !seen) { seen = true; pgTrack('guide_form_view', { placement: p }); io.disconnect(); } });
      }, { threshold: 0.5 });
      forms.forEach(function (f) { io.observe(f); });
    }
    document.addEventListener('click', function (ev) {
      var t = ev.target;
      if (!t.closest) return;
      var a = t.closest('a[href*="puppy-first-30-days-planner"]');
      if (a) pgTrack('planner_cta_click', { placement: p });
      if (/^\/blog\//.test(p) && t.closest('.cta-box a, .cta-box button')) pgTrack('article_cta_click', { slug: p.replace(/^\/blog\/|\/$/g, '') });
    }, true);
  });
})();

(function () {
  var PIXEL_ID = '1092514180372785', KEY = 'pg_consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  // Google AdSense: only loaded after the visitor accepts (window.PG_ADS is set by the build only when ads are switched on)
  function loadAds() {
    if (!window.PG_ADS || window.__pgAds) return;
    window.__pgAds = 1;
    var sc = document.createElement('script'); sc.async = true; sc.crossOrigin = 'anonymous';
    sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + window.PG_ADS;
    document.head.appendChild(sc);
    var ins = document.querySelectorAll('ins.adsbygoogle');
    for (var i = 0; i < ins.length; i++) { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {} }
  }

  // Google Ads conversion tag: only loaded after Accept (window.PG_GADS is set by the build only when switched on)
  function loadGads() {
    var g = window.PG_GADS;
    if (!g || window.__pgGads) return;
    window.__pgGads = 1;
    window.dataLayer = window.dataLayer || [];
    var gtag = function () { window.dataLayer.push(arguments); };
    var sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + g.id;
    document.head.appendChild(sc);
    gtag('js', new Date());
    gtag('config', g.id);
    if (g.purchase && /^\/thank-you-kit\/?$/.test(location.pathname)) gtag('event', 'conversion', { send_to: g.id + '/' + g.purchase });
    if (g.buy) document.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href*="whop.com/checkout/"]');
      if (a) gtag('event', 'conversion', { send_to: g.id + '/' + g.buy, transport_type: 'beacon' });
    }, true);
  }

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    if (/-puppy-guide\/?$/.test(location.pathname)) fbq('track', 'ViewContent', { content_name: location.pathname.replace(/\//g, '') });
    if (/^\/starter-kit\/?$/.test(location.pathname)) fbq('track', 'ViewContent', { content_name: 'Complete Puppy Bundle', content_ids: ['1474651'], content_type: 'product', value: 59, currency: 'USD' });
    if (/^\/thank-you(\.html|\/)?$/.test(location.pathname)) fbq('track', 'Lead');
    // Whop checkout links: pixel content id and price per plan id
    var PRODUCTS = {
      'plan_DjkRFJzgD74xR': { id: '1474480', value: 17, name: 'New Puppy Starter Kit' },
      'plan_hZ0JBRT3HKdFO': { id: '1474491', value: 27, name: 'Starter Kit + Puppy Health Tracker' },
      'plan_jJVotBWdYbycG': { id: '1474651', value: 59, name: 'The Complete Puppy Bundle' },
      'plan_L8zOcYWNkeHux': { id: '1474497', value: 49, name: 'The Puppy Training Playbook' },
      'plan_EcXHy2QcKYmid': { id: '1474513', value: 35, name: 'The Puppy Training Playbook (Kit Buyer Offer)' }
    };
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href*="whop.com/checkout/"]');
      if (!a) return;
      var m = a.href.match(/\/checkout\/(plan_\w+)/), p = m && PRODUCTS[m[1]];
      // remember the last buy click, so the thank-you page can report the Purchase
      if (p) { try { localStorage.setItem('pg_buy', JSON.stringify({ plan: m[1], t: Date.now() })); } catch (e) {} }
      fbq('track', 'InitiateCheckout', p ? { content_ids: [p.id], content_name: p.name, content_type: 'product', value: p.value, currency: 'USD', num_items: 1 } : {});
    }, true);
    // Purchase: Whop sends kit buyers back to /thank-you-kit/. Counted once, only after a buy click in the last 24 hours.
    if (/^\/thank-you-kit\/?$/.test(location.pathname)) {
      try {
        var b = JSON.parse(localStorage.getItem('pg_buy')), q = b && PRODUCTS[b.plan];
        if (q && Date.now() - b.t < 864e5) {
          fbq('track', 'Purchase', { content_ids: [q.id], content_name: q.name, content_type: 'product', value: q.value, currency: 'USD', num_items: 1 });
          localStorage.removeItem('pg_buy');
        }
      } catch (e) {}
    }
  }

  function banner() {
    var st = document.createElement('style');
    st.textContent = '.pg-cc{position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:0 auto;background:#0B1F44;color:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:14px/1.4 Nunito,Arial,sans-serif}.pg-cc p{margin:0 0 10px}.pg-cc a{color:#F6C431}.pg-cc button{font:inherit;font-weight:800;border:0;border-radius:999px;padding:9px 18px;margin-right:8px;cursor:pointer}.pg-cc .y{background:#F6C431;color:#0B1F44}.pg-cc .n{background:transparent;color:#fff;border:1px solid #9fb3d6}';
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.className = 'pg-cc'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie consent');
    d.innerHTML = '<p>We use optional cookies (Meta Pixel' + (window.PG_ADS || window.PG_GADS ? ' and Google ads' : '') + ') to measure our ads and show them to the right people. Essential site features work without them. <a href="/privacy/">Privacy</a></p><button class="y" type="button">Accept</button><button class="n" type="button">Decline</button>';
    d.querySelector('.y').onclick = function () { set('yes'); d.remove(); loadPixel(); loadAds(); loadGads(); };
    d.querySelector('.n').onclick = function () { set('no'); d.remove(); };
    document.body.appendChild(d);
  }

  var c = get();
  if (c === 'yes') { loadPixel(); loadAds(); loadGads(); }
  else if (c !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner();
  }
})();
