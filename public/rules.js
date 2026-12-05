// Type chips filter the rule cards. Without JS, every card shows.
(function () {
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-type]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.rule[data-type]'));
  var meta = document.getElementById('rule-meta');
  if (!chips.length) return;
  function render() {
    var on = chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset.type; });
    var n = 0;
    cards.forEach(function (r) {
      var show = !on.length || on.indexOf(r.dataset.type) !== -1;
      r.hidden = !show;
      if (show) n++;
    });
    meta.textContent = n + (n === 1 ? ' rule' : ' rules');
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      render();
    });
  });
})();
