// Status chips filter the connector list; a #connector link opens that row. Without JS, everything shows.
(function () {
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-status]'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('.conn[data-status]'));
  function render() {
    var on = chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset.status; });
    rows.forEach(function (r) { r.hidden = on.length > 0 && on.indexOf(r.dataset.status) === -1; });
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      render();
    });
  });
  var id = decodeURIComponent(location.hash.slice(1));
  var target = id && document.getElementById(id);
  if (target && target.classList.contains('conn')) { target.querySelector('details').open = true; }
})();
