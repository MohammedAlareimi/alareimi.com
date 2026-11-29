// Progressive enhancement: send the form without leaving the page. Without JS the form still posts normally.
(function () {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form || !window.fetch) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    status.textContent = 'Submitting…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (r.ok) {
          form.reset();
          status.textContent = 'Incident created. I\'ll reply by email.';
        } else {
          status.textContent = 'Sorry, that didn’t send. Please try again or message me on LinkedIn.';
        }
      })
      .catch(function () {
        status.textContent = 'Sorry, that didn’t send. Please try again or message me on LinkedIn.';
      })
      .finally(function () { btn.disabled = false; });
  });
})();
