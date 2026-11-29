// Black-and-white version (the default): a per-browser choice, applied before the page draws
(function () {
  var bw = true;   // black and white unless this browser chose Colour
  try { bw = localStorage.getItem('cacao-theme') !== 'colour'; } catch (e) {}
  if (/[?&]bw=1/.test(location.search)) bw = true;
  if (/[?&]bw=0/.test(location.search)) bw = false;
  if (bw) document.documentElement.classList.add('bw');
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.textContent = bw ? 'Colour' : 'Black & white';
      b.onclick = function () {
        try { localStorage.setItem('cacao-theme', bw ? 'colour' : 'bw'); } catch (e) {}
        var u = new URL(location.href); u.searchParams.delete('bw'); location.replace(u);
      };
    });
  });
})();
