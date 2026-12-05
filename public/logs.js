// Filter chips rewrite the KQL and filter the table. Without JS, the full table shows.
(function () {
  var kql = document.getElementById('kql');
  var meta = document.getElementById('meta');
  var srcChips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-source]'));
  var typeChips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-type]'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('tr[data-source]'));
  if (!kql || !(srcChips.length + typeChips.length)) return;

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function pressed(list, key) { return list.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).map(function (c) { return c.dataset[key]; }); }
  function clause(field, vals) {
    return vals.length ? '\n| <span class="kw">where</span> ' + field + ' <span class="kw">in</span> (' + vals.map(function (s) { return '<span class="str">"' + esc(s) + '"</span>'; }).join(', ') + ')' : '';
  }

  function render() {
    var src = pressed(srcChips, 'source');
    var typ = pressed(typeChips, 'type');
    kql.innerHTML = '<span class="tbl">Career</span>' + clause('Source', src) + clause('EventType', typ) +
      '\n| <span class="kw">sort by</span> TimeGenerated <span class="kw">desc</span>' +
      '\n| <span class="kw">project</span> TimeGenerated, Source, EventType, Event, Tools';
    var n = 0;
    rows.forEach(function (r) {
      var show = (!src.length || src.indexOf(r.dataset.source) !== -1) && (!typ.length || typ.indexOf(r.dataset.type) !== -1);
      r.hidden = !show;
      if (show) n++;
    });
    meta.textContent = n + (n === 1 ? ' result' : ' results');
  }

  srcChips.concat(typeChips).forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      render();
    });
  });
})();
