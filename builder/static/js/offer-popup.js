/* Free website offer popup (templates/includes/offer_popup.html), on the coming soon page and the home page.
   Full screen, opens 5 s after load (straight away when its form came back with errors). It opens on every
   page load; it never opens over someone typing in the page form. [data-jp-open] buttons open it too. */
(function () {
  "use strict";
  var jp = document.getElementById("join-popup");
  if (!jp) return;
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lastFocus = null;
  var openJp = function () {
    if (!jp.hidden) return;
    lastFocus = document.activeElement;
    jp.hidden = false;
    document.body.classList.add("jp-lock");
    requestAnimationFrame(function () { jp.classList.add("is-in"); });
    var first = jp.querySelector(".is-invalid") || jp.querySelector("input:not([type=hidden]):not([tabindex='-1'])");
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, calm ? 0 : 350);
  };
  var closeJp = function () {
    jp.classList.remove("is-in");
    document.body.classList.remove("jp-lock");
    setTimeout(function () { jp.hidden = true; }, calm ? 0 : 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  jp.querySelectorAll("[data-jp-close]").forEach(function (b) { b.addEventListener("click", closeJp); });
  document.querySelectorAll("[data-jp-open]").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); openJp(); });
  });
  jp.addEventListener("click", function (e) { if (e.target === jp) closeJp(); });
  document.addEventListener("keydown", function (e) {
    if (jp.hidden) return;
    if (e.key === "Escape") closeJp();
    if (e.key === "Tab") {      /* keep focus inside the popup */
      var f = jp.querySelectorAll("button, a[href], input:not([type=hidden]):not([tabindex='-1']), select");
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  var join = document.getElementById("join"), pageForm = join && join.querySelector("form");
  if (jp.dataset.open === "now") openJp();
  else if (jp.dataset.open !== "off") setTimeout(function () {
    if (pageForm && pageForm.contains(document.activeElement)) return;
    openJp();
  }, parseInt(jp.dataset.open, 10) || 5000);
})();
