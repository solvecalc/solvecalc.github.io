// Lootlab ad tag loader for solvecalc.github.io and its Blogspot twin.
// Loaded only on the production hosts. The tag is a third-party script, so it sits behind a small guard:
// its click listeners ignore anything inside the game player / vault, and window.open calls it makes right after
// the player was used are dropped. The guard must run before the tag loads.
(function () {
  'use strict';
  if (!/^(solvecalc\.github\.io|[a-z0-9-]+\.blogspot\.[a-z.]+)$/.test(location.hostname)) return;
  if (/^\/admin/.test(location.pathname)) return;
  if (window.__llLoaded) return; window.__llLoaded = true;
  var SKIP = '#vault-overlay, [class*=vault], .vault, canvas, iframe';
  var lastUse = 0;
  function inPlayer(t) { try { return !!(t && t.closest && t.closest(SKIP)); } catch (e) { return false; } }
  document.addEventListener('pointerdown', function (e) { if (inPlayer(e.target)) lastUse = Date.now(); }, true);
  document.addEventListener('keydown', function () { if (document.fullscreenElement) lastUse = Date.now(); }, true);
  function fromTag() { try { return /cloudfront\.net/.test(new Error().stack || ''); } catch (e) { return false; } }
  var add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    if ((type === 'click' || type === 'mousedown' || type === 'mouseup' || type === 'pointerdown' || type === 'pointerup' || type === 'touchend') && typeof fn === 'function' && fromTag()) {
      var orig = fn;
      fn = function (ev) { if (inPlayer(ev && ev.target) || document.fullscreenElement) return; return orig.apply(this, arguments); };
    }
    return add.call(this, type, fn, opts);
  };
  var open = window.open;
  window.open = function () {
    if (fromTag() && (document.fullscreenElement || Date.now() - lastUse < 1500)) return null;
    return open.apply(window, arguments);
  };
  function load() {
    var s = document.createElement('script');
    s.async = true; s.setAttribute('data-cfasync', 'false');
    s.src = 'https://d7oc8z3lu6svo.cloudfront.net/?lzcod=1740433';
    document.body.appendChild(s);
  }
  if (document.readyState === 'complete') load(); else window.addEventListener('load', load);
})();
