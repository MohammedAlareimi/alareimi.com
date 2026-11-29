// Turns build timestamps into "3h ago". Without JS, the absolute time stays.
(function () {
  var els = document.querySelectorAll('time[data-relative]');
  var now = Date.now();
  els.forEach(function (el) {
    var t = Date.parse(el.getAttribute('datetime'));
    if (isNaN(t)) return;
    var s = Math.max(0, Math.round((now - t) / 1000));
    var out = s < 60 ? 'just now' : s < 3600 ? Math.round(s / 60) + 'm ago' : s < 86400 ? Math.round(s / 3600) + 'h ago' : Math.round(s / 86400) + 'd ago';
    el.title = el.textContent;
    el.textContent = out;
  });
})();
