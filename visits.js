// Public visit counter (Abacus, https://v2.jasoncameron.dev/abacus/).
// One browser session counts once. Only the live site counts, not local previews.
// The line stays hidden if the service cannot be reached.
(function () {
  var box = document.querySelector('.visits');
  if (!box || !/(^|\.)lingfengtao\.com$/.test(location.hostname)) { return; }
  var key = box.dataset.counter, seen = false;
  try { seen = sessionStorage.getItem('visit-counted') === '1'; } catch (e) {}
  fetch('https://abacus.jasoncameron.dev/' + (seen ? 'get' : 'hit') + '/lingfengtao.com/' + key)
    .then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); })
    .then(function (d) {
      if (typeof d.value !== 'number') { return; }
      try { sessionStorage.setItem('visit-counted', '1'); } catch (e) {}
      box.querySelector('.visits-n').textContent = d.value.toLocaleString('en-US');
      box.hidden = false;
    })
    .catch(function () {});
})();
