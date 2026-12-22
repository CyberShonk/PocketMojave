// Client-side search over the prebuilt window.SEARCH_INDEX.
(function () {
  var input = document.getElementById('site-search-input');
  var results = document.getElementById('site-search-results');
  if (!input || !results) return;
  var index = window.SEARCH_INDEX || [];
  function run() {
    var q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (q.length < 2) { results.hidden = true; return; }
    var hits = index.filter(function (e) {
      return e.t.toLowerCase().indexOf(q) !== -1 || e.x.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 8);
    results.hidden = false;
    if (!hits.length) {
      var li = document.createElement('li');
      li.textContent = 'No matches.';
      results.append(li);
      return;
    }
    for (var i = 0; i < hits.length; i++) {
      var item = document.createElement('li');
      var a = document.createElement('a');
      a.href = hits[i].u;
      a.textContent = hits[i].t;
      item.append(a);
      results.append(item);
    }
  }
  input.addEventListener('input', run);
})();