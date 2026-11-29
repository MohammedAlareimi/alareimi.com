// Filter chips rewrite the KQL and filter the table. Without JS, the full table shows.
(function () {
  var kql = document.getElementById('kql');
  var meta = document.getElementById('meta');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-source]'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('tr[data-source]'));
  if (!kql || !chips.length) return;

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function render() {
    var on = chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset.source; });
    var where = on.length
      ? '\n| <span class="kw">where</span> Source <span class="kw">in</span> (' + on.map(function (s) { return '<span class="str">"' + esc(s) + '"</span>'; }).join(', ') + ')'
      : '';
    kql.innerHTML = '<span class="tbl">Career</span>' + where +
      '\n| <span class="kw">sort by</span> TimeGenerated <span class="kw">desc</span>' +
      '\n| <span class="kw">project</span> TimeGenerated, Source, Role, Event';
    var n = 0;
    rows.forEach(function (r) {
      var show = !on.length || on.indexOf(r.dataset.source) !== -1;
      r.hidden = !show;
      if (show) n++;
    });
    meta.textContent = n + (n === 1 ? ' result' : ' results');
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      render();
    });
  });
})();
