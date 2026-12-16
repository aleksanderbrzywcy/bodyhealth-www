/* BodyHealth – zgody cookies + pomiar (Google Consent Mode v2, tryb podstawowy).
   Przed zgodą nie ładuje się ani Google Analytics, ani Pixel Meta. */
var BH = {
  WEBHOOK_URL: "https://hook.eu1.make.com/gjw13o2flq9phkx8srr9zjjced1fvqtq", // Make 8604503: formularz www -> LEAD SHEET BH
  GA4_ID: "G-B1BERKNNWB",          // GA4: usługa bodyhealthstudio.pl
  META_PIXEL_ID: "3587134374760233"  // Pixel Meta BH: portfolio „Body Health” 1829809597670743, konto rekl. BH Ostrów; twórca Gabriel (04.2026)
};
(function(){
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  // Domyślnie wszystko odmówione (Consent Mode v2)
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied", functionality_storage: "granted", security_storage: "granted",
    wait_for_update: 500
  });
  var KEY = "bh_consent", loaded = false;
  function get(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(KEY, v); } catch(e){} }
  function load(){
    if (loaded) return; loaded = true;
    gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
    if (BH.GA4_ID) {
      var s = document.createElement("script"); s.async = 1;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + BH.GA4_ID; document.head.appendChild(s);
      gtag("js", new Date()); gtag("config", BH.GA4_ID);
    }
    if (BH.META_PIXEL_ID) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", BH.META_PIXEL_ID); fbq("track", "PageView");
    }
  }
  BH.consented = function(){ return get() === "yes"; };
  BH.track = function(name, params){
    try {
      if (!BH.consented()) return;
      if (BH.GA4_ID) gtag("event", name, params || {});
      if (window.fbq && name === "generate_lead") fbq("track", "Lead");
    } catch(e){}
  };
  function ui(){
    var c = get();
    if (c === "yes") load();
    var box = document.getElementById("cookie"); if (!box) { if (BH.onReady) BH.onReady(); return; }
    if (!c) box.classList.add("on");
    document.getElementById("c-yes").onclick = function(){ set("yes"); box.classList.remove("on"); load(); if (BH.onReady) BH.onReady(); };
    document.getElementById("c-no").onclick = function(){
      var was = get() === "yes"; set("no"); box.classList.remove("on");
      if (was) { gtag("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" }); location.reload(); }
    };
    var op = document.getElementById("cookie-open");
    if (op) op.onclick = function(e){ e.preventDefault(); box.classList.add("on"); };
    if (BH.onReady) BH.onReady();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ui); else setTimeout(ui, 0);
})();
