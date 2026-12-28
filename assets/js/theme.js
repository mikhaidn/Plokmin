// Day/night toggle. Loaded in <head> so a saved choice applies before first paint.
(function () {
  var root = document.documentElement;
  var saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function current() {
    return root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    function label() {
      var dark = current() === 'dark';
      btn.textContent = dark ? '☀︎' : '☾︎';
      btn.title = dark ? 'Switch to day mode' : 'Switch to night mode';
      btn.setAttribute('aria-label', btn.title);
    }
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
    label();
    document.body.appendChild(btn);
  });
})();
