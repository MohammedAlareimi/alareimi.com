// Adds the safety-gate scan results, which are written after the build.
(function () {
  var el = document.getElementById('gate');
  if (!el || !window.fetch) return;
  fetch('/health.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (h) {
      if (!h) return;
      el.textContent = h.gate + ': ' + h.pages + ' pages and ' + h.files + ' files scanned, ' + h.findings + ' findings';
    })
    .catch(function () {});
})();
